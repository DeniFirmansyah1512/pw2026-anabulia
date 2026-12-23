'use client';

export default function Error({ reset }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Data ras anjing gagal dimuat</h1>
      <p>Layanan data ras anjing sedang tidak dapat dihubungi. Coba lagi beberapa saat lagi.</p>
      <button
        onClick={reset}
        className="rounded-full bg-biru px-6 py-3 font-semibold text-white"
      >
        Coba lagi
      </button>
    </div>
  );
}