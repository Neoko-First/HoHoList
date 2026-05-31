import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

const CreateGroupSchema = z.object({
  name: z.string().min(1).max(50),
  budget: z.number().int().positive().optional(),
  drawDate: z.string().datetime().optional(),
  participants: z
    .array(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
      })
    )
    .min(2, 'Il faut au moins 2 participants'),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const parsed = CreateGroupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const { name, budget, drawDate, participants } = parsed.data;

  const group = await prisma.$transaction(async (tx) => {
    return tx.group.create({
      data: {
        name,
        budget,
        drawDate: drawDate ? new Date(drawDate) : null,
        ownerId: user.id,
        participants: {
          create: participants.map((p) => ({
            name: p.name,
            email: p.email,
          })),
        },
      },
      include: { participants: true },
    });
  });

  return NextResponse.json(group, { status: 201 });
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const groups = await prisma.group.findMany({
    where: { ownerId: user.id },
    include: { _count: { select: { participants: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(groups);
}
