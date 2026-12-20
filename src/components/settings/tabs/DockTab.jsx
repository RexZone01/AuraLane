import React from 'react';
import { Toggle } from '../../ui/Toggle.jsx';
import { SliderField } from '../../ui/SliderField.jsx';
import { api } from '../../../lib/tauriBridge.js';

export function DockTab({ config, updateConfig }) {
  const handleTaskbarToggle = async (enabled) => {
    await updateConfig({ modules: { autoHideTaskbar: enabled } });
    await api.setTaskbarAutoHide(enabled);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <Toggle
          label="Liquid Dock Aktif"
          description="Dock macOS-style mengambang di bawah layar."
          checked={config.modules.dock}
          onChange={(v) => updateConfig({ modules: { dock: v } })}
        />
        <Toggle
          label="Auto-Hide Taskbar Windows"
          description="Sembunyikan taskbar Windows saat AuraLane jalan (otomatis dikembalikan saat keluar)."
          checked={config.modules.autoHideTaskbar}
          onChange={handleTaskbarToggle}
        />
        <Toggle
          label="Indikator Aplikasi Aktif"
          description="Tampilkan titik emas kecil di bawah ikon yang sedang berjalan."
          checked={config.dock.showRunningIndicators}
          onChange={(v) => updateConfig({ dock: { showRunningIndicators: v } })}
        />
        <Toggle
          label="Mode Stealth Dock"
          description="Buat Dock transparan tipis saat tidak disentuh."
          checked={config.dock.stealthMode}
          onChange={(v) => updateConfig({ dock: { stealthMode: v } })}
        />
      </div>

      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <SliderField
          label="Ukuran Ikon"
          value={config.dock.iconSize}
          min={34}
          max={64}
          unit="px"
          onChange={(v) => updateConfig({ dock: { iconSize: v } })}
        />
        <SliderField
          label="Magnification Hover"
          value={config.dock.magnification}
          min={1.0}
          max={1.7}
          step={0.04}
          unit="x"
          onChange={(v) => updateConfig({ dock: { magnification: v } })}
        />
      </div>
    </div>
  );
}
