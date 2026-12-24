import Link from 'next/link';
import { formatRupiah, warnaKategori } from '@/lib/format';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';

export const metadata = {
  title: 'Anabulia | Perawatan Hewan Peliharaan',
  description:
    'Grooming, penitipan, dan cek kesehatan untuk kucing dan anjing. Pilih layanan, atur jadwal, kami konfirmasi.',
};

// Harga "mulai dari" dihitung dari database, jadi halaman diambil baru setiap dibuka.
export const dynamic = 'force-dynamic';

const KETERANGAN = {
  Grooming: 'Mandi, sisir, dan potong kuku.',
  Penitipan: 'Kandang bersih dan kabar harian.',
  Kesehatan: 'Vaksin dan konsultasi dokter.',
};

const LANGKAH = [
  { judul: 'Pilih layanan', isi: 'Cari layanan yang cocok, lihat harga, durasi, dan ulasan.' },
  { judul: 'Daftarkan hewanmu', isi: 'Masuk, lalu catat nama, jenis, dan ras hewan peliharaanmu.' },
  { judul: 'Atur jadwal', isi: 'Pilih tanggal dan jam. Admin akan menyetujui bookingmu.' },
];

export default async function Beranda() {
  const [kategori, session] = await Promise.all([
    prisma.kategori.findMany({
      orderBy: { nama: 'asc' },
      select: { id: true, nama: true, layanan: { select: { harga: true } } },
    }),
    getSession(),
  ]);

  const kartu = kategori.map((k) => ({
    id: k.id,
    nama: k.nama,
    jumlah: k.layanan.length,
    mulai: k.layanan.length > 0 ? Math.min(...k.layanan.map((l) => l.harga)) : null,
  }));

  return (
    <>
      <section className="bg-biru px-[5%] py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12">
          <div className="flex min-w-[280px] flex-1 flex-col gap-6">
            <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-7xl">
              Anabul wangi, kamu tenang.
            </h1>
            <p className="max-w-xl text-xl leading-relaxed">
              Grooming, titip inap, dan cek kesehatan untuk kucing dan anjing. Pilih jadwal,
              kami konfirmasi.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/booking"
                className="rounded-full bg-lime px-7 py-4 font-semibold text-tinta"
              >
                Booking jadwal
              </Link>
              <Link
                href="/layanan"
                className="rounded-full border-2 border-white px-7 py-4 font-semibold"
              >
                Lihat layanan
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="grid aspect-[4/5] w-full max-w-sm place-items-center rounded-t-full rounded-b-3xl bg-pink"
          >
            <svg viewBox="0 0 100 100" className="h-44 w-44 fill-tinta">
              <ellipse cx="50" cy="66" rx="22" ry="18" />
              <ellipse cx="22" cy="42" rx="9" ry="12" />
              <ellipse cx="40" cy="26" rx="9" ry="13" />
              <ellipse cx="60" cy="26" rx="9" ry="13" />
              <ellipse cx="78" cy="42" rx="9" ry="12" />
            </svg>
          </div>
        </div>
      </section>

      <section className="px-[5%] py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <h2 className="text-4xl font-extrabold md:text-5xl">Hari ini si bulu butuh apa?</h2>

          {kartu.length === 0 ? (
            <p className="rounded-xl bg-langit/40 px-4 py-6">
              Layanan sedang disiapkan. Silakan kembali lagi nanti.
            </p>
          ) : (
            <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {kartu.map((k, i) => (
                <li key={k.id}>
                  <Link
                    href={`/layanan?kategori=${encodeURIComponent(k.nama)}`}
                    className={`flex h-full flex-col items-center gap-3 rounded-t-[140px] rounded-b-4xl px-6 pb-8 pt-6 text-center transition-transform hover:rotate-0 ${warnaKategori(
                      k.nama,
                    )} ${i % 2 === 0 ? '-rotate-2' : 'rotate-1'}`}
                  >
                    <span
                      aria-hidden="true"
                      className="mb-5 h-6 w-6 rounded-full border-4 border-tinta bg-kertas"
                    />
                    <h3 className="text-3xl font-extrabold">{k.nama}</h3>
                    <p>{KETERANGAN[k.nama] ?? 'Lihat layanan yang tersedia.'}</p>
                    <p className="font-semibold">
                      {k.mulai ? `mulai ${formatRupiah(k.mulai)}` : 'belum ada layanan'}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="bg-langit/40 px-[5%] py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <h2 className="text-4xl font-extrabold md:text-5xl">Gampang, tiga langkah</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {LANGKAH.map((l, i) => (
              <li key={l.judul} className="flex flex-col gap-3 rounded-3xl bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-lime font-judul text-2xl font-extrabold">
                  {i + 1}
                </span>
                <h3 className="text-2xl font-extrabold">{l.judul}</h3>
                <p>{l.isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {!session && (
        <section className="px-[5%] py-16">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-3xl bg-tinta px-8 py-10 text-white">
            <p className="max-w-xl text-3xl font-extrabold">
              Belum punya akun? Daftar gratis dan atur booking pertamamu.
            </p>
            <Link
              href="/register"
              className="rounded-full bg-lime px-7 py-4 font-semibold text-tinta"
            >
              Daftar sekarang
            </Link>
          </div>
        </section>
      )}
    </>
  );
}