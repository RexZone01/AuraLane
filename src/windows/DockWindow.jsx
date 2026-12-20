import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig.js';
import { useSystemStats } from '../hooks/useSystemStats.js';
import { useEcoProfile } from '../hooks/useEcoProfile.js';
import { api } from '../lib/tauriBridge.js';
import { DockItem } from '../components/dock/DockItem.jsx';

export function DockWindow() {
  const { config } = useConfig();
  const { stats, guardState } = useSystemStats();
  useEcoProfile(config, stats);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!config.modules.dock || guardState.fullscreenActive) {
    return null;
  }

  const handleLaunch = (app) => {
    if (app.command === 'auralane:settings') {
      api.openSettings();
      return;
    }
    if (app.command === 'flow-launcher-trigger') {
      api.triggerFlowLauncher();
      return;
    }
    api.launchApp(app.command);
  };

  const getScale = (idx) => {
    if (hoveredIdx === null) return 1;
    const dist = Math.abs(hoveredIdx - idx);
    const maxMag = config.dock.magnification || 1.38;
    if (dist === 0) return maxMag;
    if (dist === 1) return 1 + (maxMag - 1) * 0.45;
    if (dist === 2) return 1 + (maxMag - 1) * 0.16;
    return 1;
  };

  return (
    <div
      className="w-full h-full flex items-end justify-center"
      style={{ paddingBottom: `${config.dock.bottomOffset}px` }}
    >
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        style={{
          background: 'var(--dock-bg)',
          borderColor: 'var(--dock-border)',
        }}
        className={`aura-glass animate-dock-in flex items-end gap-2.5 px-3 py-2 rounded-2xl border shadow-[0_10px_32px_rgba(0,0,0,0.48)] ${
          config.dock.stealthMode ? 'stealth-surface' : ''
        }`}
      >
        {config.dock.pinnedApps.map((app, idx) => (
          <div key={app.id} onMouseEnter={() => setHoveredIdx(idx)}>
            <DockItem
              app={app}
              size={config.dock.iconSize}
              scale={getScale(idx)}
              isRunning={config.dock.showRunningIndicators && idx < 2}
              onClick={handleLaunch}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
