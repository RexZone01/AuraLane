import React from 'react';
import { Toggle } from '../../ui/Toggle.jsx';
import { SliderField } from '../../ui/SliderField.jsx';
import { ColorPickerField } from '../../ui/ColorPickerField.jsx';

export function TilingTab({ config, updateConfig }) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <Toggle
          label="Auto-Tiling BSP (Hyprland / GlazeWM style)"
          description="Otomatis membagi ruang layar untuk jendela baru."
          checked={config.modules.autoTiling}
          onChange={(v) =>
            updateConfig({
              modules: { autoTiling: v },
              tiling: { enabled: v },
            })
          }
        />
        <Toggle
          label="Focus Follows Cursor"
          description="Arahkan kursor untuk memindah fokus jendela."
          checked={config.tiling.focusFollowsCursor}
          onChange={(v) => updateConfig({ tiling: { focusFollowsCursor: v } })}
        />
        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs text-[var(--aura-text)]">Algoritma Layout</span>
          <select
            value={config.tiling.algorithm}
            onChange={(e) => updateConfig({ tiling: { algorithm: e.target.value } })}
            className="px-2.5 py-1.5 rounded-lg text-xs bg-black/30 border border-[var(--aura-border-muted)] text-[var(--aura-text)]"
          >
            <option value="bsp">BSP (Binary Tree)</option>
            <option value="dwindle">Dwindle Spiral</option>
            <option value="master-stack">Master + Stack</option>
          </select>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <SliderField
          label="Inner Gap (antar jendela)"
          value={config.tiling.innerGap}
          min={0}
          max={24}
          unit="px"
          onChange={(v) => updateConfig({ tiling: { innerGap: v } })}
        />
        <SliderField
          label="Outer Gap Atas (ruang Notch)"
          value={config.tiling.outerGap.top}
          min={0}
          max={84}
          unit="px"
          onChange={(v) => updateConfig({ tiling: { outerGap: { top: v } } })}
        />
        <SliderField
          label="Outer Gap Bawah (ruang Dock)"
          value={config.tiling.outerGap.bottom}
          min={0}
          max={110}
          unit="px"
          onChange={(v) => updateConfig({ tiling: { outerGap: { bottom: v } } })}
        />
        <div className="pt-2 border-t border-white/5 mt-2">
          <ColorPickerField
            label="Border Jendela Aktif"
            value={config.tiling.activeBorderColor}
            onChange={(v) => updateConfig({ tiling: { activeBorderColor: v } })}
          />
          <ColorPickerField
            label="Border Jendela Non-Aktif"
            value={config.tiling.inactiveBorderColor}
            onChange={(v) => updateConfig({ tiling: { inactiveBorderColor: v } })}
          />
        </div>
      </div>
    </div>
  );
}
