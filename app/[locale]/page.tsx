import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { AppBar } from '@/components/layout/app-bar';
import { Footer } from '@/components/layout/footer';
import { AdSlot } from '@/components/ui/ad-slot';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import {
  GiftStack,
  Bauble,
  TreeMini,
  SantaHat,
} from '@/components/illustrations';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://hoholist.com';
  const pageUrl = locale === 'fr' ? baseUrl : `${baseUrl}/${locale}`;

  return {
    title: t('title'),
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
  };
}

function WebsiteJsonLd({ locale }: { locale: string }) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://hoholist.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'HoHoList',
    url: baseUrl,
    description: 'Organisez votre Secret Santa en ligne facilement',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'All',
    inLanguage: locale,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

const DEMO_NAMES = ['Camille Martin', 'Lucas Petit', 'Inès Robert', 'Théo Bernard'];

const STEPS = [
  { n: 1, icon: 'users' as const, colorVar: 'var(--primary)', key: 'create' },
  { n: 2, icon: 'shuffle' as const, colorVar: 'var(--secondary)', key: 'draw' },
  { n: 3, icon: 'gift' as const, colorVar: 'var(--accent)', key: 'gift' },
];

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Home' });

  return (
    <>
      <WebsiteJsonLd locale={locale} />
      <AppBar locale={locale} />

      {/* Hero */}
      <section style={{ position: 'relative', padding: '3.5rem 0 2rem' }}>
        {/* Floating deco */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <div className="float-soft" style={{ position: 'absolute', top: '8%', left: '4%' }}>
            <Bauble size={44} color="var(--secondary)" />
          </div>
          <div
            className="float"
            style={{ position: 'absolute', top: '22%', right: '7%', animationDelay: '0.6s' }}
          >
            <Bauble size={56} color="var(--accent)" />
          </div>
          <div
            className="float-soft"
            style={{ position: 'absolute', bottom: '14%', left: '8%', animationDelay: '1.1s' }}
          >
            <TreeMini size={64} />
          </div>
        </div>

        <div className="container hero-grid">
          {/* Copy */}
          <div className="hero-copy">
            <Badge variant="soft-red" icon="sparkles" style={{ marginBottom: '1.1rem' }}>
              {t('hero.badge')}
            </Badge>
            <h1 style={{ fontSize: 'clamp(2.4rem, 5.5vw, 3.9rem)', lineHeight: 1.04 }}>
              {t('hero.title')}
              <br />
              <span style={{ color: 'var(--primary)' }}>{t('hero.titleHighlight')}</span>{' '}
              {t('hero.titleEmoji')}
            </h1>
            <p
              style={{
                fontSize: '1.18rem',
                color: 'var(--muted-foreground)',
                maxWidth: '30ch',
                marginTop: '1.1rem',
              }}
            >
              {t('hero.subtitle')}
            </p>
            <div
              className="row hero-cta"
              style={{ gap: '0.8rem', marginTop: '1.8rem', flexWrap: 'wrap' }}
            >
              <Link href="/create" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
                <Icon name="gift" size={22} />
                {t('hero.cta')}
              </Link>
              <Link href="/draw/demo" className="btn btn-outline btn-lg" style={{ textDecoration: 'none' }}>
                {t('hero.demo')}
                <Icon name="arrowRight" size={22} />
              </Link>
            </div>
            <div
              className="row"
              style={{
                gap: '0.5rem',
                marginTop: '1.6rem',
                color: 'var(--muted-foreground)',
                fontSize: '0.9rem',
              }}
            >
              <span style={{ display: 'inline-flex' }}>
                {DEMO_NAMES.map((n, i) => (
                  <span key={n} style={{ marginLeft: i ? -10 : 0 }}>
                    <Avatar name={n} size={34} />
                  </span>
                ))}
              </span>
              <span>
                <strong style={{ color: 'var(--foreground)' }}>+12 000</strong>{' '}
                {t('hero.social')}
              </span>
            </div>
          </div>

          {/* Art card */}
          <div className="hero-art" style={{ position: 'relative' }}>
            <div
              className="card"
              style={{
                padding: '2rem 2rem 1.6rem',
                borderRadius: '1.8rem',
                maxWidth: 360,
                margin: '0 auto',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <div className="center">
                <GiftStack size={180} style={{ margin: '0 auto' }} />
              </div>
              <div className="hr-dot" style={{ margin: '0.5rem 0 1rem', fontSize: '0.8rem' }}>
                le tirage
              </div>
              <div className="stack" style={{ gap: '0.6rem' }}>
                {[
                  { from: 'Camille', to: '🎁 ???', highlight: false },
                  { from: 'Lucas', to: '🎁 ???', highlight: false },
                  { from: 'Inès', to: '🎁 ???', highlight: true },
                ].map(({ from, to, highlight }) => (
                  <div
                    key={from}
                    className="row"
                    style={{
                      justifyContent: 'space-between',
                      padding: '0.6rem 0.8rem',
                      border: '2px solid var(--border)',
                      borderRadius: '0.8rem',
                      background: highlight ? 'var(--primary-soft)' : '#fff',
                    }}
                  >
                    <div className="row" style={{ gap: '0.5rem' }}>
                      <Avatar name={from} size={30} />
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 600,
                          fontSize: '0.92rem',
                        }}
                      >
                        {from}
                      </span>
                    </div>
                    <Icon name="arrowRight" size={16} />
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        color: highlight ? 'var(--primary)' : 'var(--muted-foreground)',
                      }}
                    >
                      {to}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="float" style={{ position: 'absolute', top: -18, right: 6, zIndex: 3 }}>
              <SantaHat size={64} />
            </div>
          </div>
        </div>
      </section>

      {/* Ad banner */}
      <div className="container" style={{ padding: '1.5rem 1.25rem 0.5rem' }}>
        <AdSlot width={728} height={90} note="728×90 · bannière" />
      </div>

      {/* How it works */}
      <section id="how-it-works" style={{ padding: '2.5rem 0 1rem' }}>
        <div className="container">
          <div className="center" style={{ marginBottom: '2.2rem' }}>
            <span className="eyebrow" style={{ color: 'var(--secondary)' }}>
              {t('howItWorks.eyebrow')}
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginTop: '0.4rem' }}>
              {t('howItWorks.title')}
            </h2>
          </div>
          <div className="steps-grid">
            {STEPS.map((s) => (
              <Card key={s.n} style={{ borderRadius: '1.5rem' }}>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: '1rem',
                      background: s.colorVar,
                      border: '2.5px solid var(--border)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color:
                        s.colorVar === 'var(--accent)' ? 'var(--accent-foreground)' : '#fff',
                      boxShadow: 'var(--shadow-pop-sm)',
                    }}
                  >
                    <Icon name={s.icon} size={28} />
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '2.4rem',
                      color: 'oklch(0.9 0.01 85)',
                    }}
                  >
                    0{s.n}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>
                  {t(`howItWorks.steps.${s.key}.title`)}
                </h3>
                <p className="muted" style={{ margin: 0 }}>
                  {t(`howItWorks.steps.${s.key}.desc`)}
                </p>
              </Card>
            ))}
          </div>
          <div className="center" style={{ marginTop: '2.2rem' }}>
            <Link href="/create" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
              <Icon name="gift" size={22} />
              {t('howItWorks.cta')}
            </Link>
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </>
  );
}
