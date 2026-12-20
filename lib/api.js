import { NextResponse } from 'next/server';
import { getSession } from './session';

// Semua balasan API berbentuk JSON: { data: ... } kalau berhasil, { error: '...' } kalau gagal.
export const balas = (data, status = 200, headers) =>
  NextResponse.json(data, { status, headers });

export const galat = (status, pesan) => NextResponse.json({ error: pesan }, { status });

// Hanya admin. Hasilnya { session } kalau boleh, atau { respons } berisi 401 / 403.
// API tidak memakai redirect(): yang memanggil API adalah program, bukan orang di browser.
export async function cekAdmin() {
  const session = await getSession();
  if (!session) return { respons: galat(401, 'Harus login terlebih dahulu.') };
  if (session.user.role !== 'admin') {
    return { respons: galat(403, 'Hanya admin yang boleh melakukan ini.') };
  }
  return { session };
}

// Membaca body JSON. Hasilnya null kalau bukan JSON atau bukan objek.
export async function bacaJson(request) {
  try {
    const body = await request.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

// "12" -> 12. Selain angka bulat positif (abc, 1.5, -3, 1e3, 0) hasilnya null.
export function bacaId(teks) {
  if (!/^\d+$/.test(String(teks))) return null;
  const n = Number(teks);
  return Number.isSafeInteger(n) && n >= 1 && n <= 2147483647 ? n : null;
}