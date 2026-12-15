JavaScript
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-tinta px-[5%] py-10 text-white">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div className="max-w-xs">
          <p className="font-judul text-3xl font-extrabold">anabulia</p>
          <p className="mt-2 text-white/80">
            Grooming, penitipan, dan cek kesehatan untuk kucing dan anjing.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-semibold">Jelajahi</p>
          <Link href="/layanan" className="text-white/80 hover:underline">
            Layanan
          </Link>
          <Link href="/ras" className="text-white/80 hover:underline">
            Ras anjing
          </Link>
          <Link href="/tentang" className="text-white/80 hover:underline">
            Tentang
          </Link>
        </div>
      </div>

      <p className="mt-8 border-t border-white/20 pt-4 text-sm text-white/70">
        Tugas Besar Praktikum Web 2026/2027, Kelompok 2: Deni, Rifki, Halim, Fadli
      </p>
    </footer>
  );
}