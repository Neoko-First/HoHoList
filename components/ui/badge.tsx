import React from 'react';
import { Icon } from './icon';

type IconName = React.ComponentProps<typeof Icon>['name'];

interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'soft-red' | 'soft-green' | '';
  icon?: IconName;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export function Badge({ variant = '', icon, children, style, className }: BadgeProps) {
  const cls = ['badge', variant ? `badge-${variant}` : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={cls} style={style}>
      {icon && <Icon name={icon} size={13} stroke={2.4} />}
      {children}
    </span>
  );
}
