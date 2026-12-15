'use client';

import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export default function LogoutButton() {
  const router = useRouter();

  async function keluar() {
    await authClient.signOut();
    router.push('/login');
    router.refresh();
  }

  return (
    <button
      onClick={keluar}
      className="rounded-full border-2 border-[#17184A] px-6 py-3 font-semibold text-[#17184A]"
    >
      Keluar
    </button>
  );
}