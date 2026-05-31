import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { AppBar } from '@/components/layout/app-bar';
import { Footer } from '@/components/layout/footer';
import { DrawReveal } from './draw-reveal';
import { getParticipantByToken } from '@/lib/data';

interface Props {
  params: Promise<{ locale: string; token: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Draw' });
  return { title: t('title') };
}

// Static gift ideas — same for all (affiliate / curated)
const GIFT_IDEAS = [
  { id: 1, name: 'Mug céramique "Joyeux Noël"', price: '14,90 €', kind: 'mug' as const, badge: 'tendance', merchant: 'Maison Hiver' },
  { id: 2, name: 'Coffret bougies parfumées épicées', price: '24,00 €', kind: 'candle' as const, badge: 'coup', merchant: 'Lumière & Co' },
  { id: 3, name: "Roman best-seller de l'année", price: '19,90 €', kind: 'book' as const, badge: null, merchant: 'Librairie du Nord' },
  { id: 4, name: 'Chaussettes de Noël (lot de 3)', price: '12,50 €', kind: 'socks' as const, badge: 'coup', merchant: 'Cozy Feet' },
  { id: 5, name: 'Mini sapin de bureau à décorer', price: '16,90 €', kind: 'plant' as const, badge: 'tendance', merchant: 'Vert Maison' },
  { id: 6, name: 'Coffret cadeau gourmand chocolat', price: '29,90 €', kind: 'gift' as const, badge: null, merchant: 'Cacao Doré' },
];

const DEMO_DATA = {
  participantName: 'Théo Bernard',
  group: { name: 'Noël chez les Martin', budget: 3000 },
  assignedTo: {
    name: 'Inès Robert',
    wishlistItems: [
      { id: 'w1', title: 'Théière en fonte japonaise', url: null, estimatedPrice: 3500, priority: 5 },
      { id: 'w2', title: 'Plaid en laine douce (gris)', url: null, estimatedPrice: 2800, priority: 4 },
      { id: 'w3', title: 'Carnet de notes relié cuir', url: null, estimatedPrice: 1800, priority: 2 },
    ],
  },
  isDrawn: true,
};

export default async function DrawPage({ params }: Props) {
  const { locale, token } = await params;

  let drawData;

  if (token === 'demo') {
    drawData = DEMO_DATA;
  } else {
    const participant = await getParticipantByToken(token);
    if (!participant) notFound();

    drawData = {
      participantName: participant.name,
      group: {
        name: participant.group.name,
        budget: participant.group.budget,
      },
      assignedTo: participant.assignedTo
        ? {
            name: participant.assignedTo.name,
            wishlistItems: participant.assignedTo.wishlistItems.map((item) => ({
              id: item.id,
              title: item.title,
              url: item.url,
              estimatedPrice: item.estimatedPrice,
              priority: item.priority,
            })),
          }
        : null,
      isDrawn: !!participant.assignedToId,
    };
  }

  return (
    <>
      <AppBar locale={locale} />
      <DrawReveal locale={locale} token={token} data={{ ...drawData, giftIdeas: GIFT_IDEAS }} />
      <Footer locale={locale} />
    </>
  );
}
