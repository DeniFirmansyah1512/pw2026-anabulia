import Link from 'next/link';
import StatusBooking from '@/components/StatusBooking';
import { formatJadwal } from '@/lib/waktu';

export default function RiwayatBooking({ daftar }) {
  if (daftar.length === 0) {
    return <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">Belum ada booking.</p>;
  }

  return (
    <ul className="flex flex-col">
      {daftar.map((b) => (
        <li
          key={b.id}
          className="flex flex-wrap items-start justify-between gap-3 border-b border-tinta/20 py-4"
        >
          <div className="flex flex-col gap-1">
            <Link href={`/layanan/${b.layanan.slug}`} className="font-judul text-xl font-extrabold underline">
              {b.layanan.nama}
            </Link>
            <p>
              untuk <span className="font-semibold">{b.hewan.nama}</span>
            </p>
            <p className="text-tinta/70">{formatJadwal(b.jadwal)}</p>
            {b.catatan && <p className="text-sm">Catatan: {b.catatan}</p>}
          </div>
          <StatusBooking status={b.status} />
        </li>
      ))}
    </ul>
  );
}