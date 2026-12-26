import Link from 'next/link';
import KeputusanBooking from '@/components/KeputusanBooking';
import Paginasi from '@/components/Paginasi';
import StatusBooking from '@/components/StatusBooking';
import { LABEL_STATUS, STATUS } from '@/lib/booking';
import { bacaHalaman } from '@/lib/paginasi';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/session';
import { formatJadwalSingkat } from '@/lib/waktu';

export const metadata = {
  title: 'Booking | Dashboard Anabulia',
  description: 'Lihat semua booking dan setujui atau tolak booking yang menunggu.',
};

const PER_HALAMAN = 10;
const HALAMAN = '/dashboard/booking';

// Parameter alamat bisa berupa teks, daftar (?a=1&a=2), atau kosong.
const ambil = (nilai) => (Array.isArray(nilai) ? nilai[0] : nilai) ?? '';

export default async function DashboardBookingPage({ searchParams }) {
  await requireAdmin();

  const sp = await searchParams;
  const param = String(ambil(sp.status));
  // Tanpa pilihan, yang ditampilkan adalah booking yang menunggu (paling perlu ditangani).
  const status = param === 'semua' ? '' : STATUS[param] ? param : STATUS.MENUNGGU;
  const where = status ? { status } : {};

  const [total, hitungan] = await Promise.all([
    prisma.booking.count({ where }),
    prisma.booking.groupBy({ by: ['status'], _count: { _all: true } }),
  ]);
  const jumlah = Object.fromEntries(hitungan.map((h) => [h.status, h._count._all]));
  const semua = hitungan.reduce((a, h) => a + h._count._all, 0);

  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN));
  const halaman = Math.min(bacaHalaman(ambil(sp.halaman)), totalHalaman);

  const daftar = await prisma.booking.findMany({
    where,
    orderBy: { jadwal: status === STATUS.MENUNGGU ? 'asc' : 'desc' },
    skip: (halaman - 1) * PER_HALAMAN,
    take: PER_HALAMAN,
    select: {
      id: true,
      jadwal: true,
      status: true,
      catatan: true,
      hewan: { select: { nama: true, jenis: true, user: { select: { name: true } } } },
      layanan: { select: { nama: true } },
    },
  });

  const pilihan = [
    { nilai: STATUS.MENUNGGU, teks: `Menunggu (${jumlah.MENUNGGU ?? 0})`, param: '' },
    { nilai: STATUS.DISETUJUI, teks: `Disetujui (${jumlah.DISETUJUI ?? 0})`, param: 'DISETUJUI' },
    { nilai: STATUS.DITOLAK, teks: `Ditolak (${jumlah.DITOLAK ?? 0})`, param: 'DITOLAK' },
    { nilai: '', teks: `Semua (${semua})`, param: 'semua' },
  ];
  const paramAktif = pilihan.find((p) => p.nilai === status).param;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-extrabold">Booking</h1>

      <a
  href="/api/laporan/booking"
  download
  className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-biru px-6 py-3 font-semibold text-white"
>
  Unduh Laporan PDF
</a>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter status">
        {pilihan.map((p) => (
          <Link
            key={p.teks}
            href={p.param ? `${HALAMAN}?status=${p.param}` : HALAMAN}
            aria-current={p.nilai === status ? 'page' : undefined}
            className={`min-h-11 content-center rounded-full border-2 border-tinta px-5 font-semibold ${
              p.nilai === status ? 'bg-tinta text-white' : ''
            }`}
          >
            {p.teks}
          </Link>
        ))}
      </div>

      {daftar.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
          {status
            ? `Tidak ada booking berstatus ${LABEL_STATUS[status]}.`
            : 'Belum ada booking sama sekali.'}
        </p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead>
                <tr className="border-b-2 border-tinta">
                  <th className="py-2 pr-4">Pemilik</th>
                  <th className="py-2 pr-4">Hewan</th>
                  <th className="py-2 pr-4">Layanan</th>
                  <th className="py-2 pr-4">Jadwal</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {daftar.map((b) => (
                  <tr key={b.id} className="border-b border-tinta/20 align-top">
                    <td className="py-3 pr-4">{b.hewan.user.name}</td>
                    <td className="py-3 pr-4">
                      <span className="font-semibold">{b.hewan.nama}</span>
                      <span className="block text-sm text-tinta/70">{b.hewan.jenis}</span>
                    </td>
                    <td className="py-3 pr-4">
                      {b.layanan.nama}
                      {b.catatan && (
                        <span className="block text-sm text-tinta/70">Catatan: {b.catatan}</span>
                      )}
                    </td>
                    <td className="py-3 pr-4">{formatJadwalSingkat(b.jadwal)}</td>
                    <td className="py-3 pr-4">
                      <StatusBooking status={b.status} />
                    </td>
                    <td className="py-3">
                      {b.status === STATUS.MENUNGGU ? (
                        <KeputusanBooking id={b.id} namaHewan={b.hewan.nama} />
                      ) : (
                        <span className="text-tinta/60">Sudah diputuskan</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Paginasi
            halaman={halaman}
            totalHalaman={totalHalaman}
            path={HALAMAN}
            query={{ status: paramAktif }}
          />
        </>
      )}
    </div>
  );
}