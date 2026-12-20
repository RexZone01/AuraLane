import React from 'react';

export function Toggle({ label, description, checked, onChange, badge }) {
  return (
    <label className="flex items-center justify-between gap-4 py-2.5 cursor-pointer group">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[var(--aura-text)]">{label}</span>
          {badge && (
            <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded border border-[var(--aura-accent)]/40 text-[var(--aura-accent)] bg-[var(--aura-accent)]/10">
              {badge}
            </span>
          )}
        </div>
        {description && (
          <p className="text-xs text-[var(--aura-text-muted)] mt-0.5">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative shrink-0 w-10 h-5.5 rounded-full transition-colors duration-200 border ${
          checked
            ? 'bg-[var(--aura-accent)] border-[var(--aura-accent)]'
            : 'bg-white/5 border-[var(--aura-border-muted)]'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full transition-transform duration-200 ${
            checked ? 'translate-x-4.5 bg-[#1F1B18]' : 'translate-x-0 bg-[var(--aura-text-muted)]'
          }`}
        />
      </button>
    </label>
  );
}
