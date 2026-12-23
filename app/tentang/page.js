import { JAM_BUKA, JAM_TUTUP } from '@/lib/waktu';

export const metadata = {
  title: 'Tentang | Anabulia',
  description:
    'Kenali Anabulia, layanan perawatan hewan peliharaan, beserta jam operasional dan tim pembuatnya.',
};

const TIM = [
  { nama: 'Deni', peran: 'Ketua. Login dan role, beranda, deploy.' },
  { nama: 'Rifki', peran: 'Dashboard, layanan, dan kategori.' },
  { nama: 'Halim', peran: 'Katalog, REST API, dan ulasan.' },
  { nama: 'Fadli', peran: 'Data hewan dan booking.' },
];

const TEKNOLOGI = ['Next.js', 'Tailwind CSS', 'PostgreSQL (Supabase)', 'Prisma', 'Better Auth', 'Vercel'];

const jam = (n) => `${String(n).padStart(2, '0')}.00`;

export default function TentangPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-12 px-[5%] py-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-5xl font-extrabold">Tentang Anabulia</h1>
        <p className="text-xl leading-relaxed">
          Anabulia (anak bulu) adalah layanan perawatan hewan peliharaan untuk kucing dan anjing:
          grooming, penitipan, dan cek kesehatan. Kamu bisa melihat layanan, mendaftarkan hewan,
          lalu membuat booking tanpa perlu telepon.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-3xl font-extrabold">Jam operasional</h2>
        <p className="rounded-2xl bg-lime/40 p-5 text-lg">
          Setiap hari pukul <strong>{jam(JAM_BUKA)}</strong> sampai{' '}
          <strong>{jam(JAM_TUTUP)} WIB</strong>. Booking dibuat minimal 1 jam sebelum jadwal.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-3xl font-extrabold">Tim pembuat</h2>
        <p>Dibuat sebagai Tugas Besar Praktikum Web 2026/2027 oleh Kelompok 2.</p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {TIM.map((t) => (
            <li key={t.nama} className="rounded-3xl border-2 border-tinta bg-white p-5">
              <p className="font-judul text-2xl font-extrabold">{t.nama}</p>
              <p className="text-tinta/80">{t.peran}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-3xl font-extrabold">Dibangun dengan</h2>
        <ul className="flex flex-wrap gap-2">
          {TEKNOLOGI.map((t) => (
            <li key={t} className="rounded-full bg-langit px-4 py-2 font-semibold">
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}