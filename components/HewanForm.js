'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { JENIS_HEWAN } from '@/lib/hewan';

const KOLOM =
  'w-full max-w-md rounded-full border-2 border-biru bg-white px-5 py-3';

export default function HewanForm({
  action,
  nilaiAwal = { nama: '', jenis: '', ras: '' },
  tombol = 'Simpan',
  tampilkanBatal = false,
}) {
  const [state, formAction, pending] = useActionState(action, { nilai: nilaiAwal });
  const nilai = state.nilai ?? nilaiAwal;

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label htmlFor="nama" className="font-semibold">
        Nama hewan
      </label>
      <input
        id="nama"
        name="nama"
        defaultValue={nilai.nama}
        maxLength={30}
        required
        className={KOLOM}
      />

      <label htmlFor="jenis" className="font-semibold">
        Jenis
      </label>
      <select id="jenis" name="jenis" defaultValue={nilai.jenis} required className={KOLOM}>
        <option value="" disabled>
          Pilih jenis
        </option>
        {JENIS_HEWAN.map((j) => (
          <option key={j} value={j}>
            {j}
          </option>
        ))}
      </select>

      <label htmlFor="ras" className="font-semibold">
        Ras (boleh dikosongkan)
      </label>
      <input id="ras" name="ras" defaultValue={nilai.ras ?? ''} maxLength={30} className={KOLOM} />

      {state.error && (
        <p role="alert" className="max-w-md rounded-xl bg-red-100 px-4 py-2 text-red-800">
          {state.error}
        </p>
      )}
      {state.sukses && (
        <p role="status" className="max-w-md rounded-xl bg-lime/40 px-4 py-2">
          {state.sukses}
        </p>
      )}

      <div className="flex items-center gap-4">
        <button
          disabled={pending}
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {pending ? 'Menyimpan...' : tombol}
        </button>
        {tampilkanBatal && (
          <Link href="/hewan" className="underline">
            Batal
          </Link>
        )}
      </div>
    </form>
  );
}