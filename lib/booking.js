// Status sebuah booking. MENUNGGU saat baru dibuat, lalu admin mengubahnya (issue #21).
export const STATUS = {
  MENUNGGU: 'MENUNGGU',
  DISETUJUI: 'DISETUJUI',
  DITOLAK: 'DITOLAK',
};

// Tulisan yang ditampilkan ke pengguna.
export const LABEL_STATUS = {
  MENUNGGU: 'Menunggu',
  DISETUJUI: 'Disetujui',
  DITOLAK: 'Ditolak',
};

// Warna penanda status (kelas Tailwind dari globals.css). Status selalu ditulis juga sebagai teks.
const WARNA_STATUS = {
  MENUNGGU: 'bg-langit',
  DISETUJUI: 'bg-lime',
  DITOLAK: 'bg-pink',
};

export function warnaStatus(status) {
  return WARNA_STATUS[status] ?? 'bg-tinta/10';
}