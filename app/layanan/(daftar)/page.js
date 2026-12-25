import DaftarLayanan from "@/components/DaftarLayanan";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Layanan | Anabulia",
  description:
    "Daftar layanan grooming, penitipan, dan kesehatan untuk kucing dan anjing.",
};

// Data layanan selalu diambil baru dari database, bukan disimpan saat build.
export const dynamic = "force-dynamic";

// Parameter alamat bisa berupa teks, daftar (?cari=a&cari=b), atau kosong.
const ambil = (nilai) => (Array.isArray(nilai) ? nilai[0] : nilai) ?? "";

export default async function LayananPage({ searchParams }) {
  const sp = await searchParams;

  const data = await prisma.layanan.findMany({
    orderBy: { id: "asc" },
    include: { kategori: { orderBy: { nama: "asc" } } },
  });

  // Hanya data yang dibutuhkan tampilan yang dikirim ke komponen browser.
  const daftar = data.map((l) => ({
    id: l.id,
    nama: l.nama,
    slug: l.slug,
    harga: l.harga,
    durasi: l.durasi,
    gambar: l.gambar,
    kategori: l.kategori.map((k) => k.nama),
  }));
  const daftarKategori = [...new Set(daftar.flatMap((l) => l.kategori))].sort(
    (a, b) => a.localeCompare(b, "id"),
  );

  // Kata dan kategori dari alamat dipakai sebagai nilai awal (tautan yang dibagikan tetap bekerja).
  const awalCari = String(ambil(sp.cari)).slice(0, 50);
  const kategoriDariAlamat = String(ambil(sp.kategori));
  const awalKategori = daftarKategori.includes(kategoriDariAlamat)
    ? kategoriDariAlamat
    : "";

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-[5%] py-12">
      <h1 className="text-5xl font-extrabold">Layanan</h1>

      {daftar.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6 text-center">
          Belum ada layanan yang tersedia. Silakan kembali lagi nanti.
        </p>
      ) : (
        <DaftarLayanan
          daftar={daftar}
          daftarKategori={daftarKategori}
          awalCari={awalCari}
          awalKategori={awalKategori}
        />
      )}
    </div>
  );
}
