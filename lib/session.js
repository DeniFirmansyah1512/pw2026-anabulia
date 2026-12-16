import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from './auth';

// Mengambil session di server. Hasilnya null kalau belum login.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// Wajib login. Kalau belum, dialihkan ke halaman masuk.
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect('/login');
  return session;
}

// Wajib admin. Belum login ke /login, login tapi bukan admin ke beranda.
export async function requireAdmin() {
  const session = await requireUser();
  if (session.user.role !== 'admin') redirect('/');
  return session;
}