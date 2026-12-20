import { useEffect, useState, useCallback } from 'react';
import { DEFAULT_CONFIG } from '../config/defaults.js';
import { api, safeListen } from '../lib/tauriBridge.js';

function deepMerge(base, patch) {
  if (!patch || typeof patch !== 'object') return base;
  const out = { ...base };
  for (const key of Object.keys(patch)) {
    const bVal = base?.[key];
    const pVal = patch[key];
    if (
      bVal &&
      pVal &&
      typeof bVal === 'object' &&
      typeof pVal === 'object' &&
      !Array.isArray(bVal) &&
      !Array.isArray(pVal)
    ) {
      out[key] = deepMerge(bVal, pVal);
    } else {
      out[key] = pVal;
    }
  }
  return out;
}

export function useConfig() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let unlisten = () => {};
    let active = true;

    api.getConfig().then((remote) => {
      if (!active) return;
      if (remote) setConfig(deepMerge(DEFAULT_CONFIG, remote));
      setLoaded(true);
    });

    safeListen('config:updated', (nextConfig) => {
      if (nextConfig) setConfig(deepMerge(DEFAULT_CONFIG, nextConfig));
    }).then((fn) => {
      unlisten = fn;
    });

    return () => {
      active = false;
      unlisten();
    };
  }, []);

  const updateConfig = useCallback(async (patchOrFn) => {
    setConfig((prev) => {
      const next =
        typeof patchOrFn === 'function' ? patchOrFn(prev) : deepMerge(prev, patchOrFn);
      api.saveConfig(next).catch((err) => console.error('[AuraLane] saveConfig:', err));
      return next;
    });
  }, []);

  const resetConfig = useCallback(async () => {
    const next = await api.resetConfig();
    setConfig(deepMerge(DEFAULT_CONFIG, next || DEFAULT_CONFIG));
  }, []);

  return { config, loaded, updateConfig, resetConfig };
}
