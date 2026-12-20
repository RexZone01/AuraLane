import React, { useEffect, useState } from 'react';
import {
  Bluetooth,
  ClipboardList,
  Cpu,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Search,
  Settings,
  StickyNote,
  Sun,
  Timer,
  Volume2,
  Wifi,
  Zap,
} from 'lucide-react';
import { api } from '../../lib/tauriBridge.js';

const TABS = [
  { id: 'media', label: 'Control', icon: Wifi },
  { id: 'focus', label: 'Focus', icon: Timer },
  { id: 'note', label: 'Note', icon: StickyNote },
  { id: 'clipboard', label: 'Clip', icon: ClipboardList },
  { id: 'stats', label: 'Stats', icon: Cpu },
];

export function NotchExpanded({ config, stats, media, ecoActive, onToggleEco }) {
  const [activeTab, setActiveTab] = useState('media');
  const [note, setNote] = useState(() => localStorage.getItem('auralane_quick_note') || '');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    localStorage.setItem('auralane_quick_note', note);
  }, [note]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="flex flex-col w-full h-full p-3.5 gap-3 animate-aura-in">
      {/* Header tabs & quick actions */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-black/20 p-1 rounded-lg border border-white/5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] rounded-md transition-colors ${
                activeTab === id
                  ? 'bg-[var(--aura-accent)]/20 text-[var(--aura-accent)] border border-[var(--aura-accent)]/40'
                  : 'text-[var(--aura-text-muted)] hover:text-[var(--aura-text)]'
              }`}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            title="Picu Flow Launcher (Alt+Space)"
            onClick={() => api.triggerFlowLauncher()}
            className="p-1.5 rounded-lg bg-black/25 hover:bg-[var(--aura-accent)]/20 text-[var(--aura-text-muted)] hover:text-[var(--aura-accent)] border border-white/5"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            title="Pengaturan AuraLane"
            onClick={() => api.openSettings()}
            className="p-1.5 rounded-lg bg-black/25 hover:bg-[var(--aura-accent)]/20 text-[var(--aura-text-muted)] hover:text-[var(--aura-accent)] border border-white/5"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 min-h-0 flex flex-col justify-between">
        {activeTab === 'media' && (
          <div className="grid grid-cols-2 gap-3 h-full">
            {/* Control Toggles + Sliders */}
            <div className="flex flex-col justify-between gap-2 bg-black/20 p-2.5 rounded-xl border border-white/5">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="flex flex-col items-center gap-1 py-1.5 rounded-lg bg-[var(--aura-accent)]/15 text-[var(--aura-accent)] text-[9px]">
                  <Wifi className="w-3.5 h-3.5" />
                  <span className="truncate max-w-full px-1">{stats.wifiSsid || 'Wi-Fi'}</span>
                </div>
                <div
                  className={`flex flex-col items-center gap-1 py-1.5 rounded-lg text-[9px] ${
                    stats.bluetoothEnabled
                      ? 'bg-[var(--aura-accent)]/15 text-[var(--aura-accent)]'
                      : 'bg-white/5 text-[var(--aura-text-muted)]'
                  }`}
                >
                  <Bluetooth className="w-3.5 h-3.5" />
                  <span>BT</span>
                </div>
                <button
                  type="button"
                  onClick={onToggleEco}
                  className={`flex flex-col items-center gap-1 py-1.5 rounded-lg text-[9px] transition-colors ${
                    ecoActive
                      ? 'bg-[var(--aura-accent)] text-[#1F1B18] font-semibold'
                      : 'bg-white/5 text-[var(--aura-text-muted)] hover:text-[var(--aura-text)]'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Eco</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[var(--aura-text-muted)]">
                  <Volume2 className="w-3 h-3 shrink-0" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue={stats.volume}
                    onChange={(e) => api.setVolume(Number(e.target.value))}
                    className="w-full h-1 accent-[var(--aura-accent)]"
                  />
                </div>
                <div className="flex items-center gap-2 text-[var(--aura-text-muted)]">
                  <Sun className="w-3 h-3 shrink-0" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue={stats.brightness}
                    onChange={(e) => api.setBrightness(Number(e.target.value))}
                    className="w-full h-1 accent-[var(--aura-accent)]"
                  />
                </div>
              </div>
            </div>

            {/* Now Playing (SMTC) */}
            <div className="flex flex-col justify-between bg-black/20 p-3 rounded-xl border border-white/5">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[var(--aura-accent)]">
                  Now Playing
                </p>
                <p className="text-sm font-medium text-[var(--aura-text)] truncate mt-1">
                  {media?.title || 'Tidak ada media'}
                </p>
                <p className="text-[11px] text-[var(--aura-text-muted)] truncate">
                  {media?.artist || 'SMTC Ready'}
                </p>
              </div>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => api.mediaControl('previous')}
                  className="p-1.5 rounded-full hover:bg-white/10 text-[var(--aura-text)]"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => api.mediaControl('play_pause')}
                  className="p-2 rounded-full bg-[var(--aura-accent)] text-[#1F1B18] hover:opacity-90"
                >
                  {media?.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => api.mediaControl('next')}
                  className="p-1.5 rounded-full hover:bg-white/10 text-[var(--aura-text)]"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'focus' && (
          <div className="flex items-center justify-between h-full px-4 bg-black/20 rounded-xl border border-white/5">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--aura-text-muted)]">
                Focus Timer
              </p>
              <p className="text-4xl font-mono font-semibold text-[var(--aura-accent)] mt-1">
                {mm}:{ss}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((v) => !v)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--aura-accent)] text-[#1F1B18]"
              >
                {timerRunning ? 'Pause' : 'Mulai'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(25 * 60);
                }}
                className="px-3 py-2 rounded-lg text-xs border border-[var(--aura-border-muted)] text-[var(--aura-text-muted)] hover:text-[var(--aura-text)]"
              >
                Reset
              </button>
            </div>
          </div>
        )}

        {activeTab === 'note' && (
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Catatan kilat (otomatis tersimpan lokal)..."
            className="w-full h-full resize-none p-3 rounded-xl text-xs bg-black/25 border border-white/10 text-[var(--aura-text)] focus:outline-none focus:border-[var(--aura-accent)]"
          />
        )}

        {activeTab === 'clipboard' && (
          <div className="flex items-center justify-center h-full rounded-xl bg-black/20 border border-white/5 text-xs text-[var(--aura-text-muted)]">
            Riwayat clipboard mini (hubungkan listener di Rust pada Fase 2)
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grid grid-cols-3 gap-2.5 h-full">
            <div className="flex flex-col justify-center items-center rounded-xl bg-black/20 border border-white/5">
              <span className="text-[10px] text-[var(--aura-text-muted)]">CPU</span>
              <span className="text-xl font-mono font-semibold text-[var(--aura-accent)]">
                {Math.round(stats.cpuUsage)}%
              </span>
            </div>
            <div className="flex flex-col justify-center items-center rounded-xl bg-black/20 border border-white/5">
              <span className="text-[10px] text-[var(--aura-text-muted)]">RAM</span>
              <span className="text-xl font-mono font-semibold text-[var(--aura-text)]">
                {Math.round(stats.memoryUsage)}%
              </span>
            </div>
            <div className="flex flex-col justify-center items-center rounded-xl bg-black/20 border border-white/5">
              <span className="text-[10px] text-[var(--aura-text-muted)]">Tiling</span>
              <span className="text-xs font-mono uppercase text-[var(--aura-accent)] mt-1">
                {config?.tiling?.algorithm || 'BSP'}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
