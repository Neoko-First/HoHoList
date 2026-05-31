import React from 'react';

const AVA_COLORS = [
  'var(--primary)', 'var(--secondary)', 'var(--chart-4)',
  'var(--chart-5)', 'var(--accent)', 'var(--primary-hover)',
];

function avatarColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = ((h * 31 + name.charCodeAt(i)) >>> 0);
  return AVA_COLORS[h % AVA_COLORS.length];
}

function initials(name: string): string {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase() || '?';
}

interface AvatarProps {
  name: string;
  size?: number;
  color?: string;
}

export function Avatar({ name, size = 40, color }: AvatarProps) {
  const c = color ?? avatarColor(name);
  const dark = c === 'var(--accent)';
  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: c,
        color: dark ? 'var(--accent-foreground)' : '#fff',
      }}
      title={name}
    >
      {initials(name)}
    </span>
  );
}
