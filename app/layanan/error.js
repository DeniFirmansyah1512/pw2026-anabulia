'use client';

export default function Error({ reset }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Layanan gagal dimuat</h1>
      <p>Terjadi masalah saat mengambil data. Periksa koneksi lalu coba lagi.</p>
      <button
        onClick={reset}
        className="rounded-full bg-biru px-6 py-3 font-semibold text-white"
      >
        Coba lagi
      </button>
    </div>
  );
}