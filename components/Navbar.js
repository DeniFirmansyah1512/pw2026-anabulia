"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const MENU = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/ras", label: "Ras anjing" },
  { href: "/tentang", label: "Tentang" },
];

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const aktif = (href) => (href === "/" ? path === "/" : path.startsWith(href));

  async function keluar() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 bg-biru px-[5%] py-4 text-white">
      <Link href="/" className="mr-auto font-judul text-3xl font-extrabold">
        anabulia
      </Link>

      {MENU.map((m) => (
        <Link
          key={m.href}
          href={m.href}
          aria-current={aktif(m.href) ? "page" : undefined}
          className={`border-b-4 py-2 ${
            aktif(m.href) ? "border-lime font-semibold" : "border-transparent"
          }`}
        >
          {m.label}
        </Link>
      ))}
            {session && (
        <>
          <Link
            href="/hewan"
            aria-current={aktif('/hewan') ? 'page' : undefined}
            className={`border-b-4 py-2 ${
              aktif('/hewan') ? 'border-lime font-semibold' : 'border-transparent'
            }`}
          >
            Hewan saya
          </Link>
          <Link
            href="/booking"
            aria-current={aktif('/booking') ? 'page' : undefined}
            className={`border-b-4 py-2 ${
              aktif('/booking') ? 'border-lime font-semibold' : 'border-transparent'
            }`}
          >
            Booking
          </Link>
        </>
      )}


      {session?.user.role === "admin" && (
        <Link href="/dashboard" className="py-2 underline">
          Dashboard
        </Link>
      )}

      {isPending ? (
        <span className="h-11 w-24" aria-hidden="true" />
      ) : session ? (
        <button
          onClick={keluar}
          className="rounded-full border-2 border-white px-5 py-2 font-semibold"
        >
          Keluar
        </button>
      ) : (
        <Link
          href="/login"
          className="rounded-full bg-lime px-5 py-2 font-semibold text-tinta"
        >
          Masuk
        </Link>
      )}
    </nav>
  );
}
