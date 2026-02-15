'use client';

import { ESI_COLORS, ESI_DESCRIPTIONS } from '@/lib/constants';
import type { ESILevel } from '@/lib/types';

interface ESIBadgeProps {
  level: ESILevel;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  confidence?: number;
}

export function ESIBadge({ level, size = 'md', animated = false, confidence }: ESIBadgeProps) {
  const colors = ESI_COLORS[level];
  const description = ESI_DESCRIPTIONS[level];

  const sizeClasses = {
    sm: 'text-xs px-2 py-1 text-center',
    md: 'text-sm px-3 py-2 text-center',
    lg: 'text-base px-4 py-3 text-center',
  };

  const animationClass = animated && level === 1 ? 'animate-urgency-pulse' : '';

  return (
    <div
      className={`
        inline-flex flex-col items-center justify-center
        rounded-xl font-bold shadow-sm hover:scale-105 transition-transform duration-200 ${sizeClasses[size]}
        ${colors.bg} ${colors.text}
        ${animationClass}
      `}
      title={description}
    >
      <div className="font-bold">ESI {level}</div>
      {confidence !== undefined && (
        <div className={`text-xs ${size === 'lg' ? 'mt-1' : ''}`}>
          {Math.round(confidence * 100)}%
        </div>
      )}
    </div>
  );
}

export function ESILevelIndicator({ level }: { level: ESILevel }) {
  const colors = ESI_COLORS[level];
  return (
    <div className={`w-full h-2 ${colors.bg} rounded-full`}></div>
  );
}
