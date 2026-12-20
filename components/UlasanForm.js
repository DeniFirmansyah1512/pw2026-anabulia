'use client';

import { useActionState } from 'react';

export default function UlasanForm({ action }) {
  const [state, formAction, pending] = useActionState(action, {
    nilai: { rating: '', komentar: '' },
  });
  const nilai = state.nilai;

  return (
    // key: setelah dikirim, form dimuat ulang dari isian terakhir supaya tidak hilang saat ada error
    <form key={JSON.stringify(nilai)} action={formAction} className="flex flex-col gap-3">
      <fieldset className="flex flex-col gap-2">
        <legend className="font-semibold">Rating</legend>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className="flex min-h-11 cursor-pointer items-center gap-1 rounded-full border-2 border-tinta px-4 has-[:checked]:bg-lime has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-biru"
            >
              <input
                type="radio"
                name="rating"
                value={n}
                defaultChecked={nilai.rating === String(n)}
                className="sr-only"
              />
              {n} ★
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor="komentar" className="font-semibold">
        Komentar
      </label>
      <textarea
        id="komentar"
        name="komentar"
        defaultValue={nilai.komentar}
        rows={3}
        maxLength={300}
        required
        className="w-full max-w-xl rounded-2xl border-2 border-biru bg-white px-5 py-3"
      />

      {state.error && (
        <p role="alert" className="max-w-xl rounded-xl bg-red-100 px-4 py-2 text-red-800">
          {state.error}
        </p>
      )}

      <div>
        <button
          disabled={pending}
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {pending ? 'Mengirim...' : 'Kirim ulasan'}
        </button>
      </div>
    </form>
  );
}