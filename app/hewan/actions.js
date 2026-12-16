'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { JENIS_HEWAN } from '@/lib/hewan';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';

const HALAMAN = '/hewan';

const rapikan = (nilai) => String(nilai ?? '').trim().replace(/\s+/g, ' ');

// Validasi di server. Hasilnya { nilai } kalau valid, atau { nilai, error } kalau tidak.
function periksa(formData) {
  const nilai = {
    nama: rapikan(formData.get('nama')),
    jenis: String(formData.get('jenis') ?? ''),
    ras: rapikan(formData.get('ras')),
  };

  if (!nilai.nama) return { nilai, error: 'Nama hewan wajib diisi.' };
  if (nilai.nama.length < 2) return { nilai, error: 'Nama hewan minimal 2 karakter.' };
  if (nilai.nama.length > 30) return { nilai, error: 'Nama hewan maksimal 30 karakter.' };
  if (!JENIS_HEWAN.includes(nilai.jenis)) {
    return { nilai, error: 'Pilih jenis hewan yang tersedia.' };
  }
  if (nilai.ras.length > 30) return { nilai, error: 'Ras maksimal 30 karakter.' };
  return { nilai };
}

// Satu pemilik tidak boleh punya dua hewan dengan nama sama (huruf besar kecil dianggap sama).
async function namaSudahDipakai(userId, nama, kecualiId) {
  const ada = await prisma.hewan.findFirst({
    where: {
      userId,
      nama: { equals: nama, mode: 'insensitive' },
      ...(kecualiId ? { NOT: { id: kecualiId } } : {}),
    },
    select: { id: true },
  });
  return Boolean(ada);
}

export async function tambahHewan(_stateLama, formData) {
  const session = await requireUser();

  const { nilai, error } = periksa(formData);
  if (error) return { nilai, error };
  if (await namaSudahDipakai(session.user.id, nilai.nama)) {
    return { nilai, error: 'Kamu sudah punya hewan dengan nama itu.' };
  }

  try {
    await prisma.hewan.create({
      data: {
        nama: nilai.nama,
        jenis: nilai.jenis,
        ras: nilai.ras || null,
        userId: session.user.id, // pemilik diambil dari session, bukan dari form
      },
    });
  } catch (e) {
    console.error(e);
    return { nilai, error: 'Gagal menyimpan. Coba lagi.' };
  }

  revalidatePath(HALAMAN);
  return {
    nilai: { nama: '', jenis: '', ras: '' },
    sukses: `${nilai.nama} berhasil ditambahkan.`,
  };
}

export async function ubahHewan(id, _stateLama, formData) {
  const session = await requireUser();

  const { nilai, error } = periksa(formData);
  if (error) return { nilai, error };
  if (await namaSudahDipakai(session.user.id, nilai.nama, id)) {
    return { nilai, error: 'Kamu sudah punya hewan dengan nama itu.' };
  }

  let hasil;
  try {
    // where memuat userId: hewan milik orang lain tidak akan pernah ikut berubah
    hasil = await prisma.hewan.updateMany({
      where: { id, userId: session.user.id },
      data: { nama: nilai.nama, jenis: nilai.jenis, ras: nilai.ras || null },
    });
  } catch (e) {
    console.error(e);
    return { nilai, error: 'Gagal menyimpan. Coba lagi.' };
  }
  if (hasil.count === 0) return { nilai, error: 'Hewan tidak ditemukan.' };

  revalidatePath(HALAMAN);
  redirect(HALAMAN); // redirect tidak boleh berada di dalam try/catch
}

export async function hapusHewan(formData) {
  const session = await requireUser();

  const id = Number(formData.get('id'));
  if (!Number.isSafeInteger(id)) return;

  // Booking milik hewan ini ikut terhapus (onDelete: Cascade di schema).
  await prisma.hewan.deleteMany({ where: { id, userId: session.user.id } });
  revalidatePath(HALAMAN);
}