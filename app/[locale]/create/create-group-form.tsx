'use client';

import { useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Field, Input } from '@/components/ui/field';
import { Avatar } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { GiftStack } from '@/components/illustrations';

interface Participant {
  id: string;
  name: string;
  email: string;
}

interface CreateGroupFormProps {
  locale: string;
}

export function CreateGroupForm({ locale: _locale }: CreateGroupFormProps) {
  const t = useTranslations('Create');
  const router = useRouter();

  // Organizer
  const [orgName, setOrgName] = useState('');
  const [orgEmail, setOrgEmail] = useState('');

  // Group details
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState('');

  // Other participants
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [pName, setPName] = useState('');
  const [pEmail, setPEmail] = useState('');

  // UI state
  const [drawing, setDrawing] = useState(false);
  const [error, setError] = useState('');

  function addParticipant() {
    const n = pName.trim();
    if (!n) return;
    setParticipants((prev) => [
      ...prev,
      { id: 'p' + Date.now(), name: n, email: pEmail.trim() },
    ]);
    setPName('');
    setPEmail('');
  }

  function removeParticipant(id: string) {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  }

  const canDraw =
    orgName.trim().length > 0 &&
    orgEmail.trim().length > 0 &&
    name.trim().length > 0 &&
    participants.length >= 2;

  async function launch() {
    if (!canDraw || drawing) return;
    setError('');
    setDrawing(true);

    try {
      const res = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organizerName: orgName.trim(),
          organizerEmail: orgEmail.trim(),
          name: name.trim(),
          budget: budget ? Math.round(Number(budget) * 100) : undefined,
          participants: participants.map(({ name: n, email: e }) => ({ name: n, email: e })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error?.formErrors?.[0] ?? 'Une erreur est survenue.');
        setDrawing(false);
        return;
      }

      // Redirect to the organizer's draw page after a short animation
      setTimeout(() => {
        router.push(`/draw/${data.organizerToken}`);
      }, 1700);
    } catch {
      setError('Impossible de joindre le serveur. Réessaie.');
      setDrawing(false);
    }
  }

  const missing = 2 - participants.length;

  return (
    <>
      <div className="container container-narrow" style={{ padding: '2.5rem 1.25rem 5rem' }}>
        <Button
          variant="ghost"
          size="sm"
          icon="arrowLeft"
          onClick={() => router.push('/')}
          style={{ marginBottom: '1rem' }}
        >
          {t('back')}
        </Button>

        <div className="center" style={{ marginBottom: '2rem' }}>
          <Badge variant="soft-green" icon="sparkles" style={{ marginBottom: '0.8rem' }}>
            {t('badge')}
          </Badge>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.9rem)' }}>{t('title')}</h1>
          <p className="muted" style={{ marginTop: '0.5rem' }}>{t('subtitle')}</p>
        </div>

        {/* Organizer */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>{t('organizer.title')}</h3>
          <div className="stack" style={{ gap: '1.1rem' }}>
            <div className="form-two">
              <Field label={t('organizer.name')} htmlFor="orgname">
                <Input
                  id="orgname"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder={t('organizer.namePlaceholder')}
                  autoComplete="name"
                />
              </Field>
              <Field label={t('organizer.email')} htmlFor="orgemail" helper={t('organizer.helper')}>
                <Input
                  id="orgemail"
                  type="email"
                  value={orgEmail}
                  onChange={(e) => setOrgEmail(e.target.value)}
                  placeholder={t('organizer.emailPlaceholder')}
                  autoComplete="email"
                />
              </Field>
            </div>
          </div>
        </Card>

        {/* Group details */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>{t('group.title')}</h3>
          <div className="stack" style={{ gap: '1.1rem' }}>
            <Field label={t('group.name')} htmlFor="gname">
              <Input
                id="gname"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('group.namePlaceholder')}
              />
            </Field>
            <div className="form-two">
              <Field label={t('group.budget')} helper={t('group.budgetHelper')}>
                <div style={{ position: 'relative' }}>
                  <Input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    min="0"
                    placeholder="30"
                    style={{ paddingRight: '2.4rem' }}
                  />
                  <span style={{
                    position: 'absolute', right: '0.9rem', top: '50%',
                    transform: 'translateY(-50%)', color: 'var(--muted-foreground)', fontWeight: 600,
                  }}>€</span>
                </div>
              </Field>
              <Field label={t('group.deadline')}>
                <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
              </Field>
            </div>
          </div>
        </Card>

        {/* Other participants */}
        <Card>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '1.1rem' }}>
            <h3 style={{ fontSize: '1.2rem' }}>{t('participants.title')}</h3>
            <Badge variant={participants.length >= 2 ? 'secondary' : ''}>
              {participants.length}{' '}
              {participants.length > 1 ? t('participants.addedPlural') : t('participants.added')}
            </Badge>
          </div>

          <div className="add-row" style={{ marginBottom: '1.2rem' }}>
            <Input
              value={pName}
              onChange={(e) => setPName(e.target.value)}
              placeholder={t('participants.namePlaceholder')}
              onKeyDown={(e) => e.key === 'Enter' && addParticipant()}
              aria-label={t('participants.namePlaceholder')}
            />
            <Input
              value={pEmail}
              onChange={(e) => setPEmail(e.target.value)}
              placeholder={t('participants.emailPlaceholder')}
              type="email"
              onKeyDown={(e) => e.key === 'Enter' && addParticipant()}
              aria-label={t('participants.emailPlaceholder')}
            />
            <Button variant="secondary" icon="plus" onClick={addParticipant}>
              {t('participants.add')}
            </Button>
          </div>

          <div className="stack" style={{ gap: '0.6rem' }}>
            {participants.map((p) => (
              <div key={p.id} className="row" style={{
                justifyContent: 'space-between', padding: '0.65rem 0.8rem',
                border: '2px solid var(--border)', borderRadius: '0.9rem', background: '#fff',
              }}>
                <div className="row" style={{ gap: '0.7rem', minWidth: 0 }}>
                  <Avatar name={p.name} size={38} />
                  <div className="stack" style={{ minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, lineHeight: 1.2 }}>
                      {p.name}
                    </span>
                    <span className="muted" style={{
                      fontSize: '0.82rem', overflow: 'hidden',
                      textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {p.email || '—'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeParticipant(p.id)}
                  aria-label={`Retirer ${p.name}`}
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
            ))}
            {participants.length === 0 && (
              <p className="muted center" style={{ padding: '1rem' }}>
                {t('participants.empty')}
              </p>
            )}
          </div>

          {participants.length > 0 && participants.length < 2 && (
            <p className="helper" style={{ marginTop: '0.8rem', color: 'var(--primary)' }}>
              {t('participants.needMore', { count: missing })}
            </p>
          )}
        </Card>

        {error && (
          <p style={{ marginTop: '1rem', color: 'var(--destructive)', textAlign: 'center', fontWeight: 600 }}>
            {error}
          </p>
        )}

        <div className="center" style={{ marginTop: '2rem' }}>
          <Button
            variant="primary"
            size="lg"
            icon="shuffle"
            disabled={!canDraw || drawing}
            onClick={launch}
          >
            {drawing ? t('submitting') : t('submit')}
          </Button>
          <p className="helper" style={{ marginTop: '0.8rem' }}>{t('helper')}</p>
        </div>
      </div>

      {drawing && <DrawingOverlay title={t('overlay.title')} subtitle={t('overlay.subtitle')} />}
    </>
  );
}

function DrawingOverlay({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 80,
      background: 'oklch(0.18 0.01 60 / 0.55)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div className="card card-pad center" style={{ borderRadius: '1.8rem', maxWidth: 340 }}>
        <div className="spin-slow" style={{ display: 'inline-block' }}>
          <GiftStack size={150} style={{ margin: '0 auto' }} />
        </div>
        <h3 style={{ fontSize: '1.4rem', marginTop: '1rem' }}>{title}</h3>
        <p className="muted" style={{ margin: '0.4rem 0 0' }}>{subtitle}</p>
      </div>
    </div>
  );
}
