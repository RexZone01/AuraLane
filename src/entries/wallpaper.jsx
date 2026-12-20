import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/theme.css';
import '../styles/animations.css';
import { useConfig } from '../hooks/useConfig.js';
import { useSystemStats } from '../hooks/useSystemStats.js';
import { useEcoProfile } from '../hooks/useEcoProfile.js';
import { WallpaperHost } from '../components/wallpaper/WallpaperHost.jsx';

function WallpaperEntry() {
  const { config } = useConfig();
  const { stats, guardState } = useSystemStats();
  useEcoProfile(config, stats);
  return <WallpaperHost config={config} guardState={guardState} />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WallpaperEntry />
  </React.StrictMode>
);
