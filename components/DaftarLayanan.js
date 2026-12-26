"use client";
import { tampilkanDurasi } from "@/lib/durasi";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { formatDurasi, formatRupiah, warnaKategori } from "@/lib/format";
import { saringLayanan } from "@/lib/saring";

export default function DaftarLayanan({
  daftar,
  daftarKategori,
  awalCari = "",
  awalKategori = "",
}) {
  const [cari, setCari] = useState(awalCari);
  const [kategori, setKategori] = useState(awalKategori);

  // Disaring ulang setiap kali kata atau kategori berubah, tanpa meminta data ke server.
  const hasil = useMemo(
    () => saringLayanan(daftar, cari, kategori),
    [daftar, cari, kategori],
  );

  // Pilihan ikut ditulis ke alamat supaya bisa dibagikan, tanpa memuat ulang halaman.
  useEffect(() => {
    const params = new URLSearchParams();
    if (cari.trim()) params.set("cari", cari.trim());
    if (kategori) params.set("kategori", kategori);
    const teks = params.toString();
    window.history.replaceState(
      null,
      "",
      teks ? `/layanan?${teks}` : "/layanan",
    );
  }, [cari, kategori]);

  function reset() {
    setCari("");
    setKategori("");
  }

  const chip = "min-h-11 rounded-full border-2 border-tinta px-5 font-semibold";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="cari" className="font-semibold">
          Cari layanan
        </label>
        <input
          id="cari"
          type="search"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          maxLength={50}
          placeholder="Ketik nama layanan, misalnya mandi"
          className="w-full max-w-xl rounded-full border-2 border-biru bg-white px-5 py-3"
        />
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter kategori"
      >
        {["", ...daftarKategori].map((k) => (
          <button
            key={k || "semua"}
            type="button"
            onClick={() => setKategori(k)}
            aria-pressed={kategori === k}
            className={`${chip} ${kategori === k ? "bg-tinta text-white" : "bg-transparent"}`}
          >
            {k || "Semua"}
          </button>
        ))}
      </div>

      <p role="status" className="text-tinta/70">
        Menampilkan {hasil.length} dari {daftar.length} layanan.
      </p>

      {hasil.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-xl bg-langit/40 px-4 py-6">
          <p>Tidak ada layanan yang cocok dengan pencarianmu.</p>
          <button type="button" onClick={reset} className="underline">
            Hapus pencarian dan filter
          </button>
        </div>
      ) : (
        <ul>
          {hasil.map((l) => (
            <li key={l.id} className="border-b-2 border-tinta/10">
              <Link
                href={`/layanan/${l.slug}`}
                className="flex flex-wrap items-center gap-5 py-5 hover:bg-tinta/5"
              >
                {l.gambar ? (
                  <img
                    src={l.gambar}
                    alt={l.nama}
                    className="h-16 w-16 shrink-0 rounded-2xl object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`h-16 w-16 shrink-0 rounded-t-full rounded-b-2xl ${warnaKategori(
                      l.kategori[0],
                    )}`}
                  />
                )}
                <span className="min-w-[200px] flex-1">
                  <span className="block font-judul text-2xl font-extrabold">
                    {l.nama}
                  </span>
                  <span className="block text-tinta/70">
                    {l.kategori.join(", ")} ·{" "}
                    {tampilkanDurasi(l.durasi, l.durasiTeks)}
                  </span>
                </span>
                <span className="font-judul text-xl font-extrabold">
                  {formatRupiah(l.harga)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
