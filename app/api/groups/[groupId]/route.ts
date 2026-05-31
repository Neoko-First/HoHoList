import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

interface Params {
  params: Promise<{ groupId: string }>;
}

export async function GET(_request: Request, { params }: Params) {
  const { groupId } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    include: { participants: true, _count: { select: { participants: true } } },
  });

  if (!group) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (group.ownerId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  return NextResponse.json(group);
}

const UpdateGroupSchema = z.object({
  name: z.string().min(1).max(50).optional(),
  budget: z.number().int().positive().optional(),
  drawDate: z.string().datetime().optional(),
});

export async function PATCH(request: Request, { params }: Params) {
  const { groupId } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const group = await prisma.group.findUnique({ where: { id: groupId } });
  if (!group) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (group.ownerId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const body = await request.json();
  const parsed = UpdateGroupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const updated = await prisma.group.update({
    where: { id: groupId },
    data: {
      ...parsed.data,
      drawDate: parsed.data.drawDate ? new Date(parsed.data.drawDate) : undefined,
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Params) {
  const { groupId } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const group = await prisma.group.findUnique({ where: { id: groupId } });
  if (!group) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (group.ownerId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  await prisma.group.delete({ where: { id: groupId } });
  return NextResponse.json({ success: true });
}
