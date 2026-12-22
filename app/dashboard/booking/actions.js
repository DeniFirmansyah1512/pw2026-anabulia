'use server';

import { revalidatePath } from 'next/cache';
import { STATUS } from '@/lib/booking';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/session';

export async function putuskanBooking(formData) {
  await requireAdmin();

  const id = Number(formData.get('id'));
  const status = String(formData.get('status') ?? '');
  if (!Number.isSafeInteger(id) || id < 1) return;
  if (status !== STATUS.DISETUJUI && status !== STATUS.DITOLAK) return;

  // Hanya booking yang masih MENUNGGU yang bisa diputuskan, dan pengecekan ikut dalam
  // perintah update yang sama. Keputusan yang sudah dibuat tidak akan tertimpa.
  await prisma.booking.updateMany({
    where: { id, status: STATUS.MENUNGGU },
    data: { status },
  });

  revalidatePath('/dashboard/booking');
  revalidatePath('/dashboard');
  revalidatePath('/booking');
}