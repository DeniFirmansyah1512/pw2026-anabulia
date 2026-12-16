import { notFound } from "next/navigation";
import KategoriForm from "@/components/KategoriForm";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { ubahKategori } from "../../actions";

export const metadata = {
  title: "Ubah kategori | Dashboard Anabulia",
  description: "Ubah nama kategori layanan.",
};

export default async function UbahKategoriPage({ params }) {
  // Wajib login sebagai admin
  await requireAdmin();

  // Ambil ID dari URL dan pastikan formatnya angka bulat positif; jika bukan, tampilkan 404
  const { id } = await params;
  const kategoriId = Number(id);
  if (
    !Number.isSafeInteger(kategoriId) ||
    kategoriId < 1 ||
    kategoriId > 2147483647
  ) {
    notFound();
  }

  // Ambil data kategori dari database; jika ID tidak ditemukan, tampilkan 404
  const kategori = await prisma.kategori.findUnique({
    where: { id: kategoriId },
  });
  if (!kategori) notFound();

  return (
    <div className="flex flex-col gap-6">
      {/* Judul halaman Ubah Kategori */}
      <h1 className="text-4xl font-extrabold">Ubah kategori</h1>

      {/* Memakai ulang komponen KategoriForm dengan data awal dan tombol Batal aktif */}
      <KategoriForm
        action={ubahKategori.bind(null, kategori.id)}
        nilaiAwal={kategori.nama}
        tombol="Simpan perubahan"
        tampilkanBatal
      />
    </div>
  );
}
