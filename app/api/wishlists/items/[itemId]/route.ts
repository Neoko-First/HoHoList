import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

interface Params {
  params: Promise<{ itemId: string }>;
}

// Verify token owns the item before deleting
const DeleteSchema = z.object({ token: z.string().min(1) });

export async function DELETE(request: Request, { params }: Params) {
  const { itemId } = await params;
  const body = await request.json().catch(() => ({}));
  const parsed = DeleteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Token requis' }, { status: 422 });
  }

  const participant = await prisma.participant.findUnique({
    where: { accessToken: parsed.data.token },
    select: { id: true },
  });

  if (!participant) {
    return NextResponse.json({ error: 'Token invalide' }, { status: 404 });
  }

  const item = await prisma.wishlistItem.findUnique({
    where: { id: itemId },
    select: { participantId: true },
  });

  if (!item) {
    return NextResponse.json({ error: 'Item introuvable' }, { status: 404 });
  }

  if (item.participantId !== participant.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  await prisma.wishlistItem.delete({ where: { id: itemId } });
  return NextResponse.json({ success: true });
}
