import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { AppBar } from '@/components/layout/app-bar';
import { Footer } from '@/components/layout/footer';
import { WishlistManager } from './wishlist-manager';

interface Props {
  params: Promise<{ locale: string; token: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Wishlist' });
  return { title: t('title') };
}

const DEMO_ITEMS = [
  { id: 'w1', title: 'Théière en fonte japonaise', url: 'https://exemple.fr/theiere', price: '35', priority: 5 },
  { id: 'w2', title: 'Plaid en laine douce (gris)', url: 'https://exemple.fr/plaid', price: '28', priority: 4 },
  { id: 'w3', title: 'Carnet de notes relié cuir', url: '', price: '18', priority: 2 },
];

export default async function WishlistPage({ params }: Props) {
  const { locale, token } = await params;

  return (
    <>
      <AppBar locale={locale} />
      <WishlistManager
        locale={locale}
        token={token}
        initialItems={DEMO_ITEMS}
        shareUrl={`hoholist.fr/w/INES-9X4`}
      />
      <Footer locale={locale} />
    </>
  );
}
