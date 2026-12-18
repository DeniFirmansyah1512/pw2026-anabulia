import Link from "next/link";
import LayananForm from "@/components/LayananForm";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { tambahLayanan } from "../actions"; // ".." artinya naik 1 folder ke app/dashboard/layanan/actions.js

// [BAGIAN 1: METADATA] Mengatur judul tab browser dan deskripsi halaman
export const metadata = {
  title: "Tambah layanan | Dashboard Anabulia",
  description: "Tambah layanan baru beserta kategorinya.",
};

// [BAGIAN 2: SERVER COMPONENT] Berjalan di server agar bisa ambil daftar kategori langsung dari DB
export default async function TambahLayananPage() {
  // [BAGIAN 3: PROTEKSI HALAMAN] Hanya admin yang boleh buka halaman ini
  await requireAdmin();

  // [BAGIAN 4: AMBIL OPSI KATEGORI] Hanya tarik id & nama (hemat data), urut abjad A-Z
  const daftarKategori = await prisma.kategori.findMany({
    orderBy: { nama: "asc" },
    select: { id: true, nama: true },
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-extrabold">Tambah layanan</h1>

      {/* [BAGIAN 5: JAGA-JAGA JIKA KATEGORI KOSONG]
          Karena layanan wajib punya minimal 1 kategori, kalau tabel Kategori kosong,
          tampilkan pesan pengingat dan link ke halaman Kategori alih-alih menampilkan form buntu. */}
      {daftarKategori.length === 0 ? (
        <p className="rounded-xl bg-langit/40 px-4 py-6">
          Belum ada kategori. Buat kategori dulu di halaman{" "}
          <Link href="/dashboard/kategori" className="underline">
            Kategori
          </Link>
          .
        </p>
      ) : (
        /* [BAGIAN 6: PANGGIL KOMPONEN FORM REUSABLE]
           - action: diarahkan ke server action tambahLayanan
           - nilaiAwal: dikosongkan semua (kategoriIds array kosong = belum ada checkbox tercentang)
           - tampilkanBatal: memunculkan link "Batal" untuk kembali ke tabel layanan */
        <LayananForm
          action={tambahLayanan}
          daftarKategori={daftarKategori}
          nilaiAwal={{
            nama: "",
            deskripsi: "",
            harga: "",
            durasi: "",
            kategoriIds: [],
          }}
          tombol="Tambah layanan"
          tampilkanBatal
        />
      )}
    </div>
  );
}
