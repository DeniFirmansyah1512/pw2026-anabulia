import { revalidatePath } from 'next/cache';
import { balas, bacaJson, cekAdmin, galat } from '@/lib/api';
import {
  kategoriTidakValid,
  namaSudahDipakai,
  periksaLayananJson,
  PILIH_LAYANAN,
  slugUnik,
} from '@/lib/layanan-api';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// GET /api/layanan?cari=mandi&kategori=Grooming  (terbuka untuk siapa saja)
export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const cari = (params.get('cari') ?? '').trim().replace(/\s+/g, ' ').slice(0, 50);
  const kategori = (params.get('kategori') ?? '').trim().slice(0, 30);

  const where = {
    AND: [
      cari
        ? {
            OR: [
              { nama: { contains: cari, mode: 'insensitive' } },
              { kategori: { some: { nama: { contains: cari, mode: 'insensitive' } } } },
            ],
          }
        : {},
      kategori ? { kategori: { some: { nama: { equals: kategori, mode: 'insensitive' } } } } : {},
    ],
  };

  const data = await prisma.layanan.findMany({
    where,
    orderBy: { id: 'asc' },
    select: PILIH_LAYANAN,
  });
  return balas({ data, jumlah: data.length });
}

// POST /api/layanan  (hanya admin)
export async function POST(request) {
  const { respons } = await cekAdmin();
  if (respons) return respons;

  const body = await bacaJson(request);
  if (!body) return galat(400, 'Body harus berupa objek JSON yang valid.');

  const { data, kategoriIds, error } = periksaLayananJson(body);
  if (error) return galat(400, error);
  const salahKategori = await kategoriTidakValid(kategoriIds);
  if (salahKategori) return galat(400, salahKategori);
  if (await namaSudahDipakai(data.nama)) return galat(409, 'Nama layanan sudah digunakan.');

  let baru;
  try {
    baru = await prisma.layanan.create({
      data: {
        ...data,
        slug: await slugUnik(data.nama),
        kategori: { connect: kategoriIds.map((id) => ({ id })) },
      },
      select: PILIH_LAYANAN,
    });
  } catch (e) {
    console.error(e);
    return galat(500, 'Gagal menyimpan data.');
  }

  revalidatePath('/layanan');
  revalidatePath('/dashboard/layanan');
  return balas({ data: baru }, 201, { Location: `/api/layanan/${baru.id}` });
}