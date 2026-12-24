'use client';

// Komponen khusus Next.js (error.js) yang otomatis menangkap error tak terduga
// di semua halaman di dalam folder /dashboard dan sub-foldernya.
// Prop `reset` disediakan oleh Next.js untuk mencoba memuat ulang halaman tanpa refresh penuh.
export default function Error({ reset }) {
  return (
    // Kotak peringatan dengan latar pink transparan (40%) dan sudut membulat.
    // items-start: membuat tombol di dalamnya selebar teksnya saja, tidak melebar penuh.
    <div className="flex flex-col items-start gap-4 rounded-3xl bg-pink/40 p-6">
      {/* Judul pesan error yang ramah pengguna (tidak menampilkan detail error teknis/stack trace). */}
      <h1 className="text-2xl font-extrabold">Data dashboard gagal dimuat</h1>

      {/* Penjelasan singkat dan saran tindakan untuk admin. */}
      <p>Terjadi masalah saat mengambil data. Coba lagi, dan kalau tetap gagal, cek koneksi database.</p>

      {/* Saat diklik, fungsi `reset` mencoba merender ulang segmen halaman yang gagal. */}
      <button onClick={reset} className="rounded-full bg-biru px-6 py-3 font-semibold text-white">
        Coba lagi
      </button>
    </div>
  );
}