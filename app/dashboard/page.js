import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

export const metadata = {
  title: "Dashboard | Anabulia",
  description:
    "Ringkasan data layanan, kategori, dan booking untuk admin Anabulia.",
};

const tanggal = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" });

export default async function DashboardPage() {
  // (1) Dicek lagi di halaman: layout tidak dijalankan ulang saat pindah antarhalaman.
  const session = await requireAdmin();

  // (2) Semua angka dihitung langsung dari database sekaligus (Promise.all agar cepat).
  const [
    jumlahLayanan,
    jumlahKategori,
    bookingMenunggu,
    jumlahPengguna,
    perKategori,
    terbaru,
  ] = await Promise.all([
    prisma.layanan.count(),
    prisma.kategori.count(),
    prisma.booking.count({ where: { status: "MENUNGGU" } }),
    prisma.user.count({ where: { role: "user" } }),
    // (3) _count menghitung jumlah layanan lewat relasi many-to-many.
    prisma.kategori.findMany({
      orderBy: { nama: "asc" },
      include: { _count: { select: { layanan: true } } },
    }),
    // (4) Ambil 5 layanan terbaru berdasarkan waktu dibuat.
    prisma.layanan.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, nama: true, harga: true, createdAt: true },
    }),
  ]);

  const terbesar = Math.max(1, ...perKategori.map((k) => k._count.layanan));

  const kartu = [
    { label: "Layanan", nilai: jumlahLayanan, warna: "bg-langit" },
    { label: "Kategori", nilai: jumlahKategori, warna: "bg-lime" },
    { label: "Booking menunggu", nilai: bookingMenunggu, warna: "bg-pink" },
    { label: "Pengguna", nilai: jumlahPengguna, warna: "bg-tinta/10" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-extrabold">Ringkasan</h1>
        <p className="text-lg">
          Halo, {session.user.name}. Ini kondisi Anabulia saat ini.
        </p>
      </div>

      {/* (5) 4 kartu angka ringkasan */}
      <section
        aria-label="Angka ringkasan"
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {kartu.map((k) => (
          <div key={k.label} className={`rounded-3xl p-5 ${k.warna}`}>
            <p className="font-judul text-5xl font-extrabold">{k.nilai}</p>
            <p>{k.label}</p>
          </div>
        ))}
      </section>

      {/* (6) Grafik batang layanan per kategori */}
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Layanan per kategori</h2>
        {perKategori.length === 0 ? (
          <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
            Belum ada kategori.
          </p>
        ) : (
          <ul className="flex max-w-xl flex-col gap-4">
            {perKategori.map((k) => (
              <li key={k.id}>
                <div className="flex justify-between">
                  <span>{k.nama}</span>
                  <span className="font-semibold">{k._count.layanan}</span>
                </div>
                <div className="h-3 rounded-full bg-tinta/10">
                  <div
                    className="h-3 rounded-full bg-biru"
                    style={{ width: `${(k._count.layanan / terbesar) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="text-sm text-tinta/70">
          Satu layanan bisa masuk lebih dari satu kategori, jadi jumlah di atas
          bisa lebih besar dari total layanan.
        </p>
      </section>

      {/* (7) Daftar 5 layanan terbaru yang bisa diklik menuju halaman Ubah */}
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Layanan terbaru</h2>
        {terbaru.length === 0 ? (
          <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
            Belum ada layanan.
          </p>
        ) : (
          <ul className="flex max-w-xl flex-col">
            {terbaru.map((l) => (
              <li
                key={l.id}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-tinta/20 py-3"
              >
                <span>
                  <Link
                    href={`/dashboard/layanan/${l.id}/ubah`}
                    className="font-semibold underline"
                  >
                    {l.nama}
                  </Link>
                  <span className="block text-sm text-tinta/70">
                    {tanggal.format(l.createdAt)}
                  </span>
                </span>
                <span className="font-semibold">{formatRupiah(l.harga)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
