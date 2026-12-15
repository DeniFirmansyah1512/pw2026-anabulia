import AuthForm from '@/components/AuthForm';

export const metadata = {
  title: 'Daftar | Anabulia',
  description: 'Buat akun Anabulia untuk mendaftarkan hewan dan booking layanan.',
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}