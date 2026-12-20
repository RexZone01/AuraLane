import React, { useEffect, useMemo, useState } from 'react';
import { useConfig } from '../hooks/useConfig.js';
import { useSystemStats } from '../hooks/useSystemStats.js';
import { useEcoProfile } from '../hooks/useEcoProfile.js';
import { api } from '../lib/tauriBridge.js';
import { NotchCompact } from '../components/notch/NotchCompact.jsx';
import { NotchExpanded } from '../components/notch/NotchExpanded.jsx';

export function NotchWindow() {
  const { config, updateConfig } = useConfig();
  const { stats, media, guardState } = useSystemStats();
  const ecoActive = useEcoProfile(config, stats);
  const [expanded, setExpanded] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const clockText = useMemo(
    () =>
      now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
    [now]
  );

  if (!config.modules.notch || guardState.fullscreenActive) {
    return null;
  }

  const width = expanded ? config.notch.expandedWidth : config.notch.compactWidth;
  const height = expanded ? config.notch.expandedHeight : config.notch.compactHeight;

  const toggleEco = () => {
    const next = ecoActive ? 'off' : 'on';
    updateConfig({ performance: { ecoMode: next } });
  };

  return (
    <div
      className="w-full h-full flex items-start justify-center"
      style={{ paddingTop: `${config.notch.topOffset}px` }}
    >
      <div
        onMouseEnter={() => config.notch.hoverToExpand && setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onClick={() => !expanded && setExpanded(true)}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          background: 'var(--notch-bg)',
          borderColor: 'var(--notch-border)',
          borderRadius: expanded ? '20px' : '999px',
        }}
        className={`aura-glass spring-transition border shadow-[0_8px_28px_rgba(0,0,0,0.45)] overflow-hidden ${
          config.notch.stealthMode && !expanded ? 'stealth-surface' : ''
        }`}
      >
        {expanded ? (
          <NotchExpanded
            config={config}
            stats={stats}
            media={media}
            ecoActive={ecoActive}
            onToggleEco={toggleEco}
          />
        ) : (
          <NotchCompact
            config={config}
            stats={stats}
            media={media}
            guardState={guardState}
            clockText={clockText}
            onWorkspaceClick={(wsId) => api.focusWorkspace(wsId)}
          />
        )}
      </div>
    </div>
  );
}
