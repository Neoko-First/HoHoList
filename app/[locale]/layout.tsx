import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Fredoka, DM_Sans, Space_Mono } from 'next/font/google';
import '@/app/globals.css';

const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
});
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});
const spaceMono = Space_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-mono',
});

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://hoholist.com';
  const pageUrl = locale === 'fr' ? baseUrl : `${baseUrl}/${locale}`;

  return {
    metadataBase: new URL(baseUrl),
    title: { default: t('title'), template: `%s · HoHoList` },
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: pageUrl,
      siteName: 'HoHoList',
      locale,
      type: 'website',
    },
    alternates: {
      canonical: pageUrl,
      languages: {
        fr: baseUrl,
        en: `${baseUrl}/en`,
        'x-default': baseUrl,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'fr' | 'en')) notFound();

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${fredoka.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
