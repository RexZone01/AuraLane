import React from 'react';

/**
 * Ikon bunga aster (Reze Sunflower signature emblem).
 */
export function RezeDaisyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="5.2" r="2.5" fill="var(--aura-text)" />
      <circle cx="12" cy="18.8" r="2.5" fill="var(--aura-text)" />
      <circle cx="5.2" cy="12" r="2.5" fill="var(--aura-text)" />
      <circle cx="18.8" cy="12" r="2.5" fill="var(--aura-text)" />
      <circle cx="7.2" cy="7.2" r="2.3" fill="var(--aura-text)" />
      <circle cx="16.8" cy="7.2" r="2.3" fill="var(--aura-text)" />
      <circle cx="7.2" cy="16.8" r="2.3" fill="var(--aura-text)" />
      <circle cx="16.8" cy="16.8" r="2.3" fill="var(--aura-text)" />
      <circle cx="12" cy="12" r="3.4" fill="var(--aura-accent)" />
    </svg>
  );
}
