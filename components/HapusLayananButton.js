"use client"; // Wajib karena memakai dialog konfirmasi browser (window.confirm)

import { hapusLayanan } from "@/app/dashboard/Layanan/actions";

// [BAGIAN 1: TOMBOL HAPUS DENGAN PERINGATAN RELASI]
export default function HapusLayananButton({
  id,
  nama,
  jumlahBooking,
  jumlahUlasan,
}) {
  // Fungsi perantara yang jalan dulu saat tombol Hapus diklik (sebelum memanggil server)
  async function konfirmasi(formData) {
    // [BAGIAN 2: SUSUN TEKS PERINGATAN] Cek apakah layanan punya booking dan/atau ulasan
    const terkait = [];
    if (jumlahBooking > 0) terkait.push(`${jumlahBooking} booking`);
    if (jumlahUlasan > 0) terkait.push(`${jumlahUlasan} ulasan`);

    // Jika ada relasi terkait, beri peringatan bahwa data tersebut akan ikut terhapus (Cascade)
    const pesan =
      terkait.length > 0
        ? `Hapus layanan "${nama}"? ${terkait.join(" dan ")} yang terkait ikut terhapus.`
        : `Hapus layanan "${nama}"?`;

    // Jika user klik "Cancel", langsung berhenti (tidak lanjut memanggil hapusLayanan)
    if (!window.confirm(pesan)) return;

    // Jika user klik "OK", teruskan formData (yang berisi id) ke Server Action
    await hapusLayanan(formData);
  }

  return (
    <form action={konfirmasi}>
      {/* [BAGIAN 3: INPUT TERSEMBUNYI] Menitipkan ID layanan ke dalam formData */}
      <input type="hidden" name="id" value={id} />
      <button className="rounded-full border-2 border-red-700 px-4 py-1 text-red-700">
        Hapus
      </button>
    </form>
  );
}
