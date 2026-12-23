import Image from 'next/image';
import Link from 'next/link';
import Paginasi from '@/components/Paginasi';
import { ambilRas } from '@/lib/anjing';
import { bacaHalaman } from '@/lib/paginasi';

export const metadata = {
  title: 'Ras anjing | Anabulia',
  description: 'Kenali berbagai ras anjing beserta asal, kelompok, dan temperamennya.',
};

const PER_HALAMAN = 12;

// Parameter alamat bisa berupa teks, daftar (?a=1&a=2), atau kosong.
const ambil = (nilai) => (Array.isArray(nilai) ? nilai[0] : nilai) ?? '';

export default async function RasPage({ searchParams }) {
  const sp = await searchParams;
  const cari = String(ambil(sp.cari)).trim().replace(/\s+/g, ' ').slice(0, 50);

  // Diambil di server. Kalau gagal, error.js yang tampil.
  const semua = await ambilRas();

  const kunci = cari.toLowerCase();
  const hasil = kunci
    ? semua.filter(
        (r) =>
          r.nama.toLowerCase().includes(kunci) || r.kelompok?.toLowerCase().includes(kunci),
      )
    : semua;

  const totalHalaman = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
  const halaman = Math.min(bacaHalaman(ambil(sp.halaman)), totalHalaman);
  const tampil = hasil.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-[5%] py-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-5xl font-extrabold">Ras anjing</h1>
        <p className="text-lg text-tinta/80">
          Kenali ras anjing sebelum memilih layanan yang cocok untuknya.
        </p>
      </div>

      <form action="/ras" className="flex flex-wrap items-center gap-3">
        <label htmlFor="cari" className="sr-only">
          Cari ras
        </label>
        <input
          id="cari"
          name="cari"
          defaultValue={cari}
          maxLength={50}
          placeholder="Cari nama atau kelompok ras, misalnya terrier"
          className="w-full max-w-md rounded-full border-2 border-biru bg-white px-5 py-3"
        />
        <button className="rounded-full bg-biru px-6 py-3 font-semibold text-white">Cari</button>
        {cari && (
          <Link href="/ras" className="underline">
            Reset
          </Link>
        )}
      </form>

      {tampil.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
          {cari
            ? `Tidak ada ras yang cocok dengan "${cari}".`
            : 'Data ras anjing belum tersedia.'}
        </p>
      ) : (
        <>
          <p className="text-tinta/70">
            Menampilkan {(halaman - 1) * PER_HALAMAN + 1}-
            {(halaman - 1) * PER_HALAMAN + tampil.length} dari {hasil.length} ras
            {cari ? ` untuk "${cari}"` : ''}.
          </p>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tampil.map((r) => (
              <li
                key={r.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-tinta bg-white"
              >
                <div className="relative aspect-[4/3] bg-langit/40">
                  {r.gambar ? (
                    <Image
                      src={r.gambar}
                      alt={`Foto ${r.nama}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-tinta/60">
                      Foto belum tersedia
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h2 className="font-judul text-2xl font-extrabold">{r.nama}</h2>

                  <p className="flex flex-wrap gap-2 text-sm">
                    {r.kelompok && (
                      <span className="rounded-full bg-lime px-3 py-1 font-semibold">
                        {r.kelompok}
                      </span>
                    )}
                    {r.asal && <span className="rounded-full bg-pink px-3 py-1">{r.asal}</span>}
                  </p>

                  {r.temperamen && <p className="line-clamp-3">{r.temperamen}</p>}

                  {(r.umur || r.berat || r.tinggi) && (
                    <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                      {r.umur && (
                        <>
                          <dt className="text-tinta/70">Umur</dt>
                          <dd>{r.umur}</dd>
                        </>
                      )}
                      {r.berat && (
                        <>
                          <dt className="text-tinta/70">Berat</dt>
                          <dd>{r.berat}</dd>
                        </>
                      )}
                      {r.tinggi && (
                        <>
                          <dt className="text-tinta/70">Tinggi</dt>
                          <dd>{r.tinggi}</dd>
                        </>
                      )}
                    </dl>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <Paginasi halaman={halaman} totalHalaman={totalHalaman} path="/ras" query={{ cari }} />
        </>
      )}

      <p className="text-sm text-tinta/70">Data ras dan foto berasal dari TheDogAPI.</p>
    </div>
  );
}