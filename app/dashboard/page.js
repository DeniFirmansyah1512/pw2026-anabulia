import { requireAdmin } from '@/lib/session';

export const metadata = {
  title: 'Dashboard | Anabulia',
  description: 'Ringkasan data layanan dan booking untuk admin Anabulia.',
};

export default async function DashboardPage() {
  // Dicek lagi di halaman: layout tidak dijalankan ulang saat pindah antarhalaman.
  const session = await requireAdmin();

  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-4xl font-extrabold">Ringkasan</h1>
      <p className="text-lg">Halo, {session.user.name}. Selamat datang di dashboard admin.</p>
      <p className="text-tinta/70">Angka ringkasan ditambahkan di issue #16.</p>
    </div>
  );
}