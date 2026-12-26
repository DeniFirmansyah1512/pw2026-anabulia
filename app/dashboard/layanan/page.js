import Link from "next/link";
import HapusLayananButton from "@/components/HapusLayananButton";
import Paginasi from "@/components/Paginasi";
import { formatDurasi, formatRupiah } from "@/lib/format";
import { bacaHalaman } from "@/lib/paginasi";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { tampilkanDurasi } from "@/lib/durasi";

export const metadata = {
  title: "Layanan | Dashboard Anabulia",
  description:
    "Kelola layanan: cari, tambah, ubah, dan hapus beserta kategorinya.",
};

// (1) 5 data per halaman supaya 10 data bawaan terbagi menjadi 2 halaman.
const PER_HALAMAN = 5;
const HALAMAN = "/dashboard/layanan";

// Parameter alamat bisa berupa teks, daftar (?cari=a&cari=b), atau kosong.
const ambil = (nilai) => (Array.isArray(nilai) ? nilai[0] : nilai) ?? "";

export default async function DashboardLayananPage({ searchParams }) {
  // (2) Halaman wajib tetap diamankan admin di baris pertama.
  await requireAdmin();

  // (3) searchParams wajib di-await.
  const sp = await searchParams;
  const cari = String(ambil(sp.cari)).trim().replace(/\s+/g, " ").slice(0, 50);

  // (4) Cari di nama layanan ATAU nama kategori (many-to-many), tanpa beda huruf besar/kecil.
  const where = cari
    ? {
        OR: [
          { nama: { contains: cari, mode: "insensitive" } },
          {
            kategori: {
              some: { nama: { contains: cari, mode: "insensitive" } },
            },
          },
        ],
      }
    : {};

  // (5) Pagination pakai count (total), skip (lewati halaman lalu), dan take (ambil 5 data).
  const total = await prisma.layanan.count({ where });
  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN));
  const halaman = Math.min(bacaHalaman(ambil(sp.halaman)), totalHalaman);

  const daftar = await prisma.layanan.findMany({
    where,
    orderBy: { id: "asc" },
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
    include: {
      kategori: { orderBy: { nama: "asc" } },
      _count: { select: { booking: true, ulasan: true } },
    },
  });

  const dari = total === 0 ? 0 : (halaman - 1) * PER_HALAMAN + 1;
  const sampai = (halaman - 1) * PER_HALAMAN + daftar.length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-extrabold">Layanan</h1>
        <Link
          href="/dashboard/layanan/baru"
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white"
        >
          Tambah layanan
        </Link>
      </div>

      {/* (6) Form GET: mengirim ?cari=... ke URL (bisa dibagikan & jalan tanpa JavaScript). */}
      <form action={HALAMAN} className="flex flex-wrap items-center gap-3">
        <label htmlFor="cari" className="sr-only">
          Cari layanan
        </label>
        <input
          id="cari"
          name="cari"
          defaultValue={cari}
          maxLength={50}
          placeholder="Cari nama layanan atau kategori"
          className="w-full max-w-sm rounded-full border-2 border-biru bg-white px-5 py-3"
        />
        <button className="rounded-full bg-biru px-6 py-3 font-semibold text-white">
          Cari
        </button>
        {cari && (
          <Link href={HALAMAN} className="underline">
            Reset
          </Link>
        )}
      </form>

      {daftar.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
          {cari
            ? `Tidak ada layanan yang cocok dengan "${cari}".`
            : "Belum ada layanan. Klik Tambah layanan untuk membuat yang pertama."}
        </p>
      ) : (
        <>
          <p className="text-tinta/70">
            Menampilkan {dari}-{sampai} dari {total} layanan
            {cari ? ` untuk "${cari}"` : ""}.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b-2 border-tinta">
                  <th className="py-2 pr-4">Gambar</th>
                  <th className="py-2 pr-4">Nama</th>
                  <th className="py-2 pr-4">Kategori</th>
                  <th className="py-2 pr-4">Harga</th>
                  <th className="py-2 pr-4">Durasi</th>
                  <th className="py-2">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {daftar.map((l) => (
                  <tr key={l.id} className="border-b border-tinta/20">
                    <td className="py-3 pr-4">
                      {l.gambar ? (
                        <img
                          src={l.gambar}
                          alt={l.nama}
                          className="h-16 w-16 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-200 text-xs text-gray-500">
                          No image
                        </div>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-semibold">{l.nama}</td>
                    <td className="py-3 pr-4">
                      {l.kategori.map((k) => k.nama).join(", ")}
                    </td>
                    <td className="py-3 pr-4">{formatRupiah(l.harga)}</td>
                    <td className="py-3 pr-4">{tampilkanDurasi(l.durasi, l.durasiTeks)}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/dashboard/layanan/${l.id}/ubah`}
                          className="rounded-full border-2 border-biru px-4 py-1 text-biru"
                        >
                          Ubah
                        </Link>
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

          {/* (7) query={{ cari }} supaya kata pencarian tidak hilang waktu pindah halaman. */}
          <Paginasi
            halaman={halaman}
            totalHalaman={totalHalaman}
            path={HALAMAN}
            query={{ cari }}
          />
        </>
      )}
    </div>
  );
}
