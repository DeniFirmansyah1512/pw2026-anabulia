import { notFound } from 'next/navigation';
import HewanForm from '@/components/HewanForm';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';
import { ubahHewan } from '../../actions';

export const metadata = {
  title: 'Ubah hewan | Anabulia',
  description: 'Ubah data hewan peliharaanmu.',
};

export default async function UbahHewanPage({ params }) {
  const session = await requireUser();

  const { id } = await params;
  const hewanId = Number(id);
  if (!Number.isSafeInteger(hewanId) || hewanId < 1 || hewanId > 2147483647) notFound();

  // Syarat userId mencegah user membuka hewan milik orang lain lewat alamat.
  const hewan = await prisma.hewan.findFirst({
    where: { id: hewanId, userId: session.user.id },
  });
  if (!hewan) notFound();

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-[5%] py-12">
      <h1 className="text-5xl font-extrabold">Ubah hewan</h1>
      <HewanForm
        action={ubahHewan.bind(null, hewan.id)}
        nilaiAwal={{ nama: hewan.nama, jenis: hewan.jenis, ras: hewan.ras ?? '' }}
        tombol="Simpan perubahan"
        tampilkanBatal
      />
    </div>
  );
}