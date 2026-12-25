'use client';

import { useState } from 'react';
import { authClient } from '@/lib/auth-client';

export default function GoogleLoginButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function masukGoogle() {
    setLoading(true);
    setError('');

    try {
      const hasil = await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/',
        errorCallbackURL: '/login',
      });

      if (hasil?.error) {
        setError('Gagal masuk dengan Google.');
        setLoading(false);
      }
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-tinta/20" />
        <span className="text-sm text-tinta/60">
          atau
        </span>
        <div className="h-px flex-1 bg-tinta/20" />
      </div>

      <button
        type="button"
        onClick={masukGoogle}
        disabled={loading}
        className="flex w-full items-center justify-center
        gap-3 rounded-full border-2 border-tinta
        bg-white px-5 py-3 font-semibold
        transition hover:bg-gray-100
        disabled:opacity-50"
      >
        <span className="text-xl font-bold text-blue-600">
          G
        </span>

        {loading
          ? 'Menghubungkan...'
          : 'Masuk dengan Google'}
      </button>

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}