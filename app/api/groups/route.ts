import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

const CreateGroupSchema = z.object({
  organizerName: z.string().min(1),
  organizerEmail: z.string().email(),
  name: z.string().min(1).max(50),
  budget: z.number().int().positive().optional(),
  drawDate: z.string().datetime().optional(),
  participants: z
    .array(z.object({ name: z.string().min(1), email: z.string().email() }))
    .min(2, 'Ajoutez au moins 2 autres participants'),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = CreateGroupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const { organizerName, organizerEmail, name, budget, drawDate, participants } = parsed.data;

  // Upsert organizer as a lightweight User (no Supabase auth required at this stage)
  const organizer = await prisma.user.upsert({
    where: { email: organizerEmail },
    update: { name: organizerName },
    create: { email: organizerEmail, name: organizerName },
  });

  // All participants: organizer first, then the others
  const allParticipants = [
    { name: organizerName, email: organizerEmail },
    ...participants,
  ];

  // Create group + all participants atomically
  const group = await prisma.group.create({
    data: {
      name,
      budget,
      drawDate: drawDate ? new Date(drawDate) : null,
      ownerId: organizer.id,
      participants: {
        create: allParticipants.map((p) => ({ name: p.name, email: p.email })),
      },
    },
    include: { participants: true },
  });

  // Trigger the draw immediately
  const ids = group.participants.map((p: { id: string }) => p.id);
  const assignments = derange(ids);

  await prisma.$transaction([
    ...group.participants.map((p: { id: string }, i: number) =>
      prisma.participant.update({
        where: { id: p.id },
        data: { assignedToId: assignments[i] },
      })
    ),
    prisma.group.update({ where: { id: group.id }, data: { isDrawn: true } }),
  ]);

  // Return the organizer's token so the client can redirect to /draw/[token]
  const organizerParticipant = group.participants.find(
    (p: { email: string }) => p.email === organizerEmail
  );

  return NextResponse.json(
    { groupId: group.id, organizerToken: organizerParticipant?.accessToken },
    { status: 201 }
  );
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

function derange(ids: string[]): string[] {
  const arr = [...ids];
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.some((id, i) => id === ids[i]));
  return arr;
}
