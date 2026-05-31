import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  pad?: boolean;
  flat?: boolean;
  children: React.ReactNode;
}

export function Card({ pad = true, flat, className = '', children, ...rest }: CardProps) {
  const cls = [
    'card',
    pad ? 'card-pad' : '',
    flat ? 'card-flat' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}
