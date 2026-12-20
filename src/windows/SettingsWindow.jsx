import React from 'react';
import { useConfig } from '../hooks/useConfig.js';
import { useSystemStats } from '../hooks/useSystemStats.js';
import { useEcoProfile } from '../hooks/useEcoProfile.js';
import { api } from '../lib/tauriBridge.js';
import { SettingsDrawer } from '../components/settings/SettingsDrawer.jsx';

export function SettingsWindow() {
  const { config, updateConfig, resetConfig } = useConfig();
  const { stats } = useSystemStats();
  useEcoProfile(config, stats);

  return (
    <SettingsDrawer
      config={config}
      updateConfig={updateConfig}
      resetConfig={resetConfig}
      onClose={() => api.closeSettings()}
    />
  );
}
