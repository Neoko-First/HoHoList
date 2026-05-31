'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useTransition } from 'react';

const LOCALES = [
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
];

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: string) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div
      role="group"
      aria-label="Langue"
      style={{
        display: 'inline-flex',
        border: '2.5px solid var(--border)',
        borderRadius: 999,
        overflow: 'hidden',
        boxShadow: 'var(--shadow-pop-sm)',
        opacity: isPending ? 0.6 : 1,
        transition: 'opacity 150ms',
      }}
    >
      {LOCALES.map(({ code, label, flag }) => {
        const active = code === locale;
        return (
          <button
            key={code}
            onClick={() => switchTo(code)}
            disabled={isPending}
            aria-pressed={active}
            aria-label={`Passer en ${code === 'fr' ? 'français' : 'anglais'}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.78rem',
              padding: '0.3rem 0.65rem',
              border: 'none',
              borderRight: code === 'fr' ? '2px solid var(--border)' : 'none',
              background: active ? 'var(--primary)' : 'var(--card)',
              color: active ? '#fff' : 'var(--muted-foreground)',
              cursor: active ? 'default' : 'pointer',
              transition: 'background 140ms, color 140ms',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              lineHeight: 1,
            }}
          >
            <span aria-hidden="true">{flag}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
