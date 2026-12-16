'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const MENU = [
  { href: '/dashboard', label: 'Ringkasan' },
  { href: '/dashboard/layanan', label: 'Layanan' },
  { href: '/dashboard/kategori', label: 'Kategori' },
  { href: '/dashboard/booking', label: 'Booking' },
];

export default function DashboardNav() {
  const path = usePathname();
  const aktif = (href) =>
    href === '/dashboard' ? path === href : path.startsWith(href);

  return (
    <nav className="flex flex-row flex-wrap gap-2 md:flex-col">
      {MENU.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          aria-current={aktif(m.href) ? 'page' : undefined}
          className={`rounded-xl px-4 py-3 ${
            aktif(m.href) ? 'bg-lime font-semibold text-tinta' : 'text-white'
          }`}
        >
          {m.label}
        </Link>
      ))}
    </nav>
  );
}