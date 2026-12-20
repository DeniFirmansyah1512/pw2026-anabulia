import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { formatDurasi, formatRupiah, warnaKategori } from '@/lib/format';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

// cache: judul halaman dan isi halaman memakai satu kali pengambilan data yang sama.
const ambilLayanan = cache((slug) =>
  prisma.layanan.findUnique({
    where: { slug },
    include: { kategori: { orderBy: { nama: 'asc' } } },
  }),
);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const layanan = await ambilLayanan(slug);

  if (!layanan) {
    return {
      title: 'Layanan tidak ditemukan | Anabulia',
      description: 'Layanan yang kamu cari tidak ada atau sudah dihapus.',
    };
  }
  return {
    title: `${layanan.nama} | Anabulia`,
    description: layanan.deskripsi.slice(0, 160),
  };
}

export default async function DetailLayananPage({ params }) {
  const { slug } = await params;
  const layanan = await ambilLayanan(slug);
  if (!layanan) notFound();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-[5%] py-12">
      <Link href="/layanan" className="underline">
        &larr; Semua layanan
      </Link>

      <div className="flex flex-wrap items-center gap-6">
        <span
          aria-hidden="true"
          className={`h-28 w-28 shrink-0 rounded-t-full rounded-b-3xl ${warnaKategori(
            layanan.kategori[0]?.nama,
          )}`}
        />
        <div className="flex flex-col gap-3">
          <h1 className="text-5xl font-extrabold">{layanan.nama}</h1>
          <ul className="flex flex-wrap gap-2">
            {layanan.kategori.map((k) => (
              <li key={k.id} className="rounded-full border-2 border-tinta px-4 py-1">
                {k.nama}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-lime/40 p-5">
          <dt className="text-sm text-tinta/70">Harga</dt>
          <dd className="font-judul text-3xl font-extrabold">{formatRupiah(layanan.harga)}</dd>
        </div>
        <div className="rounded-2xl bg-langit/40 p-5">
          <dt className="text-sm text-tinta/70">Durasi</dt>
          <dd className="font-judul text-3xl font-extrabold">{formatDurasi(layanan.durasi)}</dd>
        </div>
      </dl>

      <section className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold">Tentang layanan ini</h2>
        <p className="text-lg leading-relaxed">{layanan.deskripsi}</p>
      </section>
    </div>
  );
}