import { headers } from 'next/headers';
import { auth } from './auth';

// Mengambil session di server. Hasilnya null kalau belum login.
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}