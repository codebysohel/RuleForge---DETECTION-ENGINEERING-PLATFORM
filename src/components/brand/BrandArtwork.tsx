import React from 'react';
import './brand.css';

interface BrandArtworkProps {
  variant?: 'mark' | 'lockup' | 'wordmark';
  className?: string;
  tone?: 'light' | 'dark';
  decorative?: boolean;
}

export const BrandArtwork: React.FC<BrandArtworkProps> = ({ variant = 'mark', className = 'h-full w-full', tone, decorative = false }) => (
  <svg viewBox={variant === 'mark' ? '0 0 64 64' : '0 0 270 64'} className={className}
    data-brand-tone={tone} role={decorative ? undefined : 'img'}
    aria-label={decorative ? undefined : 'RuleForge'} aria-hidden={decorative || undefined}>
    {variant !== 'wordmark' && <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M32 4 55 13v16c0 14-9 24-23 31C18 53 9 43 9 29V13L32 4Z" />
      <path d="M21 24h22l-5 7v5l-6 4-6-4v-5l-5-7Zm5 20h12" />
    </g>}
    {variant !== 'mark' && <text x={variant === 'wordmark' ? '0' : '72'} y="42" fill="currentColor" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="32" letterSpacing="-1">RuleForge</text>}
  </svg>
);
