import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { AppBar } from '@/components/layout/app-bar';
import { Footer } from '@/components/layout/footer';
import { DrawReveal } from './draw-reveal';

interface Props {
  params: Promise<{ locale: string; token: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Draw' });
  return { title: t('title') };
}

// Demo data — used when token === 'demo' or no backend configured
const DEMO_DATA = {
  participantName: 'Théo Bernard',
  group: { name: 'Noël chez les Martin', budget: 3000 },
  assignedTo: {
    name: 'Inès Robert',
    hint: 'Adore le thé, les plantes et la lecture au coin du feu.',
    wishlistItems: [
      { id: 'w1', title: 'Théière en fonte japonaise', url: '', price: 3500, priority: 5 },
      { id: 'w2', title: 'Plaid en laine douce (gris)', url: '', price: 2800, priority: 4 },
      { id: 'w3', title: 'Carnet de notes relié cuir', url: '', price: 1800, priority: 2 },
    ],
  },
  isDrawn: true,
  giftIdeas: [
    { id: 1, name: 'Mug céramique "Joyeux Noël"', price: '14,90 €', kind: 'mug' as const, badge: 'tendance', merchant: 'Maison Hiver' },
    { id: 2, name: 'Coffret bougies parfumées épicées', price: '24,00 €', kind: 'candle' as const, badge: 'coup', merchant: 'Lumière & Co' },
    { id: 3, name: 'Roman best-seller de l\'année', price: '19,90 €', kind: 'book' as const, badge: null, merchant: 'Librairie du Nord' },
    { id: 4, name: 'Chaussettes de Noël (lot de 3)', price: '12,50 €', kind: 'socks' as const, badge: 'coup', merchant: 'Cozy Feet' },
    { id: 5, name: 'Mini sapin de bureau à décorer', price: '16,90 €', kind: 'plant' as const, badge: 'tendance', merchant: 'Vert Maison' },
    { id: 6, name: 'Coffret cadeau gourmand chocolat', price: '29,90 €', kind: 'gift' as const, badge: null, merchant: 'Cacao Doré' },
  ],
};

export default async function DrawPage({ params }: Props) {
  const { locale, token } = await params;

  // In production: fetch from /api/participants/[token]
  // For demo, always use DEMO_DATA
  const data = DEMO_DATA;

  return (
    <>
      <AppBar locale={locale} />
      <DrawReveal locale={locale} token={token} data={data} />
      <Footer locale={locale} />
    </>
  );
}
