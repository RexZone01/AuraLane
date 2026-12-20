import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useConfig } from '../hooks/useConfig.js';
import { useSystemStats } from '../hooks/useSystemStats.js';
import { useEcoProfile } from '../hooks/useEcoProfile.js';
import { api } from '../lib/tauriBridge.js';

export function MissionControlWindow() {
  const { config } = useConfig();
  const { stats } = useSystemStats();
  useEcoProfile(config, stats);
  const [windows, setWindows] = useState([]);

  useEffect(() => {
    api.getOpenWindows().then((list) => setWindows(Array.isArray(list) ? list : []));
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') api.closeMissionControl();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      onClick={() => api.closeMissionControl()}
      className="aura-glass w-full h-full flex flex-col p-8 bg-black/55"
    >
      <div className="flex items-center justify-between mb-6" onClick={(e) => e.stopPropagation()}>
        <div>
          <h1 className="text-lg font-semibold text-[var(--aura-text)]">Mission Control</h1>
          <p className="text-xs text-[var(--aura-text-muted)]">
            Kerangka overview jendela (live thumbnail DWM dihubungkan pada Fase 4)
          </p>
        </div>
        <button
          type="button"
          onClick={() => api.closeMissionControl()}
          className="p-2 rounded-xl bg-white/10 hover:bg-[var(--aura-accent)]/20 text-[var(--aura-text)]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div
        className="grid grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {windows.map((win) => (
          <button
            key={win.hwnd}
            type="button"
            onClick={async () => {
              await api.focusWindow(win.hwnd);
              await api.closeMissionControl();
            }}
            className="text-left p-4 rounded-2xl bg-[var(--aura-surface)]/90 border border-[var(--aura-border-muted)] hover:border-[var(--aura-accent)] transition-colors"
          >
            <div className="h-28 rounded-xl mb-3 bg-black/30 border border-white/5 flex items-center justify-center text-[10px] font-mono text-[var(--aura-text-muted)]">
              DWM Thumbnail Slot
            </div>
            <p className="text-sm font-medium truncate text-[var(--aura-text)]">{win.title}</p>
            <p className="text-[11px] font-mono text-[var(--aura-accent)] mt-0.5">
              WS {config.tiling.workspaces[(win.workspaceId || 1) - 1]?.displayName || 'I'} •{' '}
              {win.process}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
