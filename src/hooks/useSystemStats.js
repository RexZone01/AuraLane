import { useEffect, useState } from 'react';
import { safeListen } from '../lib/tauriBridge.js';

const MOCK_STATS = {
  cpuUsage: 18,
  memoryUsage: 42,
  batteryPercent: 84,
  isCharging: true,
  wifiConnected: true,
  wifiSsid: 'AuraNet',
  bluetoothEnabled: true,
  volume: 65,
  brightness: 80,
};

const MOCK_MEDIA = {
  title: 'IRIS OUT (Golden Hour)',
  artist: 'Notch Preview',
  isPlaying: false,
  hasSession: true,
};

export function useSystemStats() {
  const [stats, setStats] = useState(MOCK_STATS);
  const [media, setMedia] = useState(MOCK_MEDIA);
  const [guardState, setGuardState] = useState({
    fullscreenActive: false,
    ignoredProcess: null,
    tilingPaused: false,
    activeWorkspace: 1,
    tilingDirection: 'horizontal',
  });

  useEffect(() => {
    const cleanups = [];

    safeListen('system:stats', (payload) => {
      if (payload) setStats((prev) => ({ ...prev, ...payload }));
    }).then((fn) => cleanups.push(fn));

    safeListen('media:state', (payload) => {
      if (payload) setMedia((prev) => ({ ...prev, ...payload }));
    }).then((fn) => cleanups.push(fn));

    safeListen('guard:state', (payload) => {
      if (payload) setGuardState((prev) => ({ ...prev, ...payload }));
    }).then((fn) => cleanups.push(fn));

    safeListen('tiling:state', (payload) => {
      if (payload) setGuardState((prev) => ({ ...prev, ...payload }));
    }).then((fn) => cleanups.push(fn));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return { stats, media, guardState };
}
