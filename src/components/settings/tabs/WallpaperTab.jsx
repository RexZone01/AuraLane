import React from 'react';
import { Toggle } from '../../ui/Toggle.jsx';
import { SliderField } from '../../ui/SliderField.jsx';

export function WallpaperTab({ config, updateConfig }) {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <Toggle
          label="Live Wallpaper (AuraTab Host)"
          description="Menjalankan wallpaper desktop di layer WorkerW."
          checked={config.modules.wallpaper}
          onChange={(v) => updateConfig({ modules: { wallpaper: v } })}
        />
        <Toggle
          label="Canvas Particles"
          description="Efek partikel ringan 60 FPS di latar desktop."
          checked={config.wallpaper.particlesEnabled}
          onChange={(v) => updateConfig({ wallpaper: { particlesEnabled: v } })}
        />
        <Toggle
          label="Cursor Parallax"
          description="Geseran halus mengikuti posisi kursor."
          checked={config.wallpaper.parallaxEnabled}
          onChange={(v) => updateConfig({ wallpaper: { parallaxEnabled: v } })}
        />
        <Toggle
          label="Audio Visualizer"
          description="Aktifkan visualisasi spektrum suara lokal."
          checked={config.wallpaper.audioVisualizer}
          onChange={(v) => updateConfig({ wallpaper: { audioVisualizer: v } })}
        />
      </div>

      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5 space-y-2">
        <SliderField
          label="Dimming Wallpaper"
          value={Math.round(config.wallpaper.dim * 100)}
          min={0}
          max={80}
          unit="%"
          onChange={(v) => updateConfig({ wallpaper: { dim: v / 100 } })}
        />
        <SliderField
          label="Blur Wallpaper"
          value={config.wallpaper.blur}
          min={0}
          max={24}
          unit="px"
          onChange={(v) => updateConfig({ wallpaper: { blur: v } })}
        />
      </div>
    </div>
  );
}
