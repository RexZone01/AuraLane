import React from 'react';
import { BatteryCharging, Battery, Pause } from 'lucide-react';
import { RezeDaisyIcon } from '../ui/Icons.jsx';

export function NotchCompact({ config, stats, media, guardState, clockText, onWorkspaceClick }) {
  const workspaces = config?.tiling?.workspaces?.slice(0, 5) || [];
  const activeWs = guardState?.activeWorkspace || 1;

  return (
    <div className="flex items-center justify-between w-full h-full px-3 gap-2">
      {/* Kiri: Workspaces Romawi + status Pause */}
      <div className="flex items-center gap-1 min-w-0">
        {config?.notch?.showWorkspacePills &&
          workspaces.map((ws) => (
            <button
              key={ws.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onWorkspaceClick(ws.id);
              }}
              className={`h-5 min-w-5 px-1 rounded text-[10px] font-semibold transition-colors ${
                activeWs === ws.id
                  ? 'text-[var(--aura-accent)] bg-[var(--aura-accent)]/20 border border-[var(--aura-accent)]/60'
                  : 'text-[var(--aura-text-muted)] hover:text-[var(--aura-text)]'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {ws.displayName}
            </button>
          ))}

        {guardState?.tilingPaused && (
          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-mono rounded bg-[var(--aura-danger)]/20 text-[var(--aura-danger)]">
            <Pause className="w-2.5 h-2.5" />
          </span>
        )}
      </div>

      {/* Tengah: Daisy + Jam */}
      <div className="flex items-center gap-1.5 shrink-0">
        <RezeDaisyIcon className="w-3.5 h-3.5" />
        <span className="text-[11px] font-mono font-medium tracking-wide text-[var(--notch-text)]">
          {clockText}
        </span>
      </div>

      {/* Kanan: Mini Media / Baterai */}
      <div className="flex items-center gap-2 shrink-0 text-[10px] font-mono text-[var(--aura-text-muted)]">
        {config?.notch?.showStatsMini && <span>{Math.round(stats.cpuUsage)}%</span>}
        <span
          className={`inline-flex items-center gap-0.5 ${
            stats.isCharging ? 'text-[var(--aura-accent)]' : ''
          }`}
        >
          {stats.isCharging ? (
            <BatteryCharging className="w-3.5 h-3.5" />
          ) : (
            <Battery className="w-3.5 h-3.5" />
          )}
          {Math.round(stats.batteryPercent)}%
        </span>
        {media?.isPlaying && (
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--aura-accent)] animate-pulse" />
        )}
      </div>
    </div>
  );
}
