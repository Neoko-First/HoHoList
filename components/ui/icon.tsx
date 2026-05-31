import React from 'react';

type IconName =
  | 'plus' | 'x' | 'check' | 'gift' | 'calendar' | 'users' | 'euro'
  | 'star' | 'sparkles' | 'share' | 'heart' | 'copy' | 'chevronRight'
  | 'chevronDown' | 'arrowRight' | 'arrowLeft' | 'trash' | 'link'
  | 'bell' | 'lock' | 'mail' | 'shuffle' | 'menu' | 'eye' | 'clock'
  | 'pencil';

interface IconProps {
  name: IconName;
  size?: number;
  stroke?: number;
  fill?: string;
  style?: React.CSSProperties;
  className?: string;
}

const paths: Record<IconName, React.ReactNode> = {
  plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  x: <><path d="M18 6 6 18"/><path d="M6 6l12 12"/></>,
  check: <path d="M20 6 9 17l-5-5"/>,
  gift: <><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M12 8S10.5 3 8 4.5 9.5 8 12 8Zm0 0s1.5-5 4-3.5S14.5 8 12 8Z"/></>,
  calendar: <><rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18"/><path d="M8 2.5v4M16 2.5v4"/></>,
  users: <><circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16.5 5.3a3.2 3.2 0 0 1 0 5.4"/><path d="M16 14.2A6 6 0 0 1 21 20"/></>,
  euro: <><path d="M16 6.5A6 6 0 1 0 16 17.5"/><path d="M4 10.5h9M4 13.5h7"/></>,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9 6.7 19.7l1-5.8-4.2-4.1 5.9-.9Z"/>,
  sparkles: <><path d="M12 3l1.6 4.2L18 9l-4.4 1.8L12 15l-1.6-4.2L6 9l4.4-1.8Z"/><path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/></>,
  share: <><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8 15.7 6.4M8.3 13.2l7.4 4.4"/></>,
  heart: <path d="M12 20s-7-4.6-7-9.4A3.9 3.9 0 0 1 12 7.5 3.9 3.9 0 0 1 19 10.6C19 15.4 12 20 12 20Z"/>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>,
  chevronRight: <path d="M9 5l7 7-7 7"/>,
  chevronDown: <path d="M5 9l7 7 7-7"/>,
  arrowRight: <><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></>,
  arrowLeft: <><path d="M19 12H5"/><path d="M11 5l-7 7 7 7"/></>,
  trash: <><path d="M4 7h16"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></>,
  link: <><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></>,
  bell: <><path d="M18 9a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6 8.5-6"/></>,
  shuffle: <><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  pencil: <><path d="M16.5 4.5l3 3L8 19l-4 1 1-4Z"/></>,
};

export function Icon({ name, size = 22, stroke = 2, fill = 'none', style, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: 'none', display: 'block', ...style }}
      className={className}
    >
      {paths[name] ?? null}
    </svg>
  );
}
