import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Toggle } from '../../ui/Toggle.jsx';

export function RulesTab({ config, updateConfig }) {
  const [newProc, setNewProc] = useState('');

  const addProcess = () => {
    const clean = newProc.trim().replace(/\.exe$/i, '');
    if (!clean) return;
    if (config.rules.ignoredProcesses.includes(clean)) {
      setNewProc('');
      return;
    }
    updateConfig({
      rules: {
        ignoredProcesses: [...config.rules.ignoredProcesses, clean],
      },
    });
    setNewProc('');
  };

  const removeProcess = (name) => {
    updateConfig({
      rules: {
        ignoredProcesses: config.rules.ignoredProcesses.filter((p) => p !== name),
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5">
        <Toggle
          label="Unified Game & Fullscreen Guard"
          description="Saat game/fullscreen terdeteksi: pause wallpaper, sembunyikan Notch/Dock, & tahan auto-tiling."
          checked={config.modules.gameGuard}
          onChange={(v) => updateConfig({ modules: { gameGuard: v } })}
        />
        <Toggle
          label="Pause Otomatis saat Fullscreen"
          description="Berlaku untuk game, video fullscreen, dan presentasi."
          checked={config.rules.pauseOnFullscreen}
          onChange={(v) => updateConfig({ rules: { pauseOnFullscreen: v } })}
        />
      </div>

      <div className="p-4 rounded-xl bg-[var(--settings-panel)] border border-white/5 space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={newProc}
            onChange={(e) => setNewProc(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addProcess()}
            placeholder="Tambah proses (mis. RocketLeague)"
            className="flex-1 px-3 py-1.5 rounded-lg text-xs bg-black/30 border border-[var(--aura-border-muted)] text-[var(--aura-text)] focus:outline-none focus:border-[var(--aura-accent)]"
          />
          <button
            type="button"
            onClick={addProcess}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--aura-accent)] text-[#1F1B18]"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {config.rules.ignoredProcesses.map((proc) => (
            <span
              key={proc}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/30 border border-white/10 text-[var(--aura-text)]"
            >
              {proc}
              <button
                type="button"
                onClick={() => removeProcess(proc)}
                className="text-[var(--aura-text-muted)] hover:text-[var(--aura-danger)]"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
