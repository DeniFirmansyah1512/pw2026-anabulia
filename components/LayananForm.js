"use client"; // Wajib karena komponen ini memakai hook interaktif React (useActionState)

import { useActionState } from "react";
import Link from "next/link";

// [BAGIAN 1: GAYA INPUT] Disimpan jadi 1 variabel biar tidak nulis ulang class Tailwind yang sama
const KOLOM =
  "w-full max-w-xl rounded-2xl border-2 border-biru bg-white px-5 py-3";

// [BAGIAN 2: KOMPONEN REUSABLE] Dipakai barengan oleh halaman Tambah dan halaman Ubah
export default function LayananForm({
  action, // Server action (tambahLayanan atau ubahLayanan.bind)
  daftarKategori, // Semua kategori dari database untuk dijadikan pilihan checkbox
  nilaiAwal, // Isian awal: kosong saat tambah, terisi data lama saat ubah
  tombol = "Simpan", // Teks pada tombol kirim
  tampilkanBatal = false, // Jika true, link "Batal" dimunculkan
}) {
  // [BAGIAN 3: KONEKSI KE SERVER ACTION]
  // state   = balikan dari server ({ nilai, error })
  // formAction = fungsi yang dipanggil saat form disubmit
  // pending = bernilai true selama proses simpan ke server masih jalan
  const [state, formAction, pending] = useActionState(action, {
    nilai: nilaiAwal,
  });
  const nilai = state.nilai ?? nilaiAwal;

  return (
    // key={JSON.stringify(nilai)}: setelah submit gagal/error, React me-render ulang form
    // memakai isian terakhir dari server supaya ketikan user TIDAK hilang / reset jadi kosong
    <form
      key={JSON.stringify(nilai)}
      action={formAction}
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
          Sengaja bertipe teks biasa (BUKAN type="number") supaya validasi server
          seperti "abc", "500", "85000.5", dan "-5000" bisa dites langsung.
          inputMode="numeric" tetap memunculkan keyboard angka saat dibuka di HP. */}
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

      {/* [BAGIAN 7: INPUT DURASI] */}
      <label htmlFor="durasi" className="font-semibold">
        Durasi (menit)
      </label>
      <input
        id="durasi"
        name="durasi"
        defaultValue={nilai.durasi ?? ""}
        inputMode="numeric"
        placeholder="Contoh: 60"
        required
        className={KOLOM}
      />
      <p className="text-sm text-gray-500">
        Masukkan durasi layanan dalam menit. Minimal 5 menit.
      </p>
      {/* BAGIAN INPUT GAMBAR */}
      <label htmlFor="gambar" className="font-semibold">
        Gambar layanan (opsional)
      </label>
      <input
        id="gambar"
        name="gambar"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="w-full max-w-xl rounded-2xl border-2 border-biru bg-white px-5 py-3"
      />
      <p className="text-sm text-gray-500">
        Format JPG, PNG, atau WebP. Maksimal 2 MB. Kosongkan jika tidak ingin
        mengganti gambar.
      </p>
      {/* [BAGIAN 8: CHECKBOX KATEGORI (RELASI MANY-TO-MANY)]
          Semua checkbox memakai name="kategori" sehingga di server dibaca via formData.getAll('kategori').
          defaultChecked otomatis mencentang kategori yang ID-nya sudah ada di nilai.kategoriIds. */}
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
      {/* [BAGIAN 9: KOTAK PESAN ERROR] Hanya muncul kalau server mengirim balik state.error */}
      {state.error && (
        <p
          role="alert"
          className="max-w-xl rounded-xl bg-red-100 px-4 py-2 text-red-800"
        >
          {state.error}
        </p>
      )}
      {/* [BAGIAN 10: TOMBOL SUBMIT & BATAL]
          disabled={pending} mengunci tombol saat loading biar user tidak klik kirim 2 kali */}
      <div className="flex items-center gap-4">
        <button
          disabled={pending}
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
