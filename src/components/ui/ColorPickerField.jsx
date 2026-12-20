import React from 'react';

export function ColorPickerField({ label, value, placeholder = '', onChange }) {
  const safeColor = /^#[0-9a-fA-F]{6}$/.test(value) ? value : '#F2C14E';

  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-xs text-[var(--aura-text)]">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={safeColor}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="w-7 h-7 rounded cursor-pointer border border-[var(--aura-border-muted)] bg-transparent p-0"
        />
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-28 px-2 py-1 text-xs rounded-md font-mono bg-black/25 border border-[var(--aura-border-muted)] text-[var(--aura-text)] focus:outline-none focus:border-[var(--aura-accent)]"
        />
      </div>
    </div>
  );
}
