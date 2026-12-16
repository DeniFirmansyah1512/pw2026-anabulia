"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

const HALAMAN = "/dashboard/kategori";

// Validasi di server. Hasilnya { nama } kalau valid, atau { nama, error } kalau tidak.
function periksaNama(nilai) {
  const nama = String(nilai ?? "")
    .trim()
    .replace(/\s+/g, " ");
  if (!nama) return { nama, error: "Nama kategori wajib diisi." };
  if (nama.length < 3)
    return { nama, error: "Nama kategori minimal 3 karakter." };
  if (nama.length > 30)
    return { nama, error: "Nama kategori maksimal 30 karakter." };
  return { nama };
}

// Nama kategori tidak boleh kembar, tanpa membedakan huruf besar dan kecil.
async function namaSudahDipakai(nama, kecualiId) {
  const ada = await prisma.kategori.findFirst({
    where: {
      nama: { equals: nama, mode: "insensitive" },
      ...(kecualiId ? { NOT: { id: kecualiId } } : {}),
    },
    select: { id: true },
  });
  return Boolean(ada);
}

export async function tambahKategori(_stateLama, formData) {
  await requireAdmin();

  const { nama, error } = periksaNama(formData.get("nama"));
  if (error) return { nama, error };
  if (await namaSudahDipakai(nama)) {
    return { nama, error: "Nama kategori sudah digunakan." };
  }

  try {
    await prisma.kategori.create({ data: { nama } });
  } catch (e) {
    console.error(e);
    return { nama, error: "Gagal menyimpan. Coba lagi." };
  }

  revalidatePath(HALAMAN);
  return { nama: "", sukses: `Kategori "${nama}" berhasil ditambahkan.` };
}

export async function ubahKategori(id, _stateLama, formData) {
  await requireAdmin();

  const { nama, error } = periksaNama(formData.get("nama"));
  if (error) return { nama, error };
  if (await namaSudahDipakai(nama, id)) {
    return { nama, error: "Nama kategori sudah digunakan." };
  }

  let hasil;
  try {
    hasil = await prisma.kategori.updateMany({ where: { id }, data: { nama } });
  } catch (e) {
    console.error(e);
    return { nama, error: "Gagal menyimpan. Coba lagi." };
  }
  if (hasil.count === 0) return { nama, error: "Kategori tidak ditemukan." };

  revalidatePath(HALAMAN);
  redirect(HALAMAN); // redirect tidak boleh berada di dalam try/catch
}

export async function hapusKategori(formData) {
  await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isSafeInteger(id)) return;

  // Kaitan ke layanan (tabel penghubung) ikut terhapus otomatis.
  await prisma.kategori.deleteMany({ where: { id } });
  revalidatePath(HALAMAN);
}
