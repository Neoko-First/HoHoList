import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const AddItemSchema = z.object({
  token: z.string().min(1),
  title: z.string().min(1).max(100),
  url: z.string().url().optional().or(z.literal('')),
  estimatedPrice: z.number().int().nonnegative().optional(),
  priority: z.number().int().min(1).max(5).default(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = AddItemSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const participant = await prisma.participant.findUnique({
    where: { accessToken: parsed.data.token },
  });

  if (!participant) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const item = await prisma.wishlistItem.create({
    data: {
      title: parsed.data.title,
      url: parsed.data.url || null,
      estimatedPrice: parsed.data.estimatedPrice,
      priority: parsed.data.priority,
      participantId: participant.id,
    },
  });

  return NextResponse.json(item, { status: 201 });
}
