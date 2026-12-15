import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const judul = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-judul' });
const isi = Figtree({ subsets: ['latin'], variable: '--f-isi' });

export const metadata = {
  title: 'Anabulia',
  description: 'Grooming, penitipan, dan cek kesehatan untuk kucing dan anjing.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${judul.variable} ${isi.variable}`}>
      <body className="flex min-h-screen flex-col bg-kertas font-sans text-tinta">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}