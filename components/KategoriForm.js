"use client";

import { useActionState } from "react";
import Link from "next/link";

export default function KategoriForm({
  action,
  nilaiAwal = "",
  tombol = "Simpan",
  tampilkanBatal = false,
}) {
  // Mengelola state hasil server action (error, sukses, dan status loading saat dikirim)
  const [state, formAction, pending] = useActionState(action, {
    nama: nilaiAwal,
  });

  return (
    <form action={formAction} className="flex flex-col gap-3">
      {/* Label teks di atas kotak input */}
      <label htmlFor="nama" className="font-semibold">
        Nama kategori
      </label>

      {/* Kotak input teks: ubah bentuk/warna border di className (misal border-biru, rounded-full) */}
      <input
        id="nama"
        name="nama"
        defaultValue={state.nama ?? ""}
        maxLength={30}
        required
        className="w-full max-w-md rounded-full border-2 border-biru bg-white px-5 py-3"
      />

      {/* Kotak pesan ERROR (merah) jika validasi di server gagal */}
      {state.error && (
        <p
          role="alert"
          className="max-w-md rounded-xl bg-red-100 px-4 py-2 text-red-800"
        >
          {state.error}
        </p>
      )}

      {/* Kotak pesan SUKSES (hijau) jika data berhasil ditambahkan */}
      {state.sukses && (
        <p role="status" className="max-w-md rounded-xl bg-lime/40 px-4 py-2">
          {state.sukses}
        </p>
      )}

      {/* Baris tombol aksi (Tombol Simpan/Tambah & Link Batal) */}
      <div className="flex items-center gap-4">
        {/* Tombol submit utama: ubah warna tombol di bg-biru dan warna teks di text-white */}
        <button
          disabled={pending}
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : tombol}
        </button>

        {/* Link Batal: hanya muncul saat berada di halaman Ubah Kategori */}
        {tampilkanBatal && (
          <Link href="/dashboard/kategori" className="underline">
            Batal
          </Link>
        )}
      </div>
    </form>
  );
}
