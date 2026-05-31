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
      wishlistItems: { orderBy: { priority: 'desc' } },
      group: { select: { name: true } },
    },
  });

  if (!participant) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json({
    name: participant.name,
    groupName: participant.group.name,
    items: participant.wishlistItems,
  });
}
