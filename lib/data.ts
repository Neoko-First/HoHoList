import { prisma } from '@/lib/prisma';

export async function getParticipantByToken(token: string) {
  return prisma.participant.findUnique({
    where: { accessToken: token },
    include: {
      group: { select: { name: true, budget: true } },
      assignedTo: {
        include: { wishlistItems: { orderBy: { priority: 'desc' } } },
      },
    },
  });
}

export async function getWishlistByToken(token: string) {
  return prisma.participant.findUnique({
    where: { accessToken: token },
    include: {
      wishlistItems: { orderBy: { priority: 'desc' } },
      group: { select: { name: true } },
    },
  });
}
