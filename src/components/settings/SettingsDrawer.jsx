import React, { useState } from 'react';
import {
  Cpu,
  Image as ImageIcon,
  Keyboard,
  LayoutGrid,
  Palette,
  PanelBottom,
  PanelTop,
  Shield,
  X,
} from 'lucide-react';
import { RezeDaisyIcon } from '../ui/Icons.jsx';
import { WallpaperTab } from './tabs/WallpaperTab.jsx';
import { NotchTab } from './tabs/NotchTab.jsx';
import { DockTab } from './tabs/DockTab.jsx';
import { TilingTab } from './tabs/TilingTab.jsx';
import { RulesTab } from './tabs/RulesTab.jsx';
import { ShortcutsTab } from './tabs/ShortcutsTab.jsx';
import { ThemeTab } from './tabs/ThemeTab.jsx';
import { SystemTab } from './tabs/SystemTab.jsx';

const NAV = [
  { id: 'theme', label: 'Tema & Hex', icon: Palette },
  { id: 'notch', label: 'Dynamic Notch', icon: PanelTop },
  { id: 'dock', label: 'Liquid Dock', icon: PanelBottom },
  { id: 'tiling', label: 'Auto-Tiling BSP', icon: LayoutGrid },
  { id: 'wallpaper', label: 'Wallpaper (AuraTab)', icon: ImageIcon },
  { id: 'rules', label: 'Game Rules & Guard', icon: Shield },
  { id: 'shortcuts', label: 'Pintasan Keyboard', icon: Keyboard },
  { id: 'system', label: 'Sistem & Performa', icon: Cpu },
];

export function SettingsDrawer({ config, updateConfig, resetConfig, onClose }) {
  const [tab, setTab] = useState('theme');

  return (
    <div
      className="flex h-full w-full overflow-hidden text-[var(--aura-text)]"
      style={{ background: 'var(--settings-bg)' }}
    >
      {/* Sidebar */}
      <aside className="w-56 shrink-0 flex flex-col border-r border-white/5 bg-black/20 p-3">
        <div className="flex items-center gap-2.5 px-2 py-2.5 mb-2">
          <RezeDaisyIcon className="w-5 h-5" />
          <div>
            <h1 className="text-sm font-semibold leading-none">AuraLane</h1>
            <p className="text-[10px] text-[var(--aura-text-muted)] mt-0.5">v0.1.0 • Offline</p>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${
                tab === id
                  ? 'bg-[var(--aura-accent)]/15 text-[var(--aura-accent)] border border-[var(--aura-accent)]/35'
                  : 'text-[var(--aura-text-muted)] hover:text-[var(--aura-text)] hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h2 className="text-base font-semibold">
            {NAV.find((n) => n.id === tab)?.label}
          </h2>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[var(--aura-text-muted)] hover:text-[var(--aura-text)] hover:bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'theme' && <ThemeTab config={config} updateConfig={updateConfig} />}
          {tab === 'notch' && <NotchTab config={config} updateConfig={updateConfig} />}
          {tab === 'dock' && <DockTab config={config} updateConfig={updateConfig} />}
          {tab === 'tiling' && <TilingTab config={config} updateConfig={updateConfig} />}
          {tab === 'wallpaper' && <WallpaperTab config={config} updateConfig={updateConfig} />}
          {tab === 'rules' && <RulesTab config={config} updateConfig={updateConfig} />}
          {tab === 'shortcuts' && <ShortcutsTab config={config} updateConfig={updateConfig} />}
          {tab === 'system' && (
            <SystemTab config={config} updateConfig={updateConfig} resetConfig={resetConfig} />
          )}
        </div>
      </main>
    </div>
  );
}
