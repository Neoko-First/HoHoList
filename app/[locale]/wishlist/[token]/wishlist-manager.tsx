'use client';

import { useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Field, Input } from '@/components/ui/field';
import { StarRating } from '@/components/ui/star-rating';
import { Icon } from '@/components/ui/icon';
import { Snowman } from '@/components/illustrations';

interface WishItem {
  id: string;
  title: string;
  url: string | null;
  estimatedPrice: number | null; // cents from DB
  priority: number;
}

interface WishlistManagerProps {
  locale: string;
  token: string;
  initialItems: WishItem[];
  shareUrl: string;
}

// cents → display string in euros
function centsToEur(cents: number | null): string {
  if (!cents) return '';
  return String(Math.round(cents / 100));
}

export function WishlistManager({ locale: _locale, token, initialItems, shareUrl }: WishlistManagerProps) {
  const t = useTranslations('Wishlist');
  const router = useRouter();

  const [items, setItems] = useState<WishItem[]>(initialItems);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [price, setPrice] = useState('');
  const [priority, setPriority] = useState(3);
  const [copied, setCopied] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState('');

  async function addItem() {
    if (!title.trim() || adding) return;
    setAddError('');
    setAdding(true);

    const isDemo = token === 'demo';

    if (isDemo) {
      // Demo mode: local state only
      setItems((prev) => [
        ...prev,
        {
          id: 'w' + Date.now(),
          title: title.trim(),
          url: url.trim() || null,
          estimatedPrice: price ? Math.round(Number(price) * 100) : null,
          priority,
        },
      ]);
      setTitle(''); setUrl(''); setPrice(''); setPriority(3);
      setAdding(false);
      return;
    }

    try {
      const res = await fetch('/api/wishlists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          title: title.trim(),
          url: url.trim() || '',
          estimatedPrice: price ? Math.round(Number(price) * 100) : undefined,
          priority,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setAddError(data.error?.formErrors?.[0] ?? 'Erreur lors de l\'ajout.');
        setAdding(false);
        return;
      }

      setItems((prev) => [...prev, data]);
      setTitle(''); setUrl(''); setPrice(''); setPriority(3);
    } catch {
      setAddError('Impossible de joindre le serveur.');
    } finally {
      setAdding(false);
    }
  }

  async function removeItem(id: string) {
    // Optimistic remove
    setItems((prev) => prev.filter((i) => i.id !== id));

    if (token === 'demo') return;

    try {
      await fetch(`/api/wishlists/items/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
    } catch {
      // Silently ignore — item already removed from UI
    }
  }

  function share() {
    const fullUrl = shareUrl.startsWith('http') ? shareUrl : `https://${shareUrl}`;
    navigator.clipboard?.writeText(fullUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const sorted = [...items].sort((a, b) => b.priority - a.priority);

  return (
    <div className="container container-narrow" style={{ padding: '2.5rem 1.25rem 5rem' }}>
      <Button
        variant="ghost"
        size="sm"
        icon="arrowLeft"
        onClick={() => router.push('/draw/demo')}
        style={{ marginBottom: '1rem' }}
      >
        {t('back')}
      </Button>

      <div className="wish-head">
        <div className="stack" style={{ gap: '0.5rem', flex: 1, minWidth: 0 }}>
          <div>
            <Badge variant="soft-green" icon="heart">{t('badge')}</Badge>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', width: '100%' }}>{t('title')}</h1>
          <p className="muted" style={{ margin: 0, maxWidth: '40ch' }}>{t('subtitle')}</p>
        </div>
        <Snowman size={110} style={{ flex: 'none' }} />
      </div>

      {/* Share bar */}
      <Card style={{ margin: '1.5rem 0', borderRadius: '1.3rem', background: 'var(--accent-soft)' }}>
        <div className="row wish-share" style={{ justifyContent: 'space-between', gap: '0.8rem' }}>
          <div className="row" style={{ gap: '0.7rem', minWidth: 0 }}>
            <Icon name="link" size={20} />
            <div className="stack" style={{ minWidth: 0 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                {t('share.title')}
              </span>
              <span className="mono muted" style={{
                fontSize: '0.82rem', overflow: 'hidden',
                textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {shareUrl}
              </span>
            </div>
          </div>
          <Button
            variant={copied ? 'secondary' : 'primary'}
            size="sm"
            icon={copied ? 'check' : 'copy'}
            onClick={share}
          >
            {copied ? t('share.copied') : t('share.copy')}
          </Button>
        </div>
      </Card>

      {/* Add form */}
      <Card style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.1rem' }}>{t('add.title')}</h3>
        <div className="stack" style={{ gap: '1.1rem' }}>
          <Field label={t('add.itemTitle')} htmlFor="wtitle">
            <Input
              id="wtitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('add.itemPlaceholder')}
              onKeyDown={(e) => e.key === 'Enter' && addItem()}
            />
          </Field>
          <div className="form-two">
            <Field label={t('add.url')}>
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://…"
                type="url"
              />
            </Field>
            <Field label={t('add.price')}>
              <div style={{ position: 'relative' }}>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0"
                  min="0"
                  style={{ paddingRight: '2.4rem' }}
                />
                <span style={{
                  position: 'absolute', right: '0.9rem', top: '50%',
                  transform: 'translateY(-50%)', color: 'var(--muted-foreground)', fontWeight: 600,
                }}>€</span>
              </div>
            </Field>
          </div>
          <Field label={t('add.priority')}>
            <div className="row" style={{ gap: '0.8rem' }}>
              <StarRating value={priority} onChange={setPriority} />
              <span className="helper">{t('add.priorityHelper')}</span>
            </div>
          </Field>
          {addError && (
            <p style={{ color: 'var(--destructive)', fontSize: '0.85rem', margin: 0 }}>{addError}</p>
          )}
          <Button
            variant="secondary"
            icon="plus"
            onClick={addItem}
            disabled={adding || !title.trim()}
            style={{ alignSelf: 'flex-start' }}
          >
            {t('add.submit')}
          </Button>
        </div>
      </Card>

      {/* List */}
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.9rem' }}>
        <h3 style={{ fontSize: '1.2rem' }}>{t('list.title', { count: items.length })}</h3>
        <span className="helper">{t('list.sorted')}</span>
      </div>

      <div className="stack" style={{ gap: '0.8rem' }}>
        {sorted.map((it) => (
          <Card key={it.id} pad={false} style={{ borderRadius: '1.1rem' }}>
            <div className="row" style={{ padding: '1rem 1.1rem', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="stack" style={{ flex: 1, minWidth: 0, gap: '0.4rem' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.08rem' }}>
                  {it.title}
                </span>
                <div className="row" style={{ gap: '0.6rem', flexWrap: 'wrap' }}>
                  <StarRating value={it.priority} readOnly size={18} />
                  {it.estimatedPrice && (
                    <Badge variant="soft-red">{centsToEur(it.estimatedPrice)} €</Badge>
                  )}
                  {it.url && (
                    <a
                      className="tlink"
                      href={it.url}
                      rel="noopener noreferrer"
                      target="_blank"
                      style={{ fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <Icon name="link" size={14} />
                      {t('list.seeLink')}
                    </a>
                  )}
                </div>
              </div>
              <button
                onClick={() => removeItem(it.id)}
                aria-label={`Supprimer ${it.title}`}
                style={{
                  border: 'none', background: 'transparent', cursor: 'pointer',
                  color: 'var(--muted-foreground)', padding: 6, borderRadius: 8, display: 'inline-flex',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--destructive)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--muted-foreground)')}
              >
                <Icon name="trash" size={18} />
              </button>
            </div>
          </Card>
        ))}
        {items.length === 0 && (
          <Card className="center">
            <p className="muted" style={{ margin: 0 }}>{t('list.empty')}</p>
          </Card>
        )}
      </div>
    </div>
  );
}
