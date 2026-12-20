'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';

// Validasi di server. Hasilnya { nilai, data } kalau valid, atau { nilai, error } kalau tidak.
function periksa(formData) {
  const nilai = {
    rating: String(formData.get('rating') ?? ''),
    komentar: String(formData.get('komentar') ?? '')
      .trim()
      .replace(/[ \t]+/g, ' '),
  };

  if (!/^[1-5]$/.test(nilai.rating)) return { nilai, error: 'Pilih rating 1 sampai 5.' };
  if (!nilai.komentar) return { nilai, error: 'Komentar wajib diisi.' };
  if (nilai.komentar.length < 5) return { nilai, error: 'Komentar minimal 5 karakter.' };
  if (nilai.komentar.length > 300) return { nilai, error: 'Komentar maksimal 300 karakter.' };

  return { nilai, data: { rating: Number(nilai.rating), komentar: nilai.komentar } };
}

export async function kirimUlasan(layananId, _stateLama, formData) {
  const session = await requireUser();

  const { nilai, data, error } = periksa(formData);
  if (error) return { nilai, error };

  const layanan = await prisma.layanan.findUnique({
    where: { id: layananId },
    select: { id: true, slug: true },
  });
  if (!layanan) return { nilai, error: 'Layanan tidak ditemukan.' };

  // Satu pengguna hanya boleh memberi satu ulasan untuk satu layanan.
  const sudah = await prisma.ulasan.findFirst({
    where: { layananId, userId: session.user.id },
    select: { id: true },
  });
  if (sudah) return { nilai, error: 'Kamu sudah memberi ulasan untuk layanan ini.' };

  try {
    await prisma.ulasan.create({
      data: { ...data, layananId, userId: session.user.id }, // pemilik dari session, bukan dari form
    });
  } catch (e) {
    console.error(e);
    return { nilai, error: 'Gagal menyimpan ulasan. Coba lagi.' };
  }

  revalidatePath(`/layanan/${layanan.slug}`);
  return { nilai: { rating: '', komentar: '' } };
}

export async function hapusUlasan(formData) {
  const session = await requireUser();

  const id = Number(formData.get('id'));
  if (!Number.isSafeInteger(id)) return;

  const ulasan = await prisma.ulasan.findUnique({
    where: { id },
    select: { userId: true, layanan: { select: { slug: true } } },
  });
  if (!ulasan) return;

  // Pemilik ulasan boleh menghapus ulasannya sendiri, admin boleh menghapus ulasan siapa pun.
  const pemilik = ulasan.userId === session.user.id;
  const admin = session.user.role === 'admin';
  if (!pemilik && !admin) return;

  await prisma.ulasan.deleteMany({ where: { id } });
  revalidatePath(`/layanan/${ulasan.layanan.slug}`);
}