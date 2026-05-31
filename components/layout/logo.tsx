import React from 'react';
import { SantaHat } from '@/components/illustrations';
import { Link } from '@/i18n/navigation';

export function Logo() {
  return (
    <Link href="/" style={{ textDecoration: 'none' }}>
      <div className="row" style={{ gap: '0.55rem', cursor: 'pointer' }}>
        <span style={{ position: 'relative', display: 'inline-flex' }}>
          <SantaHat size={40} />
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.45rem',
            letterSpacing: '-0.02em',
            color: 'var(--foreground)',
          }}
        >
          HoHo<span style={{ color: 'var(--primary)' }}>List</span>
        </span>
      </div>
    </Link>
  );
}
