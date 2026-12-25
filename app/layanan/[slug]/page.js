import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import Bintang from "@/components/Bintang";
import HapusUlasanButton from "@/components/HapusUlasanButton";
import UlasanForm from "@/components/UlasanForm";
import { formatDurasi, formatRupiah, warnaKategori } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { kirimUlasan } from "../actions";

export const dynamic = "force-dynamic";

const tanggal = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
});

// Mengambil data layanan satu kali untuk metadata dan isi halaman.
const ambilLayanan = cache((slug) =>
  prisma.layanan.findUnique({
    where: { slug },
    include: {
      kategori: { orderBy: { nama: "asc" } },
    },
  }),
);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const layanan = await ambilLayanan(slug);

  if (!layanan) {
    return {
      title: "Layanan tidak ditemukan | Anabulia",
      description: "Layanan yang kamu cari tidak ada atau sudah dihapus.",
    };
  }

  return {
    title: `${layanan.nama} | Anabulia`,
    description: layanan.deskripsi.slice(0, 160),
  };
}

export default async function DetailLayananPage({ params }) {
  const { slug } = await params;
  const layanan = await ambilLayanan(slug);

  if (!layanan) notFound();

  const session = await getSession();

  const [daftarUlasan, ringkasan, ulasanSaya] = await Promise.all([
    prisma.ulasan.findMany({
      where: { layananId: layanan.id },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        rating: true,
        komentar: true,
        createdAt: true,
        userId: true,
        user: { select: { name: true } },
      },
    }),

    prisma.ulasan.aggregate({
      where: { layananId: layanan.id },
      _avg: { rating: true },
      _count: { _all: true },
    }),

    session
      ? prisma.ulasan.findFirst({
          where: {
            layananId: layanan.id,
            userId: session.user.id,
          },
          select: { id: true },
        })
      : null,
  ]);

  const jumlahUlasan = ringkasan._count._all;
  const rataRata = ringkasan._avg.rating ?? 0;
  const admin = session?.user.role === "admin";

  return (
    <div className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-6 overflow-hidden px-[5%] py-12">
      <Link href="/layanan" className="underline">
        &larr; Semua layanan
      </Link>

      {/* INFORMASI LAYANAN */}
      <div className="flex min-w-0 flex-wrap items-center gap-6">
        {layanan.gambar ? (
          <img
            src={layanan.gambar}
            alt={layanan.nama}
            className="h-28 w-28 shrink-0 rounded-2xl object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`h-28 w-28 shrink-0 rounded-t-full rounded-b-3xl ${warnaKategori(
              layanan.kategori[0]?.nama,
            )}`}
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h1 className="break-words text-3xl font-extrabold sm:text-5xl">
            {layanan.nama}
          </h1>

          <ul className="flex flex-wrap gap-2">
            {layanan.kategori.map((k) => (
              <li
                key={k.id}
                className="rounded-full border-2 border-tinta px-4 py-1"
              >
                {k.nama}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* HARGA DAN DURASI */}
      <dl className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0 rounded-2xl bg-lime/40 p-5">
          <dt className="text-sm text-tinta/70">Harga</dt>
          <dd className="break-words font-judul text-2xl font-extrabold sm:text-3xl">
            {formatRupiah(layanan.harga)}
          </dd>
        </div>

        <div className="min-w-0 rounded-2xl bg-langit/40 p-5">
          <dt className="text-sm text-tinta/70">Durasi</dt>
          <dd className="break-words font-judul text-2xl font-extrabold sm:text-3xl">
            {formatDurasi(layanan.durasi)}
          </dd>
        </div>
      </dl>

      {/* TOMBOL BOOKING */}
      <Link
        href={`/booking?layanan=${layanan.slug}`}
        className="w-fit max-w-full rounded-full bg-biru px-6 py-3 font-semibold text-white"
      >
        Booking layanan ini
      </Link>

      {/* DESKRIPSI LAYANAN */}
      <section className="flex min-w-0 flex-col gap-2">
        <h2 className="text-2xl font-extrabold">
          Tentang layanan ini
        </h2>

        <p className="break-words text-lg leading-relaxed">
          {layanan.deskripsi}
        </p>
      </section>

      {/* ULASAN */}
      <section
        aria-labelledby="judul-ulasan"
        className="flex min-w-0 flex-col gap-4"
      >
        <h2 id="judul-ulasan" className="text-2xl font-extrabold">
          Ulasan
        </h2>

        {jumlahUlasan === 0 ? (
          <p className="rounded-xl bg-langit/40 px-4 py-4">
            Belum ada ulasan untuk layanan ini.
          </p>
        ) : (
          <p className="flex flex-wrap items-center gap-2">
            <Bintang nilai={rataRata} />

            <span className="font-semibold">
              {rataRata.toFixed(1)} dari 5
            </span>

            <span className="text-tinta/70">
              ({jumlahUlasan} ulasan)
            </span>
          </p>
        )}

        {!session ? (
          <p>
            <Link href="/login" className="font-semibold underline">
              Masuk
            </Link>{" "}
            untuk memberi ulasan.
          </p>
        ) : ulasanSaya ? (
          <p className="rounded-xl bg-lime/40 px-4 py-3">
            Terima kasih! Kamu sudah memberi ulasan untuk layanan ini.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-extrabold">
              Tulis ulasanmu
            </h3>

            <UlasanForm action={kirimUlasan.bind(null, layanan.id)} />
          </div>
        )}

        {/* DAFTAR ULASAN */}
        {daftarUlasan.length > 0 && (
          <ul className="flex min-w-0 flex-col">
            {daftarUlasan.map((u) => (
              <li
                key={u.id}
                className="flex min-w-0 flex-wrap items-start justify-between gap-3 border-b border-tinta/20 py-4"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">
                      {u.user.name}
                    </span>

                    <Bintang nilai={u.rating} />
                  </p>

                  <p className="text-sm text-tinta/70">
                    {tanggal.format(u.createdAt)}
                  </p>

                  <p className="break-words whitespace-pre-line">
                    {u.komentar}
                  </p>
                </div>

                {(admin || u.userId === session?.user.id) && (
                  <HapusUlasanButton id={u.id} />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}