import DashboardNav from '@/components/DashboardNav';
import { requireAdmin } from '@/lib/session';

export default async function DashboardLayout({ children }) {
  // Dicek di server: bukan admin tidak akan pernah menerima isi halaman ini.
  await requireAdmin();

  return (
    <div className="flex flex-col md:flex-row">
      <aside className="bg-tinta p-5 text-white md:min-h-[70vh] md:w-60">
        <p className="mb-4 font-judul text-2xl font-extrabold">Dashboard</p>
        <DashboardNav />
      </aside>
      <section className="min-w-0 flex-1 p-6 md:p-10">{children}</section>
    </div>
  );
}