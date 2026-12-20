import React from 'react';

/**
 * Host layer Live Wallpaper (WorkerW).
 *
 * TODO(AuraTab-merge):
 * Pindahkan isi dari repo RexZone01/AuraTab (branch `desktop-tauri`) -> `src/App.jsx` ke sini:
 * - IndexedDB video/GIF gallery & auto-shuffle
 * - zero-flicker localStorage poster boot
 * - 60 FPS Canvas particles & cursor parallax
 * - Local audio playback & visualizer
 * - Fullscreen & battery auto-pause listener (`guard:state`)
 */
export function WallpaperHost({ config, guardState }) {
  const paused = guardState?.fullscreenActive || config?.modules?.wallpaper === false;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 70% 25%, rgba(242,193,78,0.22), transparent 45%), linear-gradient(160deg, #1f1b18 0%, #2c241d 55%, #171411 100%)',
      }}
    >
      {/* Dim layer sesuai konfigurasi AuraTab */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: `rgba(18, 14, 11, ${config?.wallpaper?.dim ?? 0.15})`,
          backdropFilter: config?.wallpaper?.blur ? `blur(${config.wallpaper.blur}px)` : 'none',
        }}
      />

      {/* Indikator status dev (hapus setelah asset video/Canvas AuraTab dipasang) */}
      <div className="absolute bottom-24 right-6 text-right opacity-45 pointer-events-none">
        <p className="text-[11px] font-mono tracking-widest uppercase text-[var(--aura-accent)]">
          AuraLane Wallpaper Host
        </p>
        <p className="text-[10px] text-[var(--aura-text-muted)]">
          {paused ? 'Paused (Guard / Disabled)' : 'Slot siap merge dari AuraTab desktop-tauri'}
        </p>
      </div>
    </div>
  );
}
