import React from 'react';

interface SvgProps {
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

export function Snowman({ size = 140, style, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 120 150"
      style={style}
      className={className}
      fill="none"
    >
      <ellipse cx="60" cy="142" rx="40" ry="6" fill="#000" opacity="0.08" />
      <circle cx="60" cy="108" r="32" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
      <circle cx="60" cy="62" r="24" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
      <circle cx="60" cy="98" r="2.6" fill="#2a2a2a" />
      <circle cx="60" cy="110" r="2.6" fill="#2a2a2a" />
      <circle cx="60" cy="122" r="2.6" fill="#2a2a2a" />
      <path
        d="M40 78 q20 10 40 0 l0 8 q-20 10 -40 0 Z"
        fill="var(--secondary)"
        stroke="#2a2a2a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M62 86 l8 22 -10 0 -4 -20 Z"
        fill="var(--secondary)"
        stroke="#2a2a2a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M30 100 l-20 -8 m6 -5 l-6 5 6 7"
        stroke="#7a4a25"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M90 100 l20 -8 m-6 -5 l6 5 -6 7"
        stroke="#7a4a25"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="53" cy="58" r="2.8" fill="#2a2a2a" />
      <circle cx="67" cy="58" r="2.8" fill="#2a2a2a" />
      <path
        d="M60 63 l14 4 -14 3 Z"
        fill="var(--accent)"
        stroke="#2a2a2a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M51 70 q9 6 18 0" stroke="#2a2a2a" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M44 44 q16 -8 32 0 l-3 -22 -26 0 Z"
        fill="var(--primary)"
        stroke="#2a2a2a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="42" y="40" width="36" height="7" rx="3" fill="#2a2a2a" />
      <circle cx="60" cy="20" r="5" fill="#fff" stroke="#2a2a2a" strokeWidth="2.5" />
    </svg>
  );
}

export function GiftStack({ size = 150, style, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 150 150"
      style={style}
      className={className}
      fill="none"
    >
      <ellipse cx="75" cy="142" rx="55" ry="7" fill="#000" opacity="0.08" />
      <rect x="22" y="78" width="62" height="58" rx="6" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="3" />
      <rect x="48" y="78" width="10" height="58" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="3" />
      <rect x="18" y="68" width="70" height="16" rx="5" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="3" />
      <rect x="46" y="68" width="14" height="16" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="3" />
      <path
        d="M53 68 q-14 -18 -2 -20 q8 0 2 20 q14 -18 2 -20 q-8 0 -2 20"
        fill="var(--accent)"
        stroke="#2a2a2a"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="84" y="92" width="48" height="44" rx="6" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="3" />
      <rect x="103" y="92" width="9" height="44" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
      <rect x="80" y="84" width="56" height="13" rx="5" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="3" />
      <rect x="101" y="84" width="13" height="13" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
      <path
        d="M107 84 q-11 -14 -1.5 -16 q6 0 1.5 16 q11 -14 1.5 -16 q-6 0 -1.5 16"
        fill="#fff"
        stroke="#2a2a2a"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TreeMini({ size = 60, style, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      style={style}
      className={className}
      fill="none"
    >
      <path
        d="M30 6 L44 26 L36 26 L48 44 L12 44 L24 26 L16 26 Z"
        fill="var(--secondary)"
        stroke="#2a2a2a"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="26" y="44" width="8" height="9" fill="#7a4a25" stroke="#2a2a2a" strokeWidth="2.4" />
      <circle cx="30" cy="22" r="2.4" fill="var(--primary)" />
      <circle cx="24" cy="34" r="2.4" fill="var(--accent)" />
      <circle cx="37" cy="36" r="2.4" fill="var(--primary)" />
      <path
        d="M30 4 l1.6 3.4 3.4.4-2.6 2.4.7 3.4L30 12.4 26.9 14l.7-3.4L25 8.2l3.4-.4Z"
        fill="var(--accent)"
        stroke="#2a2a2a"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BaubleProps extends SvgProps {
  color?: string;
}

export function Bauble({ size = 54, color = 'var(--primary)', style, className }: BaubleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 54 54"
      style={style}
      className={className}
      fill="none"
    >
      <path d="M27 10 v-5" stroke="#2a2a2a" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="23" y="6" width="8" height="6" rx="2" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="2.2" />
      <circle cx="27" cy="32" r="18" fill={color} stroke="#2a2a2a" strokeWidth="3" />
      <path d="M11 28 q16 8 32 0" stroke="#2a2a2a" strokeWidth="2" opacity="0.45" fill="none" />
      <ellipse cx="20" cy="25" rx="4" ry="6" fill="#fff" opacity="0.45" />
    </svg>
  );
}

export function SantaHat({ size = 70, style, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      style={style}
      className={className}
      fill="none"
    >
      <path
        d="M14 56 q4 -44 52 -28 q-18 6 -28 28 Z"
        fill="var(--primary)"
        stroke="#2a2a2a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="10" y="52" width="52" height="12" rx="6" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
      <circle cx="66" cy="26" r="9" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
    </svg>
  );
}

interface RevealGiftProps extends SvgProps {
  open?: boolean;
}

export function RevealGift({ open = false, size = 230, style, className }: RevealGiftProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 230 230"
      fill="none"
      style={{ overflow: 'visible', ...style }}
      className={className}
    >
      <ellipse cx="115" cy="214" rx="78" ry="11" fill="#000" opacity="0.10" />
      <rect x="50" y="98" width="130" height="108" rx="10" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="4" />
      <rect x="104" y="98" width="22" height="108" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="4" />
      {open && (
        <g style={{ animation: 'burst 500ms ease-out both' }}>
          <path d="M115 96 V40" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
          <path d="M88 100 L58 56" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <path d="M142 100 L172 56" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
      <g
        style={
          open
            ? {
                animation: 'lid-off 700ms cubic-bezier(0.3,0.9,0.4,1) forwards',
                transformOrigin: '115px 90px',
              }
            : {}
        }
      >
        <rect x="40" y="74" width="150" height="30" rx="9" fill="var(--primary)" stroke="#2a2a2a" strokeWidth="4" />
        <rect x="104" y="74" width="22" height="30" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="4" />
        <path
          d="M115 74 q-26 -34 -4 -40 q14 2 4 40 q26 -34 4 -40 q-14 2 -4 40"
          fill="var(--accent)"
          stroke="#2a2a2a"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

interface ProductThumbProps extends SvgProps {
  kind?: 'gift' | 'mug' | 'book' | 'candle' | 'socks' | 'plant';
}

export function ProductThumb({ kind = 'gift', style }: ProductThumbProps) {
  const palettes: Record<string, [string, string]> = {
    gift: ['var(--primary)', 'var(--accent)'],
    mug: ['var(--secondary)', '#fff'],
    book: ['var(--chart-4)', 'var(--accent)'],
    candle: ['var(--accent)', 'var(--primary)'],
    socks: ['var(--chart-5)', '#fff'],
    plant: ['var(--secondary)', 'var(--accent)'],
  };
  const [a, b] = palettes[kind] ?? palettes.gift;

  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '1 / 1',
        borderRadius: '1rem 1rem 0 0',
        background: `radial-gradient(circle at 30% 28%, ${b}, ${a})`,
        borderBottom: '2.5px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 8,
          left: 10,
          fontSize: '0.6rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.8)',
          fontWeight: 700,
        }}
      >
        Visuel
      </span>
      {kind === 'mug' && (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect x="14" y="18" width="28" height="30" rx="6" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
          <path d="M42 24 h7 a6 6 0 0 1 0 14 h-7" stroke="#2a2a2a" strokeWidth="3" fill="none" />
          <path d="M22 12 v-5 M30 12 v-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {kind === 'book' && (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <path d="M12 14 q12 -5 20 0 v36 q-8 -5 -20 0 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M52 14 q-12 -5 -20 0 v36 q8 -5 20 0 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      )}
      {kind === 'candle' && (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect x="22" y="22" width="20" height="30" rx="5" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
          <path d="M32 22 v-6" stroke="#2a2a2a" strokeWidth="2.5" />
          <path d="M32 8 q5 4 0 8 q-5 -4 0 -8" fill="var(--accent)" stroke="#2a2a2a" strokeWidth="2" />
        </svg>
      )}
      {kind === 'socks' && (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <path d="M26 12 v22 l-10 12 a8 8 0 0 0 12 8 l12 -14 V12 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 20 h14" stroke="#2a2a2a" strokeWidth="3" />
        </svg>
      )}
      {kind === 'plant' && (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <path d="M20 50 h24 l-3 -14 H23 Z" fill="#fff" stroke="#2a2a2a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 36 q-12 -2 -10 -16 q10 0 10 16 q12 -2 10 -16 q-10 0 -10 16" fill="var(--secondary)" stroke="#2a2a2a" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      )}
      {kind === 'gift' && (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect x="16" y="30" width="32" height="22" rx="4" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
          <rect x="14" y="24" width="36" height="10" rx="3" fill="#fff" stroke="#2a2a2a" strokeWidth="3" />
          <path d="M32 24 V52 M32 24 q-9 -12 -2 -14 q5 1 2 14 q9 -12 2 -14 q-5 1 -2 14" stroke="#2a2a2a" strokeWidth="3" fill="none" />
        </svg>
      )}
    </div>
  );
}
