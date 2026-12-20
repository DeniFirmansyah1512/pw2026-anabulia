import { revalidatePath } from 'next/cache';
import { bacaId, bacaJson, balas, cekAdmin, galat } from '@/lib/api';
import {
  kategoriTidakValid,
  namaSudahDipakai,
  periksaLayananJson,
  PILIH_LAYANAN,
} from '@/lib/layanan-api';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

function segarkan() {
  revalidatePath('/layanan');
  revalidatePath('/dashboard/layanan');
}

// GET /api/layanan/1  (terbuka untuk siapa saja)
export async function GET(_request, { params }) {
  const id = bacaId((await params).id);
  if (!id) return galat(400, 'ID harus berupa angka bulat positif.');

  const layanan = await prisma.layanan.findUnique({ where: { id }, select: PILIH_LAYANAN });
  if (!layanan) return galat(404, 'Layanan tidak ditemukan.');
  return balas({ data: layanan });
}

// PATCH /api/layanan/1  (hanya admin, cukup kirim field yang mau diubah)
export async function PATCH(request, { params }) {
  const { respons } = await cekAdmin();
  if (respons) return respons;

  const id = bacaId((await params).id);
  if (!id) return galat(400, 'ID harus berupa angka bulat positif.');

  const body = await bacaJson(request);
  if (!body) return galat(400, 'Body harus berupa objek JSON yang valid.');

  const { data, kategoriIds, error } = periksaLayananJson(body, { parsial: true });
  if (error) return galat(400, error);
  if (kategoriIds) {
    const salahKategori = await kategoriTidakValid(kategoriIds);
    if (salahKategori) return galat(400, salahKategori);
  }

  const ada = await prisma.layanan.findUnique({ where: { id }, select: { id: true } });
  if (!ada) return galat(404, 'Layanan tidak ditemukan.');
  if (data.nama && (await namaSudahDipakai(data.nama, id))) {
    return galat(409, 'Nama layanan sudah digunakan.');
  }

  let hasil;
  try {
    hasil = await prisma.layanan.update({
      where: { id },
      data: {
        ...data,
        ...(kategoriIds ? { kategori: { set: kategoriIds.map((k) => ({ id: k })) } } : {}),
      },
      select: PILIH_LAYANAN,
    });
  } catch (e) {
    console.error(e);
    return galat(500, 'Gagal menyimpan data.');
  }

  segarkan();
  return balas({ data: hasil });
}

// DELETE /api/layanan/1  (hanya admin)
export async function DELETE(_request, { params }) {
  const { respons } = await cekAdmin();
  if (respons) return respons;

  const id = bacaId((await params).id);
  if (!id) return galat(400, 'ID harus berupa angka bulat positif.');

  // Booking dan ulasan milik layanan ini ikut terhapus (onDelete: Cascade di schema).
  const hasil = await prisma.layanan.deleteMany({ where: { id } });
  if (hasil.count === 0) return galat(404, 'Layanan tidak ditemukan.');

  segarkan();
  return balas({ data: { id, pesan: 'Layanan berhasil dihapus.' } });
}