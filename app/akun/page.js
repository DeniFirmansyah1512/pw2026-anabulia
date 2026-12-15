import { redirect } from 'next/navigation';
import LogoutButton from '@/components/LogoutButton';
import { getSession } from '@/lib/session';

export const metadata = {
  title: 'Akun saya | Anabulia',
  description: 'Informasi akun yang sedang login.',
};

export default async function AkunPage() {
  const session = await getSession();
  if (!session) redirect('/login');

  const { name, email, role } = session.user;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 px-5 py-16">
      <h1 className="text-4xl font-extrabold text-[#17184A]">Akun saya</h1>
      <dl className="rounded-2xl border-2 border-[#17184A] bg-white p-6">
        <dt className="text-sm text-[#6B6C8F]">Nama</dt>
        <dd className="mb-3 text-lg font-semibold">{name}</dd>
        <dt className="text-sm text-[#6B6C8F]">Email</dt>
        <dd className="mb-3 text-lg font-semibold">{email}</dd>
        <dt className="text-sm text-[#6B6C8F]">Role</dt>
        <dd className="text-lg font-semibold">{role}</dd>
      </dl>
      <LogoutButton />
    </div>
  );
}