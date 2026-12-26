import { notFound } from "next/navigation";
import LayananForm from "@/components/LayananForm";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { ubahLayanan } from "../../actions";
import { tampilkanDurasi } from "@/lib/durasi"; // "../.." artinya naik 2 folder ke app/dashboard/layanan/actions.js

// [BAGIAN 1: METADATA]
export const metadata = {
  title: "Ubah layanan | Dashboard Anabulia",
  description: "Ubah data layanan beserta kategorinya.",
};

export default async function UbahLayananPage({ params }) {
  // [BAGIAN 2: PROTEKSI HALAMAN] Wajib login sebagai admin
  await requireAdmin();

  // [BAGIAN 3: BACA & VALIDASI ID DARI URL]
  // Di Next.js versi terbaru, "params" adalah Promise sehingga wajib pakai await.
  const { id } = await params;
  const layananId = Number(id);

  // Cegah error database: kalau URL diisi bukan angka bulat positif (mis. /abc/ubah atau /-1/ubah),
  // langsung lempar ke halaman 404 (app/not-found.js).
  if (
    !Number.isSafeInteger(layananId) ||
    layananId < 1 ||
    layananId > 2147483647
  ) {
    notFound();
  }

  // [BAGIAN 4: AMBIL DATA SECARA PARALEL (Promise.all)]
  // Query data layanan yang mau diedit & query semua opsi kategori dijalankan barengan
  // supaya loading halaman lebih cepat daripada menunggu satu per satu.
  const [layanan, daftarKategori] = await Promise.all([
    prisma.layanan.findUnique({
      where: { id: layananId },
      include: { kategori: { select: { id: true } } }, // Ambil ID kategori yang sudah terpasang
    }),
    prisma.kategori.findMany({
      orderBy: { nama: "asc" },
      select: { id: true, nama: true },
    }),
  ]);

  // Kalau ID angka valid tapi datanya tidak ada di database (mis. /9999/ubah), tampilkan 404
  if (!layanan) notFound();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-4xl font-extrabold">Ubah layanan</h1>

      {/* [BAGIAN 5: PANGGIL KOMPONEN FORM REUSABLE UNTUK MODE UBAH]
          - .bind(null, layanan.id): menitipkan ID layanan sebagai parameter pertama
            untuk fungsi ubahLayanan(id, _stateLama, formData) di actions.js
          - harga & durasi diubah ke String(...) supaya cocok dengan isi kolom input teks
          - kategoriIds: .map((k) => k.id) mengubah [{ id: 1 }, { id: 2 }] jadi [1, 2]
            agar checkbox kategori yang sudah terhubung otomatis tercentang */}
      <LayananForm
        action={ubahLayanan.bind(null, layanan.id)}
        daftarKategori={daftarKategori}
        nilaiAwal={{
          nama: layanan.nama,
          deskripsi: layanan.deskripsi,
          harga: String(layanan.harga),
          durasi: tampilkanDurasi(layanan.durasi, layanan.durasiTeks),
          kategoriIds: layanan.kategori.map((k) => k.id),
        }}
        tombol="Simpan perubahan"
        tampilkanBatal
      />
    </div>
  );
}
