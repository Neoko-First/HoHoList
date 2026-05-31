import React from 'react';
import { Icon } from './icon';

interface AdSlotProps {
  width?: number;
  height?: number;
  label?: string;
  note?: string;
}

export function AdSlot({ width = 728, height = 90, label = 'Publicité', note }: AdSlotProps) {
  return (
    <div className="ad-zone" style={{ width: '100%' }}>
      <span className="ad-label">{label}</span>
      <div
        className="ad-slot"
        style={{
          width: '100%',
          maxWidth: width,
          height,
          margin: '0 auto',
        }}
      >
        <Icon name="sparkles" size={16} />
        <span>
          Emplacement publicitaire&nbsp;· {note ?? `${width}×${height}`}
        </span>
      </div>
    </div>
  );
}
