import React from 'react';
import { Logo } from './logo';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { LocaleSwitcher } from '@/components/ui/locale-switcher';

interface AppBarProps {
  locale: string;
}

export async function AppBar({ locale }: AppBarProps) {
  const t = await getTranslations({ locale, namespace: 'Home.nav' });

  return (
    <header className="appbar">
      <div className="container row" style={{ justifyContent: 'space-between', height: 68 }}>
        <Logo />
        <nav className="row landing-nav" style={{ gap: '0.4rem' }}>
          <Link
            href="/#how-it-works"
            className="btn btn-ghost btn-sm"
            style={{ textDecoration: 'none' }}
          >
            {t('howItWorks')}
          </Link>
          <Link
            href="/wishlist/demo"
            className="btn btn-ghost btn-sm"
            style={{ textDecoration: 'none' }}
          >
            {t('myList')}
          </Link>
          <LocaleSwitcher />
          <Link
            href="/create"
            className="btn btn-primary btn-sm"
            style={{ textDecoration: 'none' }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="8" width="18" height="4" rx="1" />
              <path d="M12 8v13" />
              <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
              <path d="M12 8S10.5 3 8 4.5 9.5 8 12 8Zm0 0s1.5-5 4-3.5S14.5 8 12 8Z" />
            </svg>
            {t('create')}
          </Link>
        </nav>
      </div>
    </header>
  );
}
