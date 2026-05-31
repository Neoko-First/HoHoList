import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { AppBar } from '@/components/layout/app-bar';
import { Footer } from '@/components/layout/footer';
import { WishlistManager } from './wishlist-manager';
import { getWishlistByToken } from '@/lib/data';

interface Props {
  params: Promise<{ locale: string; token: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Wishlist' });
  return { title: t('title') };
}

const DEMO_ITEMS = [
  { id: 'w1', title: 'Théière en fonte japonaise', url: 'https://exemple.fr/theiere', estimatedPrice: 3500, priority: 5 },
  { id: 'w2', title: 'Plaid en laine douce (gris)', url: 'https://exemple.fr/plaid', estimatedPrice: 2800, priority: 4 },
  { id: 'w3', title: 'Carnet de notes relié cuir', url: null, estimatedPrice: 1800, priority: 2 },
];

export default async function WishlistPage({ params }: Props) {
  const { locale, token } = await params;

  let initialItems;
  let shareUrl;

  if (token === 'demo') {
    initialItems = DEMO_ITEMS;
    shareUrl = 'hoholist.com/wishlist/demo';
  } else {
    const participant = await getWishlistByToken(token);
    if (!participant) notFound();

    initialItems = participant.wishlistItems.map((item) => ({
      id: item.id,
      title: item.title,
      url: item.url,
      estimatedPrice: item.estimatedPrice,
      priority: item.priority,
    }));

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://hoholist.com';
    shareUrl = `${baseUrl.replace(/^https?:\/\//, '')}/wishlist/${token}`;
  }

  return (
    <>
      <AppBar locale={locale} />
      <WishlistManager
        locale={locale}
        token={token}
        initialItems={initialItems}
        shareUrl={shareUrl}
      />
      <Footer locale={locale} />
    </>
  );
}
