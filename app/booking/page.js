import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import RiwayatBooking from '@/components/RiwayatBooking';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';
import { jadwalPalingAwal } from '@/lib/waktu';

export const metadata = {
  title: 'Booking | Anabulia',
  description: 'Buat booking layanan untuk hewanmu dan lihat riwayat serta statusnya.',
};

// Parameter alamat bisa berupa teks, daftar (?a=1&a=2), atau kosong.
const ambil = (nilai) => (Array.isArray(nilai) ? nilai[0] : nilai) ?? '';

export default async function BookingPage({ searchParams }) {
  const session = await requireUser();
  const sp = await searchParams;

  const [daftarHewan, daftarLayanan, riwayat] = await Promise.all([
    prisma.hewan.findMany({
      where: { userId: session.user.id },
      orderBy: { nama: 'asc' },
      select: { id: true, nama: true, jenis: true },
    }),
    prisma.layanan.findMany({
      orderBy: { nama: 'asc' },
      select: { id: true, nama: true, slug: true, harga: true },
    }),
    // Booking milik user, dicari lewat hewan yang dimilikinya.
    prisma.booking.findMany({
      where: { hewan: { userId: session.user.id } },
      orderBy: { jadwal: 'desc' },
      take: 50,
      select: {
        id: true,
        jadwal: true,
        status: true,
        catatan: true,
        hewan: { select: { nama: true } },
        layanan: { select: { nama: true, slug: true } },
      },
    }),
  ]);

  // Dari halaman detail layanan: /booking?layanan=mandi-sehat langsung memilih layanannya.
  const dipilih = daftarLayanan.find((l) => l.slug === String(ambil(sp.layanan)));

  // Batas terendah di kolom jadwal: 1 jam dari sekarang, menurut jam WIB.
  const minJadwal = jadwalPalingAwal();

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-[5%] py-12">
      <h1 className="text-5xl font-extrabold">Booking</h1>

      {daftarHewan.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-xl bg-langit/40 px-4 py-6">
          <p>Kamu belum mendaftarkan hewan, jadi belum bisa membuat booking.</p>
          <Link href="/hewan" className="rounded-full bg-biru px-6 py-3 font-semibold text-white">
            Tambah hewan dulu
          </Link>
        </div>
      ) : (
        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-extrabold">Buat booking baru</h2>
          <BookingForm
            daftarHewan={daftarHewan}
            daftarLayanan={daftarLayanan}
            nilaiAwal={{
              hewanId: '',
              layananId: dipilih ? String(dipilih.id) : '',
              jadwal: '',
              catatan: '',
            }}
            minJadwal={minJadwal}
          />
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-extrabold">Riwayat booking</h2>
        <RiwayatBooking daftar={riwayat} />
      </section>
    </div>
  );
}