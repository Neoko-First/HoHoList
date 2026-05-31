import React from 'react';
import { Logo } from './logo';
import { Link } from '@/i18n/navigation';
import { TreeMini } from '@/components/illustrations';
import { getTranslations } from 'next-intl/server';

interface FooterProps {
  locale: string;
}

export async function Footer({ locale }: FooterProps) {
  const t = await getTranslations({ locale, namespace: 'Home.footer' });

  return (
    <footer
      style={{
        borderTop: '2.5px solid var(--border)',
        marginTop: '3rem',
        background: 'var(--secondary-soft)',
      }}
    >
      <div className="container" style={{ padding: '2rem 1.25rem' }}>
        <div className="footer-grid">
          <div>
            <Logo />
            <p
              className="muted"
              style={{ maxWidth: '32ch', marginTop: '0.6rem', fontSize: '0.9rem' }}
            >
              {t('tagline')}
            </p>
          </div>
          <div className="footer-links">
            <strong style={{ fontFamily: 'var(--font-display)' }}>{t('product')}</strong>
            <Link href="/create" className="tlink">
              {t('createGroup')}
            </Link>
            <Link href="/draw/demo" className="tlink">
              {t('drawDemo')}
            </Link>
            <Link href="/wishlist/demo" className="tlink">
              {t('myWishlist')}
            </Link>
          </div>
          <div className="footer-links">
            <strong style={{ fontFamily: 'var(--font-display)' }}>{t('about')}</strong>
            <a href="#" className="tlink">
              {t('privacy')}
            </a>
            <a href="#" className="tlink">
              {t('terms')}
            </a>
            <a href="#" className="tlink">
              {t('contact')}
            </a>
          </div>
        </div>
        <div className="hr-dot" style={{ margin: '1.5rem 0 1rem' }}>
          <TreeMini size={32} />
        </div>
        <p className="muted center" style={{ fontSize: '0.82rem', margin: 0 }}>
          {t('copyright')}
        </p>
      </div>
    </footer>
  );
}
