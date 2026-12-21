'use client';

import { useActionState } from 'react';
import { buatBooking } from '@/app/booking/actions';
import { formatRupiah } from '@/lib/format';

const KOLOM = 'w-full max-w-xl rounded-2xl border-2 border-biru bg-white px-5 py-3';

export default function BookingForm({ daftarHewan, daftarLayanan, nilaiAwal, minJadwal }) {
  const [state, formAction, pending] = useActionState(buatBooking, { nilai: nilaiAwal });
  const nilai = state.nilai ?? nilaiAwal;

  return (
    // key: setelah dikirim, form dimuat ulang dari isian terakhir supaya tidak hilang saat ada error
    <form key={JSON.stringify(nilai)} action={formAction} className="flex flex-col gap-3">
      <label htmlFor="hewanId" className="font-semibold">
        Hewan
      </label>
      <select id="hewanId" name="hewanId" defaultValue={nilai.hewanId} required className={KOLOM}>
        <option value="" disabled>
          Pilih hewan
        </option>
        {daftarHewan.map((h) => (
          <option key={h.id} value={h.id}>
            {h.nama} ({h.jenis})
          </option>
        ))}
      </select>

      <label htmlFor="layananId" className="font-semibold">
        Layanan
      </label>
      <select
        id="layananId"
        name="layananId"
        defaultValue={nilai.layananId}
        required
        className={KOLOM}
      >
        <option value="" disabled>
          Pilih layanan
        </option>
        {daftarLayanan.map((l) => (
          <option key={l.id} value={l.id}>
            {l.nama} - {formatRupiah(l.harga)}
          </option>
        ))}
      </select>

      <label htmlFor="jadwal" className="font-semibold">
        Jadwal (WIB)
      </label>
      <input
        id="jadwal"
        name="jadwal"
        type="datetime-local"
        defaultValue={nilai.jadwal}
        min={minJadwal}
        required
        className={KOLOM}
      />
      <p className="text-sm text-tinta/70">
        Jam operasional 08.00 sampai 20.00 WIB. Booking minimal 1 jam sebelum jadwal.
      </p>

      <label htmlFor="catatan" className="font-semibold">
        Catatan (boleh dikosongkan)
      </label>
      <textarea
        id="catatan"
        name="catatan"
        defaultValue={nilai.catatan}
        rows={3}
        maxLength={200}
        className={KOLOM}
      />

      {state.error && (
        <p role="alert" className="max-w-xl rounded-xl bg-red-100 px-4 py-2 text-red-800">
          {state.error}
        </p>
      )}
      {state.sukses && (
        <p role="status" className="max-w-xl rounded-xl bg-lime/40 px-4 py-2">
          {state.sukses}
        </p>
      )}

      <div>
        <button
          disabled={pending}
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {pending ? 'Mengirim...' : 'Kirim booking'}
        </button>
      </div>
    </form>
  );
}