// Semua jadwal booking memakai zona waktu WIB (Asia/Jakarta, UTC+7).
// Server di Vercel berjalan dengan zona UTC, jadi zona harus ditulis jelas
// supaya jam 10.00 yang dipilih pengguna tidak tersimpan sebagai 10.00 UTC.
const ZONA = 'Asia/Jakarta';
const OFFSET = '+07:00';

export const JAM_BUKA = 8; // booking boleh mulai pukul 08.00
export const JAM_TUTUP = 20; // dan paling lambat sebelum pukul 20.00
export const MAKS_HARI = 90; // paling jauh 90 hari dari sekarang
export const MIN_JAM_SEBELUM = 1; // booking minimal 1 jam sebelum jadwal

// Date -> "2026-12-25T10:00" menurut jam WIB (format kolom datetime-local).
export function untukInput(tanggal) {
  const bagian = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: ZONA,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(tanggal)
      .filter((p) => p.type !== 'literal')
      .map((p) => [p.type, p.value]),
  );
  return `${bagian.year}-${bagian.month}-${bagian.day}T${bagian.hour}:${bagian.minute}`;
}

// "2026-12-25T10:00" (jam WIB) -> Date. Hasilnya null kalau formatnya salah
// atau tanggalnya tidak ada di kalender (misalnya 31 Februari).
export function bacaJadwal(teks) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(teks)) return null;
  const tanggal = new Date(`${teks}:00${OFFSET}`);
  if (Number.isNaN(tanggal.getTime())) return null;
  if (untukInput(tanggal) !== teks) return null;
  return tanggal;
}

// Jam (0 sampai 23) menurut WIB.
export function jamWib(tanggal) {
  return Number(untukInput(tanggal).slice(11, 13));
}

// "Jumat, 25 Desember 2026 pukul 10.00 WIB"
export function formatJadwal(tanggal) {
  return `${new Intl.DateTimeFormat('id-ID', {
    timeZone: ZONA,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(tanggal)} WIB`;
}

// Jadwal paling awal yang boleh dipilih (sekarang + 1 jam), dalam format kolom datetime-local.
export function jadwalPalingAwal() {
  return untukInput(new Date(Date.now() + MIN_JAM_SEBELUM * 60 * 60 * 1000));
}


// "21 Des 2026, 10.00 WIB" (untuk tabel yang sempit)
export function formatJadwalSingkat(tanggal) {
  return `${new Intl.DateTimeFormat('id-ID', {
    timeZone: ZONA,
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(tanggal)} WIB`;
}