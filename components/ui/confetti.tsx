'use client';

import React from 'react';

interface ConfettiProps {
  count?: number;
  run: boolean;
}

const COLORS = [
  'var(--primary)',
  'var(--secondary)',
  'var(--accent)',
  'var(--chart-4)',
  'var(--chart-5)',
];

export function Confetti({ count = 80, run }: ConfettiProps) {
  if (!run) return null;

  const pieces = Array.from({ length: count }, (_, i) => {
    const left = (i * 1.618033) % 100;
    const dur = 2.4 + (i % 7) * 0.31;
    const delay = (i % 5) * 0.14;
    const c = COLORS[i % COLORS.length];
    const round = i % 3 === 0;
    const w = 8 + (i % 5) * 1.6;

    return (
      <span
        key={i}
        className="confetti-piece"
        style={{
          left: `${left}vw`,
          width: w,
          height: round ? w : w * 1.4,
          background: c,
          borderRadius: round ? '999px' : '2px',
          animation: `confetti-fall ${dur}s linear ${delay}s forwards`,
        }}
      />
    );
  });

  return <div aria-hidden="true">{pieces}</div>;
}
