import React from 'react';

export function SliderField({ label, value, min, max, step = 1, unit = '', onChange }) {
  return (
    <div className="py-2">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-[var(--aura-text)]">{label}</span>
        <span className="text-xs font-mono text-[var(--aura-accent)]">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--aura-accent)] cursor-pointer h-1.5 rounded-lg bg-white/10"
      />
    </div>
  );
}
