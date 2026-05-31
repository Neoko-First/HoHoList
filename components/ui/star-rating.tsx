'use client';

import { useState } from 'react';
import { Icon } from './icon';

interface StarRatingProps {
  value?: number;
  onChange?: (value: number) => void;
  size?: number;
  readOnly?: boolean;
}

export function StarRating({ value = 0, onChange, size = 26, readOnly }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="row" style={{ gap: '0.15rem' }} role="radiogroup" aria-label="Priorité">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = (hover || value) >= n;
        return (
          <button
            key={n}
            type="button"
            onClick={() => !readOnly && onChange?.(n === value ? 0 : n)}
            onMouseEnter={() => !readOnly && setHover(n)}
            onMouseLeave={() => !readOnly && setHover(0)}
            aria-label={`${n} étoile${n > 1 ? 's' : ''}`}
            style={{
              border: 'none',
              background: 'transparent',
              padding: 0,
              cursor: readOnly ? 'default' : 'pointer',
              color: active ? 'var(--accent)' : 'oklch(0.85 0.01 85)',
              transition: 'transform 120ms, color 120ms',
              transform: active && !readOnly ? 'scale(1.1)' : 'none',
            }}
          >
            <Icon
              name="star"
              size={size}
              fill={active ? 'var(--accent)' : 'none'}
              stroke={2}
            />
          </button>
        );
      })}
    </div>
  );
}
