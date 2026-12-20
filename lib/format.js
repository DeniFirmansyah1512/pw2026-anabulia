// Fungsi bantu tampilan yang dipakai di banyak halaman.

const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

// 75000 -> "Rp 75.000"
export function formatRupiah(angka) {
  return rupiah.format(angka);
}

// Durasi disimpan dalam menit di database.
// 30 -> "30 menit", 120 -> "2 jam", 1440 -> "1 hari", 10080 -> "7 hari"
export function formatDurasi(menit) {
  if (menit % 1440 === 0) return `${menit / 1440} hari`;
  if (menit % 60 === 0) return `${menit / 60} jam`;
  return `${menit} menit`;
}


// Warna penanda tiap kategori (kelas Tailwind dari globals.css).
const WARNA_KATEGORI = {
  Grooming: 'bg-pink',
  Penitipan: 'bg-lime',
  Kesehatan: 'bg-langit',
};

export function warnaKategori(nama) {
  return WARNA_KATEGORI[nama] ?? 'bg-tinta/10';
}