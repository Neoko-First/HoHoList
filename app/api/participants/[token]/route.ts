import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface Params {
  params: Promise<{ token: string }>;
}

export async function GET(_request: Request, { params }: Params) {
  const { token } = await params;

  const participant = await prisma.participant.findUnique({
    where: { accessToken: token },
    include: {
      group: { select: { name: true, budget: true } },
      assignedTo: {
        include: { wishlistItems: { orderBy: { priority: 'desc' } } },
      },
    },
  });

  if (!participant) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const { assignedTo, group } = participant;
  return NextResponse.json({
    participantName: participant.name,
    group: { name: group.name, budget: group.budget },
    assignedTo: assignedTo
      ? {
          name: assignedTo.name,
          wishlistItems: assignedTo.wishlistItems,
        }
      : null,
    isDrawn: !!participant.assignedToId,
  });
}
