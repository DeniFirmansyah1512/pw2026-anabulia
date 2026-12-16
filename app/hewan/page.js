import Link from 'next/link';
import HapusHewanButton from '@/components/HapusHewanButton';
import HewanForm from '@/components/HewanForm';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';
import { tambahHewan } from './actions';

export const metadata = {
  title: 'Hewan saya | Anabulia',
  description: 'Daftar hewan peliharaan milikmu: tambah, ubah, dan hapus.',
};

export default async function HewanPage() {
  const session = await requireUser();

  // Hanya hewan milik user yang sedang login.
  const daftar = await prisma.hewan.findMany({
    where: { userId: session.user.id },
    orderBy: { nama: 'asc' },
    include: { _count: { select: { booking: true } } },
  });

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-[5%] py-12">
      <h1 className="text-5xl font-extrabold">Hewan saya</h1>

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Tambah hewan</h2>
        <HewanForm action={tambahHewan} tombol="Tambah" />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Daftar hewan</h2>
        {daftar.length === 0 ? (
          <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
            Kamu belum mendaftarkan hewan. Tambahkan hewan pertamamu pada formulir di atas.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b-2 border-tinta">
                  <th className="py-2 pr-4">Nama</th>
                  <th className="py-2 pr-4">Jenis</th>
                  <th className="py-2 pr-4">Ras</th>
                  <th className="py-2">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {daftar.map((h) => (
                  <tr key={h.id} className="border-b border-tinta/20">
                    <td className="py-3 pr-4 font-semibold">{h.nama}</td>
                    <td className="py-3 pr-4">{h.jenis}</td>
                    <td className="py-3 pr-4">{h.ras ?? '-'}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/hewan/${h.id}/ubah`}
                          className="rounded-full border-2 border-biru px-4 py-1 text-biru"
                        >
                          Ubah
                        </Link>
                        <HapusHewanButton
                          id={h.id}
                          nama={h.nama}
                          jumlahBooking={h._count.booking}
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