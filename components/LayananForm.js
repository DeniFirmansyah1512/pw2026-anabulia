"use client"; // Wajib karena komponen ini memakai hook interaktif React

import { useActionState, useState } from "react";
import Link from "next/link";

// [BAGIAN 1: GAYA INPUT]
const KOLOM =
  "w-full max-w-xl rounded-2xl border-2 border-biru bg-white px-5 py-3";

// [VALIDASI GAMBAR]
// Hanya menerima JPG, JPEG, PNG, dan WebP maksimal 2 MB.
function validasiGambar(file) {
  // Gambar bersifat opsional
  if (!file) return "";

  const tipeDiizinkan = ["image/jpeg", "image/png", "image/webp"];

  // Validasi format gambar
  if (!tipeDiizinkan.includes(file.type)) {
    return "Format gambar tidak sesuai. Gunakan JPG, JPEG, PNG, atau WebP.";
  }

  // Validasi ukuran gambar maksimal 2 MB
  if (file.size > 2 * 1024 * 1024) {
    return "Ukuran gambar melebihi 2 MB. Silakan pilih gambar yang lebih kecil.";
  }

  return "";
}

// [BAGIAN 2: KOMPONEN REUSABLE]
// Dipakai oleh halaman Tambah dan halaman Ubah
export default function LayananForm({
  action,
  daftarKategori,
  nilaiAwal,
  tombol = "Simpan",
  tampilkanBatal = false,
}) {
  // [BAGIAN 3: KONEKSI KE SERVER ACTION]
  const [state, formAction, pending] = useActionState(action, {
    nilai: nilaiAwal,
  });

  const nilai = state.nilai ?? nilaiAwal;

  // State untuk pesan error khusus gambar
  const [errorGambar, setErrorGambar] = useState("");

  // Mencegah form dikirim jika gambar tidak valid
  function periksaSebelumSimpan(event) {
    const file = event.currentTarget.elements.namedItem("gambar")?.files?.[0];

    const pesan = validasiGambar(file) || errorGambar;

    if (pesan) {
      event.preventDefault();
      setErrorGambar(pesan);
    }
  }

  return (
    // Mempertahankan isian form ketika terjadi error
    <form
      key={JSON.stringify(nilai)}
      action={formAction}
      onSubmit={periksaSebelumSimpan}
      className="flex flex-col gap-3"
    >
      {/* [BAGIAN 4: INPUT NAMA LAYANAN] */}
      <label htmlFor="nama" className="font-semibold">
        Nama layanan
      </label>

      <input
        id="nama"
        name="nama"
        defaultValue={nilai.nama}
        maxLength={60}
        required
        className={KOLOM}
      />

      {/* [BAGIAN 5: INPUT DESKRIPSI] */}
      <label htmlFor="deskripsi" className="font-semibold">
        Deskripsi
      </label>

      <textarea
        id="deskripsi"
        name="deskripsi"
        defaultValue={nilai.deskripsi}
        rows={4}
        maxLength={500}
        required
        className={KOLOM}
      />

      {/* [BAGIAN 6: INPUT HARGA]
          Menggunakan teks biasa agar validasi server tetap bisa diuji. */}
      <label htmlFor="harga" className="font-semibold">
        Harga (Rp)
      </label>

      <input
        id="harga"
        name="harga"
        defaultValue={nilai.harga}
        inputMode="numeric"
        required
        className={KOLOM}
      />

      {/* [BAGIAN 7: INPUT DURASI FLEKSIBEL] */}
      <label htmlFor="durasi" className="font-semibold">
        Durasi layanan
      </label>

      <input
        id="durasi"
        name="durasi"
        type="text"
        defaultValue={nilai.durasi ?? ""}
        placeholder="Contoh: 20 menit, 2 jam, 30 hari"
        maxLength={80}
        required
        className={KOLOM}
      />

      <p className="text-sm text-gray-500">
        Masukkan angka beserta satuannya. Contoh: 20 menit, 2 jam, 7 hari, atau
        2 jam 30 menit.
      </p>

      {/* [BAGIAN 7A: UPLOAD GAMBAR LAYANAN] */}
      <label htmlFor="gambar" className="font-semibold">
        Gambar layanan (opsional)
      </label>

      <input
        id="gambar"
        name="gambar"
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        aria-invalid={Boolean(errorGambar)}
        aria-describedby="petunjuk-gambar"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          const pesan = validasiGambar(file);

          setErrorGambar(pesan);

          // Kosongkan file jika format atau ukuran tidak sesuai
          if (pesan) {
            event.currentTarget.value = "";
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
        }}
        onDrop={(event) => {
          event.preventDefault();
          event.stopPropagation();

          const file = event.dataTransfer.files?.[0];

          if (!file) return;

          const pesan = validasiGambar(file);

          setErrorGambar(pesan);

          // Tolak file hasil drag jika tidak valid
          if (pesan) {
            event.currentTarget.value = "";
            return;
          }

          // Masukkan gambar yang valid ke input file
          const transfer = new DataTransfer();
          transfer.items.add(file);
          event.currentTarget.files = transfer.files;
        }}
        className={KOLOM}
      />

      <p id="petunjuk-gambar" className="text-sm text-gray-500">
        Format JPG, JPEG, PNG, atau WebP. Maksimal 2 MB. Kosongkan jika tidak
        ingin mengganti gambar.
      </p>

      {/* PESAN ERROR KHUSUS VALIDASI GAMBAR */}
      {errorGambar && (
        <div className="max-w-xl rounded-xl bg-red-100 px-4 py-2 text-red-800">
          <p role="alert">{errorGambar}</p>

          <button
            type="button"
            className="mt-2 underline"
            onClick={(event) => {
              event.currentTarget.form.elements.namedItem("gambar").value = "";
              setErrorGambar("");
            }}
          >
            Batalkan pilihan gambar
          </button>
        </div>
      )}

      {/* [BAGIAN 8: CHECKBOX KATEGORI (RELASI MANY-TO-MANY)]
          Semua checkbox memakai name="kategori".
          Dibaca di server menggunakan formData.getAll("kategori"). */}
      <fieldset className="flex flex-col gap-2">
        <legend className="font-semibold">Kategori (pilih minimal satu)</legend>

        <div className="flex flex-wrap gap-3">
          {daftarKategori.map((k) => (
            <label
              key={k.id}
              className="flex items-center gap-2 rounded-full border-2 border-biru bg-white px-4 py-2"
            >
              <input
                type="checkbox"
                name="kategori"
                value={k.id}
                defaultChecked={nilai.kategoriIds.includes(k.id)}
              />

              {k.nama}
            </label>
          ))}
        </div>
      </fieldset>

      {/* [BAGIAN 9: KOTAK PESAN ERROR SERVER] */}
      {state.error && (
        <p
          role="alert"
          className="max-w-xl rounded-xl bg-red-100 px-4 py-2 text-red-800"
        >
          {state.error}
        </p>
      )}

      {/* [BAGIAN 10: TOMBOL SUBMIT & BATAL] */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pending || Boolean(errorGambar)}
          className="rounded-full bg-biru px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : tombol}
        </button>

        {tampilkanBatal && (
          <Link href="/dashboard/layanan" className="underline">
            Batal
          </Link>
        )}
      </div>
    </form>
  );
}
