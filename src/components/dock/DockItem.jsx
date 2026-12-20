import React from 'react';
import {
  Folder,
  Globe,
  Search,
  Settings,
  Terminal,
  Code2,
  AppWindow,
} from 'lucide-react';

const ICON_MAP = {
  folder: Folder,
  globe: Globe,
  search: Search,
  settings: Settings,
  terminal: Terminal,
  code: Code2,
};

export function DockItem({ app, size, scale, isRunning, onClick }) {
  const Icon = ICON_MAP[app.icon] || AppWindow;
  const px = Math.round(size * scale);

  return (
    <button
      type="button"
      onClick={() => onClick(app)}
      title={app.name}
      style={{ width: `${px}px`, height: `${px}px` }}
      className="group relative flex items-center justify-center rounded-2xl bg-white/5 hover:bg-[var(--aura-accent)]/20 border border-white/10 hover:border-[var(--aura-accent)]/50 transition-all duration-150 ease-out"
    >
      <Icon
        style={{ width: `${Math.round(px * 0.48)}px`, height: `${Math.round(px * 0.48)}px` }}
        className="text-[var(--aura-text)] group-hover:text-[var(--aura-accent)] transition-colors"
      />
      {isRunning && (
        <span className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-[var(--aura-accent)]" />
      )}
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 absolute -top-8 px-2 py-0.5 text-[10px] rounded-md whitespace-nowrap bg-[#1F1B18]/95 border border-[var(--aura-border-muted)] text-[var(--aura-text)] transition-opacity">
        {app.name}
      </span>
    </button>
  );
}
