import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 py-24 text-center">
      <p className="font-judul text-8xl font-extrabold text-biru">404</p>
      <h1 className="text-3xl font-extrabold">Halaman tidak ditemukan</h1>
      <p className="text-lg">
        Sepertinya anabul kita salah jalan. Alamat yang kamu buka tidak ada atau
        sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="rounded-full bg-biru px-6 py-3 font-semibold text-white"
      >
        Kembali ke beranda
      </Link>
    </div>
  );
}
