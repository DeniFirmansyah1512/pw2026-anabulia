// Fungsi bantu pagination yang bisa dipakai tabel mana pun.

// (1) Membaca nomor halaman dari alamat URL. Nilai aneh (abc, -3, 0, 2.5) menjadi 1.
export function bacaHalaman(nilai) {
  const n = Number(nilai);
  return Number.isSafeInteger(n) && n > 0 ? n : 1;
}

// (2) Nomor halaman yang ditampilkan di sekitar halaman sekarang, misalnya 3 4 [5] 6 7.
export function nomorHalaman(sekarang, total, jarak = 2) {
  const dari = Math.max(1, sekarang - jarak);
  const sampai = Math.min(total, sekarang + jarak);
  return Array.from({ length: sampai - dari + 1 }, (_, i) => dari + i);
}
