'use client';

import { hapusHewan } from '@/app/hewan/actions';

export default function HapusHewanButton({ id, nama, jumlahBooking }) {
  async function konfirmasi(formData) {
    const pesan =
      jumlahBooking > 0
        ? `Hapus ${nama}? ${jumlahBooking} booking milik hewan ini ikut terhapus.`
        : `Hapus ${nama}?`;
    if (!window.confirm(pesan)) return;
    await hapusHewan(formData);
  }

  return (
    <form action={konfirmasi}>
      <input type="hidden" name="id" value={id} />
      <button className="rounded-full border-2 border-red-700 px-4 py-1 text-red-700">
        Hapus
      </button>
    </form>
  );
}