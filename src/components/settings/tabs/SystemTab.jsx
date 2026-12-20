import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Toggle } from '../../ui/Toggle.jsx';
import { api } from '../../../lib/tauriBridge.js';

export function SystemTab({ config, updateConfig, resetConfig }) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-medium text-[var(--aura-text)]">Eco Mode (Profil Laptop)</p>
            <p className="text-xs text-[var(--aura-text-muted)]">
              Matikan blur berat otomatis saat baterai menipis atau di ASUS X415MA.
            </p>
          </div>
          <select
            value={config.performance.ecoMode}
            onChange={(e) => updateConfig({ performance: { ecoMode: e.target.value } })}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-black/30 border border-[var(--aura-border-muted)] text-[var(--aura-text)]"
          >
            <option value="auto">Otomatis</option>
            <option value="on">Selalu Aktif (Hemat)</option>
            <option value="off">Mati (Smooth)</option>
          </select>
        </div>

        <Toggle
          label="Jalankan saat Windows Startup"
          description="Gantikan entri Task Scheduler lama jika ingin lewat Tauri Autostart."
          checked={config.performance.autoStart}
          onChange={(v) => updateConfig({ performance: { autoStart: v } })}
        />
      </div>

      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <p className="text-[11px] uppercase tracking-wider text-[var(--aura-text-muted)] mb-1">
          Modul Eksperimental (Fase 4)
        </p>
        <Toggle
          label="Mission Control (DWM Live Preview)"
          badge="Beta"
          description="Overview seluruh jendela terbuka via Alt+Shift+Tab."
          checked={config.modules.missionControl}
          onChange={(v) => updateConfig({ modules: { missionControl: v } })}
        />
        <Toggle
          label="Gestur Touchpad Presisi (WM_INPUT)"
          badge="Fase 4"
          description="Masih kerangka; nonaktif default agar tidak bentrok gestur Windows."
          checked={config.modules.touchpadGestures}
          onChange={(v) => updateConfig({ modules: { touchpadGestures: v } })}
        />
        <Toggle
          label="Animasi Genie 120Hz"
          badge="Fase 4"
          description="Placeholder efek minimize ala macOS."
          checked={config.modules.genie120Hz}
          onChange={(v) => updateConfig({ modules: { genie120Hz: v } })}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => api.restoreTaskbar()}
          className="px-3 py-2 rounded-lg text-xs border border-[var(--aura-border-muted)] text-[var(--aura-text)] hover:border-[var(--aura-accent)]"
        >
          Pulihkan Taskbar Windows Sekarang
        </button>
        <button
          type="button"
          onClick={() => resetConfig()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs border border-[var(--aura-danger)]/50 text-[var(--aura-danger)] hover:bg-[var(--aura-danger)]/10"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Konfigurasi
        </button>
      </div>
    </div>
  );
}
