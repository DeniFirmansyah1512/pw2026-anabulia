'use client';

import Link from 'next/link';

export default function Error({ reset }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Terjadi kesalahan</h1>
      <p>Halaman gagal dimuat. Coba lagi, atau kembali ke beranda.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={reset} className="rounded-full bg-biru px-6 py-3 font-semibold text-white">
          Coba lagi
        </button>
        <Link href="/" className="rounded-full border-2 border-tinta px-6 py-3 font-semibold">
          Ke beranda
        </Link>
      </div>
    </div>
  );
}