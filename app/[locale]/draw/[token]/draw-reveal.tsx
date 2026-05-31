'use client';

import { useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { AdSlot } from '@/components/ui/ad-slot';
import { Confetti } from '@/components/ui/confetti';
import { RevealGift, ProductThumb, TreeMini } from '@/components/illustrations';

interface WishlistItem {
  id: string;
  title: string;
  url: string | null;
  estimatedPrice: number | null;
  priority: number;
}

interface GiftIdea {
  id: number;
  name: string;
  price: string;
  kind: 'gift' | 'mug' | 'book' | 'candle' | 'socks' | 'plant';
  badge: string | null;
  merchant: string;
}

interface DrawData {
  participantName: string;
  group: { name: string; budget: number | null };
  assignedTo: {
    name: string;
    wishlistItems: WishlistItem[];
  } | null;
  isDrawn: boolean;
  giftIdeas: GiftIdea[];
}

interface DrawRevealProps {
  locale: string;
  token: string;
  data: DrawData;
}

export function DrawReveal({ locale: _locale, token: _token, data }: DrawRevealProps) {
  const t = useTranslations('Draw');
  const router = useRouter();
  const [opened, setOpened] = useState(false);
  const [shown, setShown] = useState(false);
  const [confetti, setConfetti] = useState(false);

  function open() {
    if (opened) return;
    setOpened(true);
    setConfetti(true);
    setTimeout(() => setShown(true), 60);
    setTimeout(() => setConfetti(false), 5500);
  }

  const enter = (delay = 0, lift = 16, scale = 1): React.CSSProperties => ({
    opacity: shown ? 1 : 0,
    transform: shown ? 'none' : `translateY(${lift}px) scale(${scale})`,
    transition: `opacity 0.5s ${delay}ms cubic-bezier(0.2,0.8,0.2,1), transform 0.55s ${delay}ms cubic-bezier(0.2,0.8,0.2,1)`,
  });

  const budgetEur = data.group.budget != null ? data.group.budget / 100 : null;

  return (
    <>
      <Confetti run={confetti} count={90} />

      {/* Reveal hero */}
      <section style={{ padding: '2.5rem 0 1rem', position: 'relative' }}>
        <div className="container center">
          <Button
            variant="ghost"
            size="sm"
            icon="arrowLeft"
            onClick={() => router.push('/create')}
            style={{ marginBottom: '0.5rem' }}
          >
            {t('back')}
          </Button>

          {!opened ? (
            <div className="stack" style={{ alignItems: 'center', gap: '0.4rem' }}>
              <Badge variant="soft-red" icon="lock" style={{ marginBottom: '0.6rem' }}>
                {t('badge', { groupName: data.group.name })}
              </Badge>
              <h1 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.8rem)' }}>{t('title')}</h1>
              <p
                className="muted"
                style={{ maxWidth: '34ch', marginTop: '0.3rem' }}
              >
                {t('subtitle')}
              </p>
              <button
                onClick={open}
                aria-label="Ouvrir le cadeau"
                className="float"
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  marginTop: '1rem',
                  padding: 0,
                }}
              >
                <RevealGift open={false} size={230} />
              </button>
              <Button
                variant="primary"
                size="lg"
                icon="gift"
                onClick={open}
                style={{ marginTop: '0.5rem' }}
              >
                {t('open')}
              </Button>
            </div>
          ) : (
            <div className="stack" style={{ alignItems: 'center', gap: '0.3rem' }}>
              <div
                style={{
                  height: 150,
                  marginTop: '0.6rem',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                }}
              >
                <RevealGift open={true} size={180} />
              </div>
              <span className="eyebrow" style={{ color: 'var(--secondary)', ...enter(150, 10) }}>
                {t('revealLabel')}
              </span>
              <div
                className="card"
                style={{
                  borderRadius: '1.6rem',
                  padding: '1.6rem 2.4rem',
                  marginTop: '0.6rem',
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.8rem',
                  background: 'var(--primary-soft)',
                  borderColor: 'var(--primary)',
                  ...enter(250, 0, 0.7),
                }}
              >
                <Avatar name={data.assignedTo?.name ?? ''} size={84} />
                <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', color: 'var(--primary)' }}>
                  {data.assignedTo?.name}
                </h1>
                {data.assignedTo && data.assignedTo.wishlistItems.length > 0 && (
                  <p className="muted center" style={{ maxWidth: '30ch', margin: 0 }}>
                    💡 {data.assignedTo.wishlistItems.length} idée
                    {data.assignedTo.wishlistItems.length > 1 ? 's' : ''} dans sa wishlist
                  </p>
                )}
              </div>
              <div
                className="row"
                style={{
                  gap: '0.7rem',
                  marginTop: '1.2rem',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  ...enter(450, 12),
                }}
              >
                {budgetEur != null && (
                  <span
                    className="badge badge-accent"
                    style={{ fontSize: '0.95rem', padding: '0.5rem 1rem' }}
                  >
                    <Icon name="euro" size={16} />
                    {t('budget', { amount: budgetEur })}
                  </span>
                )}
                <span
                  className="badge"
                  style={{ fontSize: '0.95rem', padding: '0.5rem 1rem' }}
                >
                  <Icon name="clock" size={16} />
                  {t('deadline')}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Gift ideas + ads — only after reveal */}
      {opened && (
        <section style={{ padding: '1.5rem 0 1rem', ...enter(650, 18) }}>
          <div className="container draw-layout">
            <div>
              <div
                className="row"
                style={{
                  justifyContent: 'space-between',
                  marginBottom: '1.2rem',
                  flexWrap: 'wrap',
                  gap: '0.6rem',
                }}
              >
                <div>
                  <span className="eyebrow" style={{ color: 'var(--primary)' }}>
                    {t('ideas.eyebrow')}
                  </span>
                  <h2 style={{ fontSize: '1.7rem' }}>{t('ideas.title')}</h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  iconRight="arrowRight"
                  onClick={() => router.push('/wishlist/demo')}
                >
                  {t('ideas.viewWishlist')}
                </Button>
              </div>

              <div className="gift-grid">
                {data.giftIdeas.map((g) => (
                  <GiftCard key={g.id} g={g} t={t} />
                ))}
              </div>

              <p
                className="helper"
                style={{
                  marginTop: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                }}
              >
                <Icon name="link" size={14} />
                {t('ideas.affiliate')}
              </p>
              <div className="center" style={{ marginTop: '1.6rem' }}>
                <Button
                  variant="primary"
                  icon="plus"
                  onClick={() => router.push('/wishlist/demo')}
                >
                  {t('ideas.addIdeas')}
                </Button>
              </div>
            </div>

            <aside className="draw-aside">
              <div style={{ position: 'sticky', top: 88 }}>
                <AdSlot width={300} height={250} note="300×250 · encart" />
                <Card
                  style={{
                    marginTop: '1.2rem',
                    borderRadius: '1.3rem',
                    background: 'var(--secondary-soft)',
                  }}
                >
                  <div className="row" style={{ gap: '0.6rem', marginBottom: '0.5rem' }}>
                    <TreeMini size={40} />
                    <h3 style={{ fontSize: '1.05rem' }}>{t('tip.title')}</h3>
                  </div>
                  <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                    {t('tip.text')}
                  </p>
                </Card>
              </div>
            </aside>
          </div>
        </section>
      )}
    </>
  );
}

function GiftCard({
  g,
  t,
}: {
  g: GiftIdea;
  t: ReturnType<typeof useTranslations<'Draw'>>;
}) {
  const badge =
    g.badge === 'coup' ? (
      <Badge
        variant="primary"
        style={{ position: 'absolute', top: 10, right: 10 }}
      >
        {t('badges.coup')}
      </Badge>
    ) : g.badge === 'tendance' ? (
      <Badge
        variant="accent"
        style={{ position: 'absolute', top: 10, right: 10 }}
      >
        {t('badges.tendance')}
      </Badge>
    ) : null;

  return (
    <Card
      pad={false}
      style={{
        borderRadius: '1.2rem',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ position: 'relative' }}>
        <ProductThumb kind={g.kind} />
        {badge}
      </div>
      <div
        style={{
          padding: '0.9rem 1rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.55rem',
          flex: 1,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '0.98rem',
            lineHeight: 1.25,
          }}
        >
          {g.name}
        </span>
        <span className="muted" style={{ fontSize: '0.78rem', marginTop: '-0.3rem' }}>
          {g.merchant}
        </span>
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 'auto' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.15rem',
              color: 'var(--primary)',
            }}
          >
            {g.price}
          </span>
          <a
            className="btn btn-secondary btn-sm"
            href="#"
            data-affiliate="true"
            rel="sponsored noopener noreferrer"
            onClick={(e) => e.preventDefault()}
          >
            Voir <Icon name="arrowRight" size={15} />
          </a>
        </div>
      </div>
    </Card>
  );
}
