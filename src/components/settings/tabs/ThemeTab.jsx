import React, { useRef } from 'react';
import { Download, Upload } from 'lucide-react';
import { THEME_PRESETS } from '../../../lib/themes.js';
import { exportConfigJson, importConfigJson } from '../../../lib/storage.js';
import { ColorPickerField } from '../../ui/ColorPickerField.jsx';
import { SliderField } from '../../ui/SliderField.jsx';

export function ThemeTab({ config, updateConfig }) {
  const fileRef = useRef(null);

  const applyPreset = (preset) => {
    updateConfig({
      theme: {
        presetId: preset.id,
        accent: preset.accent,
        accentSecondary: preset.accentSecondary,
        surface: preset.surface,
        borderMuted: preset.borderMuted,
        text: preset.text,
        textMuted: preset.textMuted,
        glassAlpha: preset.glassAlpha,
        blurPx: preset.blurPx,
        overrides: { notchBg: '', notchBorder: '', dockBg: '', dockBorder: '', controlBg: '' },
      },
      tiling: {
        activeBorderColor: preset.accent,
        inactiveBorderColor: preset.borderMuted,
      },
    });
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await importConfigJson(file);
      await updateConfig(parsed);
    } catch (err) {
      alert(err.message);
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* 5 Preset Themes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {THEME_PRESETS.map((preset) => {
          const active = config.theme.presetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`text-left p-3 rounded-xl border transition-all ${
                active
                  ? 'border-[var(--aura-accent)] bg-[var(--aura-accent)]/10'
                  : 'border-white/10 bg-[var(--settings-panel)] hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-[var(--aura-text)]">{preset.name}</span>
                <div className="flex gap-1">
                  <span className="w-3 h-3 rounded-full" style={{ background: preset.surface }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: preset.accent }} />
                </div>
              </div>
              <p className="text-[11px] text-[var(--aura-text-muted)]">{preset.description}</p>
            </button>
          );
        })}
      </div>

      {/* Free Hex Color Picker */}
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <p className="text-[11px] uppercase tracking-wider text-[var(--aura-accent)] mb-2">
          Tema Hex Bebas
        </p>
        <ColorPickerField
          label="Aksen Utama"
          value={config.theme.accent}
          onChange={(v) => updateConfig({ theme: { accent: v, presetId: 'custom' } })}
        />
        <ColorPickerField
          label="Permukaan Panel"
          value={config.theme.surface}
          onChange={(v) => updateConfig({ theme: { surface: v, presetId: 'custom' } })}
        />
        <ColorPickerField
          label="Border Non-Aktif"
          value={config.theme.borderMuted}
          onChange={(v) => updateConfig({ theme: { borderMuted: v, presetId: 'custom' } })}
        />
        <ColorPickerField
          label="Teks Utama"
          value={config.theme.text}
          onChange={(v) => updateConfig({ theme: { text: v, presetId: 'custom' } })}
        />
        <SliderField
          label="Opasitas Kaca"
          value={Math.round(config.theme.glassAlpha * 100)}
          min={35}
          max={100}
          unit="%"
          onChange={(v) => updateConfig({ theme: { glassAlpha: v / 100 } })}
        />
        <SliderField
          label="Blur Kaca"
          value={config.theme.blurPx}
          min={0}
          max={24}
          unit="px"
          onChange={(v) => updateConfig({ theme: { blurPx: v } })}
        />
      </div>

      {/* Export / Import JSON */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => exportConfigJson(config)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[var(--aura-accent)] text-[#1F1B18]"
        >
          <Download className="w-3.5 h-3.5" /> Export JSON
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[var(--aura-border-muted)] text-[var(--aura-text)] hover:border-[var(--aura-accent)]"
        >
          <Upload className="w-3.5 h-3.5" /> Import JSON
        </button>
        <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
      </div>
    </div>
  );
}
