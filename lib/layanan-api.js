import { prisma } from './prisma';

// Kolom yang dikirim ke pemanggil API.
export const PILIH_LAYANAN = {
  id: true,
  nama: true,
  slug: true,
  deskripsi: true,
  harga: true,
  durasi: true,
  createdAt: true,
  kategori: { select: { id: true, nama: true }, orderBy: { nama: 'asc' } },
};

const rapikan = (nilai) => String(nilai ?? '').trim().replace(/\s+/g, ' ');

// Memeriksa data layanan dari JSON.
// parsial = true untuk PATCH: hanya field yang dikirim yang diperiksa.
// Hasilnya { data, kategoriIds } kalau valid, atau { error } kalau tidak.
export function periksaLayananJson(body, { parsial = false } = {}) {
  const data = {};
  let kategoriIds;
  const perlu = (kunci) => !parsial || body[kunci] !== undefined;

  if (perlu('nama')) {
    const nama = typeof body.nama === 'string' ? rapikan(body.nama) : '';
    if (!nama) return { error: 'Nama layanan wajib diisi.' };
    if (nama.length < 3) return { error: 'Nama layanan minimal 3 karakter.' };
    if (nama.length > 60) return { error: 'Nama layanan maksimal 60 karakter.' };
    data.nama = nama;
  }

  if (perlu('deskripsi')) {
    const deskripsi = typeof body.deskripsi === 'string' ? body.deskripsi.trim() : '';
    if (!deskripsi) return { error: 'Deskripsi wajib diisi.' };
    if (deskripsi.length < 10) return { error: 'Deskripsi minimal 10 karakter.' };
    if (deskripsi.length > 500) return { error: 'Deskripsi maksimal 500 karakter.' };
    data.deskripsi = deskripsi;
  }

  if (perlu('harga')) {
    if (!Number.isInteger(body.harga)) return { error: 'Harga harus berupa angka bulat.' };
    if (body.harga < 1000) return { error: 'Harga minimal Rp 1.000.' };
    if (body.harga > 10000000) return { error: 'Harga maksimal Rp 10.000.000.' };
    data.harga = body.harga;
  }

  if (perlu('durasi')) {
    if (!Number.isInteger(body.durasi)) {
      return { error: 'Durasi harus berupa angka bulat (menit).' };
    }
    if (body.durasi < 5) return { error: 'Durasi minimal 5 menit.' };
    if (body.durasi > 43200) return { error: 'Durasi maksimal 43.200 menit (30 hari).' };
    data.durasi = body.durasi;
  }

  if (perlu('kategoriIds')) {
    const ids = body.kategoriIds;
    if (!Array.isArray(ids) || ids.length === 0) {
      return { error: 'Pilih minimal satu kategori (kategoriIds berupa daftar id).' };
    }
    if (!ids.every((n) => Number.isInteger(n) && n >= 1 && n <= 2147483647)) {
      return { error: 'kategoriIds hanya boleh berisi angka id kategori.' };
    }
    kategoriIds = [...new Set(ids)];
  }

  if (parsial && Object.keys(data).length === 0 && kategoriIds === undefined) {
    return { error: 'Tidak ada data yang diubah. Kirim minimal satu field.' };
  }
  return { data, kategoriIds };
}

// Semua id kategori harus ada di database. Hasilnya pesan kesalahan, atau null kalau semuanya ada.
export async function kategoriTidakValid(ids) {
  const jumlah = await prisma.kategori.count({ where: { id: { in: ids } } });
  return jumlah === ids.length ? null : 'Ada id kategori yang tidak ditemukan.';
}

export async function namaSudahDipakai(nama, kecualiId) {
  const ada = await prisma.layanan.findFirst({
    where: {
      nama: { equals: nama, mode: 'insensitive' },
      ...(kecualiId ? { NOT: { id: kecualiId } } : {}),
    },
    select: { id: true },
  });
  return Boolean(ada);
}

// "Spa Aromaterapi!" -> "spa-aromaterapi". Kalau sudah dipakai, ditambah -2, -3, dst.
function buatSlug(nama) {
  return (
    nama
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'layanan'
  );
}

export async function slugUnik(nama) {
  const dasar = buatSlug(nama);
  let slug = dasar;
  let urutan = 2;
  while (await prisma.layanan.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${dasar}-${urutan}`;
    urutan += 1;
  }
  return slug;
}