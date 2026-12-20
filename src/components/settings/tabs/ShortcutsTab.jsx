import React from 'react';
import { ShortcutRecorder } from '../../ui/ShortcutRecorder.jsx';

const SHORTCUT_LABELS = [
  ['openSettings', 'Buka Pengaturan AuraLane'],
  ['missionControl', 'Mission Control (Overview)'],
  ['togglePause', 'Pause / Resume Tiling & Guard'],
  ['reloadConfig', 'Reload Konfigurasi'],
  ['toggleFloating', 'Toggle Floating Jendela'],
  ['toggleFullscreen', 'Toggle Fullscreen Jendela'],
  ['toggleTilingDirection', 'Ubah Arah Split BSP'],
  ['closeFocused', 'Tutup Jendela Aktif'],
  ['focusLeft', 'Fokus Kiri'],
  ['focusRight', 'Fokus Kanan'],
  ['focusUp', 'Fokus Atas'],
  ['focusDown', 'Fokus Bawah'],
  ['swapMonitor', 'Swap / Pindah Monitor'],
];

export function ShortcutsTab({ config, updateConfig }) {
  return (
    <div className="space-y-3">
      <div className="px-3.5 py-2.5 rounded-xl text-xs border border-[var(--aura-accent)]/35 bg-[var(--aura-accent)]/10 text-[var(--aura-text)]">
        <strong className="text-[var(--aura-accent)]">Alt + Space</strong> dikunci agar tetap
        bebas untuk <strong>Flow Launcher</strong>.
      </div>
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        {SHORTCUT_LABELS.map(([key, label]) => (
          <ShortcutRecorder
            key={key}
            label={label}
            value={config.shortcuts[key]}
            onChange={(combo) => updateConfig({ shortcuts: { [key]: combo } })}
          />
        ))}
      </div>
    </div>
  );
}
