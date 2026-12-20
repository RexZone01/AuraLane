import { useEffect, useMemo } from 'react';
import { applyThemeTokens } from '../lib/themes.js';

export function useEcoProfile(config, stats) {
  const ecoActive = useMemo(() => {
    const mode = config?.performance?.ecoMode ?? 'auto';
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    const threshold = config?.performance?.ecoBatteryThreshold ?? 30;
    return !stats.isCharging && stats.batteryPercent <= threshold;
  }, [config?.performance?.ecoMode, config?.performance?.ecoBatteryThreshold, stats.isCharging, stats.batteryPercent]);

  useEffect(() => {
    applyThemeTokens(config?.theme, ecoActive);
  }, [config?.theme, ecoActive]);

  return ecoActive;
}
