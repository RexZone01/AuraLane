import React from 'react';
import { Toggle } from '../../ui/Toggle.jsx';
import { SliderField } from '../../ui/SliderField.jsx';

export function NotchTab({ config, updateConfig }) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <Toggle
          label="Dynamic Notch Aktif"
          description="Tampilkan Floating Notch always-on di bagian atas layar."
          checked={config.modules.notch}
          onChange={(v) => updateConfig({ modules: { notch: v } })}
        />
        <Toggle
          label="Hover to Expand"
          description="Otomatis melebar menjadi Control Center saat kursor mengarah ke Notch."
          checked={config.notch.hoverToExpand}
          onChange={(v) => updateConfig({ notch: { hoverToExpand: v } })}
        />
        <Toggle
          label="Mode Stealth"
          description="Redupkan Notch saat idle dan muncul penuh saat di-hover."
          checked={config.notch.stealthMode}
          onChange={(v) => updateConfig({ notch: { stealthMode: v } })}
        />
        <Toggle
          label="Indikator Workspace Romawi"
          description="Tampilkan pill I–V di sisi kiri Notch."
          checked={config.notch.showWorkspacePills}
          onChange={(v) => updateConfig({ notch: { showWorkspacePills: v } })}
        />
        <Toggle
          label="Mini CPU / Baterai"
          description="Tampilkan beban CPU ringkas di sisi kanan Notch."
          checked={config.notch.showStatsMini}
          onChange={(v) => updateConfig({ notch: { showStatsMini: v } })}
        />
      </div>

      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <SliderField
          label="Lebar Compact"
          value={config.notch.compactWidth}
          min={260}
          max={520}
          step={10}
          unit="px"
          onChange={(v) => updateConfig({ notch: { compactWidth: v } })}
        />
        <SliderField
          label="Lebar Expanded"
          value={config.notch.expandedWidth}
          min={440}
          max={680}
          step={10}
          unit="px"
          onChange={(v) => updateConfig({ notch: { expandedWidth: v } })}
        />
      </div>
    </div>
  );
}
