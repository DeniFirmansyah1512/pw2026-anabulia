import Link from "next/link";
import { nomorHalaman } from "@/lib/paginasi";

// (1) Membentuk alamat halaman tujuan. Kata pencarian ikut dibawa supaya tidak hilang saat pindah halaman.
function alamat(path, query, halaman) {
  const params = new URLSearchParams();
  for (const [kunci, nilai] of Object.entries(query)) {
    if (nilai) params.set(kunci, nilai);
  }
  if (halaman > 1) params.set("halaman", String(halaman));
  const teks = params.toString();
  return teks ? `${path}?${teks}` : path;
}

// (2) Komponen ini tetap Server Component (tanpa 'use client'); pindah halaman pakai <Link>.
export default function Paginasi({ halaman, totalHalaman, path, query = {} }) {
  if (totalHalaman <= 1) return null;

  const tombol = "rounded-full border-2 border-biru px-4 py-2";
  const mati = `${tombol} opacity-40`;

  return (
    <nav aria-label="Halaman" className="flex flex-wrap items-center gap-2">
      {/* (3) Tombol Sebelumnya */}
      {halaman > 1 ? (
        <Link href={alamat(path, query, halaman - 1)} className={tombol}>
          Sebelumnya
        </Link>
      ) : (
        <span className={mati} aria-disabled="true">
          Sebelumnya
        </span>
      )}

      {/* (4) Deretan nomor halaman (halaman aktif diberi warna biru) */}
      {nomorHalaman(halaman, totalHalaman).map((n) =>
        n === halaman ? (
          <span
            key={n}
            aria-current="page"
            className="rounded-full bg-biru px-4 py-2 font-semibold text-white"
          >
            {n}
          </span>
        ) : (
          <Link key={n} href={alamat(path, query, n)} className={tombol}>
            {n}
          </Link>
        ),
      )}

      {/* (5) Tombol Berikutnya */}
      {halaman < totalHalaman ? (
        <Link href={alamat(path, query, halaman + 1)} className={tombol}>
          Berikutnya
        </Link>
      ) : (
        <span className={mati} aria-disabled="true">
          Berikutnya
        </span>
      )}
    </nav>
  );
}
