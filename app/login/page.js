import AuthForm from '@/components/AuthForm';

export const metadata = {
  title: 'Masuk | Anabulia',
  description: 'Masuk ke akun Anabulia untuk booking layanan hewan peliharaan.',
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}