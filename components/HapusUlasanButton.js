'use client';

import { hapusUlasan } from '@/app/layanan/actions';

export default function HapusUlasanButton({ id }) {
  async function konfirmasi(formData) {
    if (!window.confirm('Hapus ulasan ini?')) return;
    await hapusUlasan(formData);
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