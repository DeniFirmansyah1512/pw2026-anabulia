'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';
import GoogleLoginButton from '@/components/GoogleLoginButton';

const PESAN = {
  INVALID_EMAIL_OR_PASSWORD: 'Email atau password salah.',
  INVALID_EMAIL: 'Format email tidak valid.',
  VALIDATION_ERROR: 'Data yang diisi tidak valid.',
  USER_ALREADY_EXISTS: 'Email sudah terdaftar.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Email sudah terdaftar.',
  PASSWORD_TOO_SHORT: 'Password minimal 8 karakter.',
  PASSWORD_TOO_LONG: 'Password terlalu panjang.',
};

export default function AuthForm({ mode }) {
  const daftar = mode === 'register';
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function kirim(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const data = Object.fromEntries(new FormData(e.currentTarget));
    const hasil = daftar
      ? await authClient.signUp.email({
          name: data.name,
          email: data.email,
          password: data.password,
        })
      : await authClient.signIn.email({
          email: data.email,
          password: data.password,
        });

    if (hasil.error) {
      setLoading(false);
      setError(PESAN[hasil.error.code] ?? 'Gagal memproses permintaan. Coba lagi.');
      return;
    }

    // Admin langsung ke dashboard, user biasa ke beranda
    const { data: sesi } = await authClient.getSession();
    router.push(sesi?.user.role === 'admin' ? '/dashboard' : '/');
    router.refresh();
  }

  const input =
    'w-full rounded-full border-2 border-[#2E3BD1] bg-white px-5 py-3 text-[#17184A] placeholder:text-[#6B6C8F]';

  return (
    <form onSubmit={kirim} className="mx-auto flex max-w-sm flex-col gap-4 px-5 py-16">
      <h1 className="text-4xl font-extrabold text-[#17184A]">
        {daftar ? 'Buat akun' : 'Masuk'}
      </h1>

      {daftar && (
        <input name="name" placeholder="Nama" aria-label="Nama" required className={input} />
      )}
      <input
        name="email"
        type="email"
        placeholder="Email"
        aria-label="Email"
        required
        className={input}
      />
      <input
        name="password"
        type="password"
        placeholder="Password (minimal 8 karakter)"
        aria-label="Password"
        minLength={8}
        required
        className={input}
      />

      {error && (
        <p role="alert" className="rounded-xl bg-red-100 px-4 py-2 text-red-800">
          {error}
        </p>
      )}

      <button
        disabled={loading}
        className="rounded-full bg-[#2E3BD1] py-3 font-semibold text-white disabled:opacity-50"
      >
        {loading ? 'Memproses...' : daftar ? 'Daftar' : 'Masuk'}
      </button>

      <GoogleLoginButton />

      <Link href={daftar ? '/login' : '/register'} className="text-center underline">
        {daftar ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
      </Link>
    </form>
  );
}