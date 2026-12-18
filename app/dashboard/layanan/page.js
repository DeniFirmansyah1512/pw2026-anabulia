import Link from "next/link";
import HapusLayananButton from "@/components/HapusLayananButton";
import { formatDurasi, formatRupiah } from "@/lib/format"; // Helper format harga & durasi buatan Halim (PR #13)
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

// [BAGIAN 1: METADATA] Mengatur judul tab browser dan deskripsi halaman
export const metadata = {
  title: "Layanan | Dashboard Anabulia",
  description: "Kelola layanan: tambah, ubah, dan hapus beserta kategorinya.",
};

// [BAGIAN 2: SERVER COMPONENT] Berjalan di server, jadi bisa query database langsung tanpa API tambahan
export default async function DashboardLayananPage() {
  // [BAGIAN 3: PROTEKSI HALAMAN] Wajib login admin (user biasa dilempar ke /, belum login ke /login)
  await requireAdmin();

  // [BAGIAN 4: AMBIL DATA DARI DATABASE]
  // - orderBy: urutkan dari ID terkecil ke terbesar
  // - include.kategori: ikut tarik semua kategori layanan ini (many-to-many), urut abjad
  // - include._count: hitung jumlah booking & ulasan saja (lebih ringan daripada narik semua barisnya)
  const daftar = await prisma.layanan.findMany({
    orderBy: { id: "asc" },
    include: {
      kategori: { orderBy: { nama: "asc" } },
      _count: { select: { booking: true, ulasan: true } },
    },
  });

  return (
    <div className="flex flex-col gap-6">
      {/* [BAGIAN 5: HEADER & TOMBOL TAMBAH] */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">Layanan</h1>
        <Link
          href="/dashboard/layanan/baru"
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white"
        >
          Tambah layanan
        </Link>
      </div>

      {/* [BAGIAN 6: KONDISI DATA KOSONG VS ADA DATA] */}
      {daftar.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
          Belum ada layanan. Klik Tambah layanan untuk membuat yang pertama.
        </p>
      ) : (
        // overflow-x-auto + min-w-[760px]: bikin tabel bisa digeser ke samping di layar HP (375 px)
        // tanpa membuat seluruh halaman ikut melebar
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b-2 border-tinta">
                <th className="py-2 pr-4">Nama</th>
                <th className="py-2 pr-4">Kategori</th>
                <th className="py-2 pr-4">Harga</th>
                <th className="py-2 pr-4">Durasi</th>
                <th className="py-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {/* [BAGIAN 7: LOOPING BARIS TABEL] */}
              {daftar.map((l) => (
                <tr key={l.id} className="border-b border-tinta/20">
                  <td className="py-3 pr-4 font-semibold">{l.nama}</td>
                  {/* Ambil nama tiap kategori lalu gabungkan dengan koma, misal: "Grooming, Kesehatan" */}
                  <td className="py-3 pr-4">
                    {l.kategori.map((k) => k.nama).join(", ")}
                  </td>
                  {/* Ubah angka mentah jadi tampilan rapi, misal: 75000 -> "Rp 75.000", 60 -> "1 jam" */}
                  <td className="py-3 pr-4">{formatRupiah(l.harga)}</td>
                  <td className="py-3 pr-4">{formatDurasi(l.durasi)}</td>
                  {/* [BAGIAN 8: TOMBOL AKSI UBAH & HAPUS] */}
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      {/* Arahkan ke halaman dinamis app/dashboard/layanan/[id]/ubah/page.js */}
                      <Link
                        href={`/dashboard/layanan/${l.id}/ubah`}
                        className="rounded-full border-2 border-biru px-4 py-1 text-biru"
                      >
                        Ubah
                      </Link>
                      {/* Kirim jumlah booking & ulasan ke tombol hapus untuk teks popup konfirmasi */}
                      <HapusLayananButton
                        id={l.id}
                        nama={l.nama}
                        jumlahBooking={l._count.booking}
                        jumlahUlasan={l._count.ulasan}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
