import Link from "next/link";
import HapusKategoriButton from "@/components/HapusKategoriButton";
import KategoriForm from "@/components/KategoriForm";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { tambahKategori } from "./actions";

// Judul tab browser (SEO & metadata halaman)
export const metadata = {
  title: "Kategori | Dashboard Anabulia",
  description: "Kelola kategori layanan: tambah, ubah, dan hapus.",
};

export default async function KategoriPage() {
  // Wajib login sebagai admin untuk membuka halaman ini
  await requireAdmin();

  // Ambil daftar kategori urut abjad + hitung jumlah layanan terkait (relasi many-to-many)
  const daftar = await prisma.kategori.findMany({
    orderBy: { nama: "asc" },
    include: { _count: { select: { layanan: true } } },
  });

  return (
    // Wadah utama halaman (ubah jarak antar bagian di gap-8)
    <div className="flex flex-col gap-8">
      {/* Judul utama halaman */}
      <h1 className="text-4xl font-extrabold">Kategori</h1>

      {/* BAGIAN 1: Formulir Tambah Kategori Baru */}
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Tambah kategori</h2>
        <KategoriForm action={tambahKategori} tombol="Tambah" />
      </section>

      {/* BAGIAN 2: Tabel Daftar Kategori */}
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Daftar kategori</h2>

        {daftar.length === 0 ? (
          // Tampilan kotak info jika database kategori masih kosong
          <p className="rounded-xl bg-langit/40 px-4 py-3">
            Belum ada kategori.
          </p>
        ) : (
          // Pembungkus tabel agar bisa di-scroll horizontal di layar HP (375px)
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left">
              {/* Baris Judul Kolom Tabel */}
              <thead>
                <tr className="border-b-2 border-tinta">
                  <th className="py-2 pr-4">No</th>
                  <th className="py-2 pr-4">Nama</th>
                  <th className="py-2 pr-4">Jumlah layanan</th>
                  <th className="py-2">Aksi</th>
                </tr>
              </thead>

              {/* Isi Baris Data Tabel */}
              <tbody>
                {daftar.map((k, i) => (
                  <tr key={k.id} className="border-b border-tinta/20">
                    {/* Kolom Nomor Urut */}
                    <td className="py-3 pr-4">{i + 1}</td>
                    {/* Kolom Nama Kategori */}
                    <td className="py-3 pr-4 font-semibold">{k.nama}</td>
                    {/* Kolom Jumlah Layanan yang Menggunakan Kategori Ini */}
                    <td className="py-3 pr-4">{k._count.layanan}</td>
                    {/* Kolom Tombol Aksi (Ubah & Hapus) */}
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        {/* Tombol Ubah: mengarah ke halaman edit sesuai ID */}
                        <Link
                          href={`/dashboard/kategori/${k.id}/ubah`}
                          className="rounded-full border-2 border-biru px-4 py-1 text-biru"
                        >
                          Ubah
                        </Link>
                        {/* Tombol Hapus: memunculkan konfirmasi sebelum menghapus */}
                        <HapusKategoriButton
                          id={k.id}
                          nama={k.nama}
                          jumlahLayanan={k._count.layanan}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
