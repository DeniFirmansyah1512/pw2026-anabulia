"use client";

import { hapusKategori } from "@/app/dashboard/kategori/actions";

export default function HapusKategoriButton({ id, nama, jumlahLayanan }) {
  // Fungsi yang menampilkan popup konfirmasi browser sebelum memanggil server action hapus
  async function konfirmasi(formData) {
    const pesan =
      jumlahLayanan > 0
        ? `Hapus kategori "${nama}"? Kategori ini dipakai ${jumlahLayanan} layanan, kaitannya akan dilepas.`
        : `Hapus kategori "${nama}"?`;
    if (!window.confirm(pesan)) return;
    await hapusKategori(formData);
  }

  return (
    <form action={konfirmasi}>
      {/* Data ID tersembunyi yang dikirim ke server */}
      <input type="hidden" name="id" value={id} />

      {/* Tombol Hapus: ubah warna garis tepi di border-red-700 dan warna tulisan di text-red-700 */}
      <button className="rounded-full border-2 border-red-700 px-4 py-1 text-red-700">
        Hapus
      </button>
    </form>
  );
}
