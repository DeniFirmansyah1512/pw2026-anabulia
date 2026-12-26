"use server"; // Wajib di baris paling atas: semua fungsi export di sini jalan di server (bukan browser)
import { bacaDurasi } from "@/lib/durasi";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase";

const HALAMAN = "/dashboard/layanan";
// Upload gambar layanan ke Supabase Storage

async function uploadGambar(file) {
  // Tidak ada file baru
  if (!file || file.size === 0) {
    return null;
  }

  // Validasi ukuran maksimal 2 MB
  if (file.size > 2 * 1024 * 1024) {
    throw new Error("Ukuran gambar maksimal 2 MB.");
  }

  // Validasi tipe file
  const tipeDiizinkan = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!tipeDiizinkan.includes(file.type)) {
    throw new Error(
      "Format gambar harus JPG, PNG, atau WebP."
    );
  }

  // Nama file dibuat acak agar tidak bertabrakan
  const ekstensi = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  }[file.type];

  const namaFile = `${randomUUID()}.${ekstensi}`;

  const supabase = getSupabaseAdmin();

  const { error } = await supabase.storage
    .from("gambar-layanan")
    .upload(namaFile, file, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("Upload gambar gagal:", error);
    throw new Error("Gagal mengunggah gambar.");
  }

  const { data } = supabase.storage
    .from("gambar-layanan")
    .getPublicUrl(namaFile);

  return data.publicUrl;
}


// [BAGIAN 1: RAPIKAN TEKS] Buang spasi di ujung & ubah spasi ganda jadi 1 spasi
const rapikan = (nilai) =>
  String(nilai ?? "")
    .trim()
    .replace(/\s+/g, " ");

// [BAGIAN 2: VALIDASI INPUT DI SERVER]
// Balikan { nilai, data } kalau valid, atau { nilai, error } kalau gagal.
// "nilai" ikut dikembalikan supaya ketikan user di form tidak hilang saat muncul error.
function periksa(formData) {
  const nilai = {
    nama: rapikan(formData.get("nama")),
    deskripsi: String(formData.get("deskripsi") ?? "").trim(),
    harga: String(formData.get("harga") ?? "").trim(),
    durasi: String(formData.get("durasi") ?? "").trim(),
    // Ambil semua checkbox "kategori", buang duplikat (Set), ubah ke angka, saring integer positif
    kategoriIds: [...new Set(formData.getAll("kategori").map(Number))].filter(
      (n) => Number.isSafeInteger(n) && n > 0 && n <= 2147483647,
    ),
  };
  const gagal = (error) => ({ nilai, error });

  // Validasi Nama (3–60 karakter)
  if (!nilai.nama) return gagal("Nama layanan wajib diisi.");
  if (nilai.nama.length < 3) return gagal("Nama layanan minimal 3 karakter.");
  if (nilai.nama.length > 60)
    return gagal("Nama layanan maksimal 60 karakter.");

  // Validasi Deskripsi (10–500 karakter)
  if (!nilai.deskripsi) return gagal("Deskripsi wajib diisi.");
  if (nilai.deskripsi.length < 10)
    return gagal("Deskripsi minimal 10 karakter.");
  if (nilai.deskripsi.length > 500)
    return gagal("Deskripsi maksimal 500 karakter.");

  // Validasi Harga (angka bulat Rp 1.000 – Rp 10.000.000; regex /^\d+$/ menolak titik, koma, huruf, minus)
  if (!nilai.harga) return gagal("Harga wajib diisi.");
  if (!/^\d+$/.test(nilai.harga))
    return gagal("Harga harus berupa angka bulat.");
  const harga = Number(nilai.harga);
  if (harga < 1000) return gagal("Harga minimal Rp 1.000.");
  if (harga > 10000000) return gagal("Harga maksimal Rp 10.000.000.");

  // Validasi Durasi (angka bulat 5 – 43.200 menit / 30 hari)
if (!nilai.durasi) {
  return gagal("Durasi wajib diisi.");
}

const hasilDurasi = bacaDurasi(nilai.durasi);

if (hasilDurasi === null) {
  return gagal(
    "Durasi tidak valid. Contoh: 20 menit, 2 jam, 7 hari, atau 2 jam 30 menit. Minimal 1 menit dan maksimal 365 hari."
  );
}

return {
  nilai,
  data: {
    nama: nilai.nama,
    deskripsi: nilai.deskripsi,
    harga,
    durasi: hasilDurasi.durasi,
    durasiTeks: hasilDurasi.durasiTeks,
  },
};
}
// [BAGIAN 3: CEK KATEGORI KE DATABASE]
// Pastikan minimal 1 dipilih & semua ID benar-benar ada (anti manipulasi value lewat F12)
async function kategoriTidakValid(ids) {
  if (ids.length === 0) return "Pilih minimal satu kategori.";
  const jumlah = await prisma.kategori.count({ where: { id: { in: ids } } });
  return jumlah === ids.length ? null : "Kategori yang dipilih tidak valid.";
}

// [BAGIAN 4: CEK DUPLIKAT NAMA] Tidak peduli huruf besar/kecil (case-insensitive)
// Saat ubah, ID sendiri dikecualikan lewat kecualiId agar tidak dianggap kembar
async function namaSudahDipakai(nama, kecualiId) {
  const ada = await prisma.layanan.findFirst({
    where: {
      nama: { equals: nama, mode: "insensitive" },
      ...(kecualiId ? { NOT: { id: kecualiId } } : {}),
    },
    select: { id: true },
  });
  return Boolean(ada);
}

// [BAGIAN 5: PEMBUAT SLUG URL OTOMATIS]
// "Café Grooming!" -> "cafe-grooming", "Spa Aromaterapi!" -> "spa-aromaterapi"
function buatSlug(nama) {
  return (
    nama
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "layanan"
  );
}

// Kalau slug sudah dipakai, tambah akhiran -2, -3, dst. agar unik di database
async function slugUnik(nama) {
  const dasar = buatSlug(nama);
  let slug = dasar;
  let urutan = 2;
  while (
    await prisma.layanan.findUnique({ where: { slug }, select: { id: true } })
  ) {
    slug = `${dasar}-${urutan}`;
    urutan += 1;
  }
  return slug;
}

// [BAGIAN 6: SEGARKAN CACHE] Supaya perubahan langsung terlihat di dashboard & halaman publik /layanan
function segarkan() {
  revalidatePath(HALAMAN);
  revalidatePath("/layanan");
}

// =====================================================================
// [AKSI UTAMA 1: TAMBAH LAYANAN]
// =====================================================================
export async function tambahLayanan(_stateLama, formData) {
  await requireAdmin(); // Wajib baris pertama & di luar try/catch

  const { nilai, data, error } = periksa(formData);
  if (error) return { nilai, error };
  const salahKategori = await kategoriTidakValid(nilai.kategoriIds);
  if (salahKategori) return { nilai, error: salahKategori };
  if (await namaSudahDipakai(data.nama)) {
    return { nilai, error: "Nama layanan sudah digunakan." };
  }

  try {
    const file = formData.get("gambar");

    // Upload gambar jika admin memilih file
    const gambar = await uploadGambar(file);

    await prisma.layanan.create({
      data: {
        ...data,
        gambar,
        slug: await slugUnik(data.nama),
        kategori: {
          connect: nilai.kategoriIds.map((id) => ({ id })),
        },
      },
    });
  } catch (e) {
    console.error(e);

    return {
      nilai,
      error:
        e.message === "Format gambar harus JPG, PNG, atau WebP." ||
        e.message === "Ukuran gambar maksimal 2 MB." ||
        e.message === "Gagal mengunggah gambar."
          ? e.message
          : "Gagal menyimpan. Coba lagi.",
    };
  }

  segarkan();
  redirect(HALAMAN); // Wajib di luar try/catch
}

// =====================================================================
// [AKSI UTAMA 2: UBAH LAYANAN]
// =====================================================================
export async function ubahLayanan(id, _stateLama, formData) {
  await requireAdmin();

  const { nilai, data, error } = periksa(formData);
  if (error) return { nilai, error };
  const salahKategori = await kategoriTidakValid(nilai.kategoriIds);
  if (salahKategori) return { nilai, error: salahKategori };
  if (await namaSudahDipakai(data.nama, id)) {
    return { nilai, error: "Nama layanan sudah digunakan." };
  }

  const ada = await prisma.layanan.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!ada) return { nilai, error: "Layanan tidak ditemukan." };

  try {
    const file = formData.get("gambar");

    // Jika tidak memilih gambar baru, gambar lama tetap digunakan
    const gambar = await uploadGambar(file);

    await prisma.layanan.update({
      where: { id },
      data: {
        ...data,

        // Hanya mengubah gambar jika ada gambar baru
        ...(gambar ? { gambar } : {}),

        kategori: {
          set: nilai.kategoriIds.map((k) => ({ id: k })),
        },
      },
    });
  } catch (e) {
    console.error(e);

    return {
      nilai,
      error:
        e.message === "Format gambar harus JPG, PNG, atau WebP." ||
        e.message === "Ukuran gambar maksimal 2 MB." ||
        e.message === "Gagal mengunggah gambar."
          ? e.message
          : "Gagal menyimpan. Coba lagi.",
    };
  }

  segarkan();
  redirect(HALAMAN);
}

// =====================================================================
// [AKSI UTAMA 3: HAPUS LAYANAN]
// =====================================================================
export async function hapusLayanan(formData) {
  await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isSafeInteger(id)) return;

  // Booking & ulasan terkait ikut terhapus otomatis (onDelete: Cascade di schema)
  await prisma.layanan.deleteMany({ where: { id } });
  segarkan();
}
