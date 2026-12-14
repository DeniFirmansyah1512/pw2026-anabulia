import 'dotenv/config';
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

// @prisma/client adalah modul CommonJS, jadi diimpor lewat default export.
const { PrismaClient } = pkg;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

// [nama, deskripsi, harga (Rp), durasi (menit), kategori]
const data = [
  ['Mandi Sehat', 'Mandi dengan sampo khusus hewan, pengeringan, dan sisir ringan. Cocok untuk perawatan rutin.', 75000, 60, ['Grooming']],
  ['Grooming Lengkap', 'Mandi, potong bulu, bersihkan telinga, dan potong kuku dalam satu paket.', 150000, 120, ['Grooming']],
  ['Potong Kuku', 'Kuku dipotong rapi oleh groomer berpengalaman supaya anabul nyaman berjalan.', 25000, 15, ['Grooming']],
  ['Mandi Anti Kutu', 'Mandi dengan sampo anti kutu dan jamur untuk hewan yang sering menggaruk.', 100000, 75, ['Grooming', 'Kesehatan']],
  ['Titip Harian', 'Penitipan sehari penuh di kandang bersih dengan jadwal makan dan jalan-jalan.', 60000, 1440, ['Penitipan']],
  ['Titip Mingguan', 'Paket penitipan tujuh hari dengan kabar harian lewat foto untuk pemilik.', 360000, 10080, ['Penitipan']],
  ['Titip dan Mandi', 'Penitipan satu hari ditambah mandi sebelum dijemput.', 120000, 1440, ['Penitipan', 'Grooming']],
  ['Vaksin Tahunan', 'Vaksinasi rutin tahunan oleh dokter hewan beserta catatan kartu vaksin.', 180000, 30, ['Kesehatan']],
  ['Konsultasi Dokter', 'Pemeriksaan umum dan konsultasi kesehatan dengan dokter hewan.', 90000, 30, ['Kesehatan']],
  ['Obat Cacing', 'Pemberian obat cacing sesuai berat badan untuk menjaga pencernaan tetap sehat.', 50000, 15, ['Kesehatan']],
];

async function main() {
  for (const [nama, deskripsi, harga, durasi, kategori] of data) {
    const slug = nama.toLowerCase().replaceAll(' ', '-');
    await prisma.layanan.upsert({
      where: { slug },
      update: { nama, deskripsi, harga, durasi },
      create: {
        nama,
        slug,
        deskripsi,
        harga,
        durasi,
        kategori: {
          connectOrCreate: kategori.map((k) => ({
            where: { nama: k },
            create: { nama: k },
          })),
        },
      },
    });
  }

  const jumlahLayanan = await prisma.layanan.count();
  const jumlahKategori = await prisma.kategori.count();
  console.log(`Seed selesai: ${jumlahLayanan} layanan, ${jumlahKategori} kategori.`);
}

main().finally(() => prisma.$disconnect());