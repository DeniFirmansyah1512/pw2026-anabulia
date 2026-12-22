'use client';

import { putuskanBooking } from '@/app/dashboard/booking/actions';

export default function KeputusanBooking({ id, namaHewan }) {
  async function tolak(formData) {
    if (!window.confirm(`Tolak booking untuk ${namaHewan}?`)) return;
    await putuskanBooking(formData);
  }

  return (
    <div className="flex items-center gap-2">
      <form action={putuskanBooking}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value="DISETUJUI" />
        <button className="rounded-full bg-biru px-4 py-1 font-semibold text-white">Setujui</button>
      </form>
      <form action={tolak}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value="DITOLAK" />
        <button className="rounded-full border-2 border-red-700 px-4 py-1 text-red-700">Tolak</button>
      </form>
    </div>
  );
}