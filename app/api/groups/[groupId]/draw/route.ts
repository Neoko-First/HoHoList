import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';

interface Params {
  params: Promise<{ groupId: string }>;
}

export async function POST(_request: Request, { params }: Params) {
  const { groupId } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    include: { participants: true },
  });

  if (!group) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (group.ownerId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  if (group.isDrawn) return NextResponse.json({ error: 'Already drawn' }, { status: 409 });
  if (group.participants.length < 2) {
    return NextResponse.json({ error: 'Need at least 2 participants' }, { status: 422 });
  }

  const participantIds = group.participants.map((p: { id: string }) => p.id);
  const assignments = derange(participantIds);

  await prisma.$transaction([
    ...group.participants.map((p: { id: string }, i: number) =>
      prisma.participant.update({
        where: { id: p.id },
        data: { assignedToId: assignments[i] },
      })
    ),
    prisma.group.update({
      where: { id: groupId },
      data: { isDrawn: true },
    }),
  ]);

  return NextResponse.json({ success: true });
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
