'use server';

import { revalidatePath } from 'next/cache';
import { STATUS } from '@/lib/booking';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';
import {
  bacaJadwal,
  JAM_BUKA,
  JAM_TUTUP,
  jamWib,
  MAKS_HARI,
  MIN_JAM_SEBELUM,
} from '@/lib/waktu';

const JAM = 60 * 60 * 1000;

// Validasi isian form di server. Hasilnya { nilai, data } kalau valid,
// atau { nilai, error } kalau tidak. "nilai" dikirim balik supaya isian tidak hilang.
function periksa(formData) {
  const nilai = {
    hewanId: String(formData.get('hewanId') ?? ''),
    layananId: String(formData.get('layananId') ?? ''),
    jadwal: String(formData.get('jadwal') ?? '').trim(),
    catatan: String(formData.get('catatan') ?? '').trim(),
  };
  const gagal = (error) => ({ nilai, error });

  if (!/^\d{1,10}$/.test(nilai.hewanId)) return gagal('Pilih hewan yang akan dibooking.');
  if (!/^\d{1,10}$/.test(nilai.layananId)) return gagal('Pilih layanan.');

  if (!nilai.jadwal) return gagal('Jadwal wajib diisi.');
  const jadwal = bacaJadwal(nilai.jadwal);
  if (!jadwal) return gagal('Format jadwal tidak valid.');

  const sekarang = Date.now();
  if (jadwal.getTime() <= sekarang) return gagal('Jadwal tidak boleh di masa lalu.');
  if (jadwal.getTime() < sekarang + MIN_JAM_SEBELUM * JAM) {
    return gagal(`Booking minimal ${MIN_JAM_SEBELUM} jam sebelum jadwal.`);
  }
  if (jadwal.getTime() > sekarang + MAKS_HARI * 24 * JAM) {
    return gagal(`Jadwal maksimal ${MAKS_HARI} hari dari sekarang.`);
  }
  const jam = jamWib(jadwal);
  if (jam < JAM_BUKA || jam >= JAM_TUTUP) {
    return gagal(`Jam operasional pukul ${String(JAM_BUKA).padStart(2, '0')}.00 sampai ${JAM_TUTUP}.00 WIB.`);
  }

  if (nilai.catatan.length > 200) return gagal('Catatan maksimal 200 karakter.');

  return {
    nilai,
    data: {
      hewanId: Number(nilai.hewanId),
      layananId: Number(nilai.layananId),
      jadwal,
      catatan: nilai.catatan || null,
    },
  };
}

export async function buatBooking(_stateLama, formData) {
  const session = await requireUser();

  const { nilai, data, error } = periksa(formData);
  if (error) return { nilai, error };

  // Hewan harus milik user yang sedang login. Id dari form tidak dipercaya begitu saja.
  const hewan = await prisma.hewan.findFirst({
    where: { id: data.hewanId, userId: session.user.id },
    select: { id: true, nama: true },
  });
  if (!hewan) return { nilai, error: 'Hewan tidak ditemukan.' };

  const layanan = await prisma.layanan.findUnique({
    where: { id: data.layananId },
    select: { id: true, nama: true },
  });
  if (!layanan) return { nilai, error: 'Layanan tidak ditemukan.' };

  // Satu hewan tidak boleh punya dua booking aktif pada jadwal yang sama.
  const bentrok = await prisma.booking.findFirst({
    where: { hewanId: hewan.id, jadwal: data.jadwal, status: { not: STATUS.DITOLAK } },
    select: { id: true },
  });
  if (bentrok) {
    return { nilai, error: `${hewan.nama} sudah punya booking pada jadwal tersebut.` };
  }

  try {
    await prisma.booking.create({
      data: { ...data, status: STATUS.MENUNGGU },
    });
  } catch (e) {
    console.error(e);
    return { nilai, error: 'Gagal menyimpan booking. Coba lagi.' };
  }

  revalidatePath('/booking');
  return {
    nilai: { hewanId: '', layananId: '', jadwal: '', catatan: '' },
    sukses: `Booking ${layanan.nama} untuk ${hewan.nama} berhasil dikirim. Statusnya Menunggu persetujuan admin.`,
  };
}