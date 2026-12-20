import Link from 'next/link';
import { formatDurasi, formatRupiah } from '@/lib/format';
import { prisma } from '@/lib/prisma';

export const metadata = {
  title: 'Layanan | Anabulia',
  description: 'Daftar layanan grooming, penitipan, dan kesehatan untuk kucing dan anjing.',
};

// Data layanan selalu diambil baru dari database, bukan disimpan saat build.
export const dynamic = 'force-dynamic';

const WARNA = {
  Grooming: 'bg-pink',
  Penitipan: 'bg-lime',
  Kesehatan: 'bg-langit',
};

export default async function LayananPage() {
  const daftar = await prisma.layanan.findMany({
    orderBy: { id: 'asc' },
    include: { kategori: { orderBy: { nama: 'asc' } } },
  });

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-[5%] py-12">
      <h1 className="text-5xl font-extrabold">Layanan</h1>

      {daftar.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
          Belum ada layanan yang tersedia. Silakan kembali lagi nanti.
        </p>
      ) : (
        <>
          <p className="text-tinta/70">Menampilkan {daftar.length} layanan.</p>
          <ul>
            {daftar.map((l) => (
              <li key={l.id} className="border-b-2 border-tinta/10">
                <Link
                  href={`/layanan/${l.slug}`}
                  className="flex flex-wrap items-center gap-5 py-5 hover:bg-tinta/5"
                >
                  <span
                    aria-hidden="true"
                    className={`h-16 w-16 shrink-0 rounded-t-full rounded-b-2xl ${
                      WARNA[l.kategori[0]?.nama] ?? 'bg-tinta/10'
                    }`}
                  />
                  <span className="min-w-[200px] flex-1">
                    <span className="block font-judul text-2xl font-extrabold">{l.nama}</span>
                    <span className="block text-tinta/70">
                      {l.kategori.map((k) => k.nama).join(', ')} · {formatDurasi(l.durasi)}
                    </span>
                  </span>
                  <span className="font-judul text-xl font-extrabold">
                    {formatRupiah(l.harga)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}