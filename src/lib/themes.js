export const THEME_PRESETS = [
  {
    id: 'reze-sunflower',
    name: 'Reze Sunflower',
    description: 'Golden hour hangat ala ladang bunga matahari',
    accent: '#F2C14E',
    accentSecondary: '#D9A026',
    surface: '#1F1B18',
    borderMuted: '#4A3F32',
    text: '#F4EFE2',
    textMuted: '#8B9690',
    glassAlpha: 0.78,
    blurPx: 14,
  },
  {
    id: 'sonora-glass',
    name: 'Sonora Glass',
    description: 'Kaca gelap netral bersih ala macOS',
    accent: '#7DD3FC',
    accentSecondary: '#38BDF8',
    surface: '#14171D',
    borderMuted: '#334155',
    text: '#F1F5F9',
    textMuted: '#94A3B8',
    glassAlpha: 0.74,
    blurPx: 16,
  },
  {
    id: 'obsidian-stealth',
    name: 'Obsidian Stealth',
    description: 'Minimalis super gelap dengan garis tipis',
    accent: '#A1A1AA',
    accentSecondary: '#71717A',
    surface: '#0C0C0E',
    borderMuted: '#27272A',
    text: '#FAFAFA',
    textMuted: '#71717A',
    glassAlpha: 0.88,
    blurPx: 10,
  },
  {
    id: 'sakura-dusk',
    name: 'Sakura Dusk',
    description: 'Nuansa senja hangat dengan aksen kelopak',
    accent: '#F4A6C1',
    accentSecondary: '#E07A9F',
    surface: '#1D171C',
    borderMuted: '#4B3646',
    text: '#FBF1F5',
    textMuted: '#A792A1',
    glassAlpha: 0.78,
    blurPx: 14,
  },
  {
    id: 'nord-ice',
    name: 'Nord Ice',
    description: 'Biru tenang nyaman untuk ngoding malam',
    accent: '#88C0D0',
    accentSecondary: '#5E81AC',
    surface: '#1B2029',
    borderMuted: '#3B4252',
    text: '#ECEFF4',
    textMuted: '#9AA5B4',
    glassAlpha: 0.8,
    blurPx: 14,
  },
];

export function hexToRgbTriplet(hex) {
  if (!hex || typeof hex !== 'string') return '31, 27, 24';
  const cleaned = hex.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return '31, 27, 24';
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

export function applyThemeTokens(theme, ecoActive = false) {
  if (!theme || typeof document === 'undefined') return;
  const root = document.documentElement;
  const rgb = hexToRgbTriplet(theme.surface);
  const accentRgb = hexToRgbTriplet(theme.accent);
  const overrides = theme.overrides || {};

  root.style.setProperty('--aura-accent', theme.accent);
  root.style.setProperty('--aura-accent-secondary', theme.accentSecondary);
  root.style.setProperty('--aura-surface', theme.surface);
  root.style.setProperty('--aura-surface-rgb', rgb);
  root.style.setProperty('--aura-border-muted', theme.borderMuted);
  root.style.setProperty('--aura-text', theme.text);
  root.style.setProperty('--aura-text-muted', theme.textMuted);
  root.style.setProperty('--aura-glass-alpha', String(ecoActive ? 0.94 : theme.glassAlpha));
  root.style.setProperty('--aura-blur', `${ecoActive ? 0 : theme.blurPx}px`);

  root.style.setProperty(
    '--notch-bg',
    overrides.notchBg || `rgba(${rgb}, ${ecoActive ? 0.94 : theme.glassAlpha})`
  );
  root.style.setProperty(
    '--notch-border',
    overrides.notchBorder || `rgba(${accentRgb}, 0.36)`
  );
  root.style.setProperty(
    '--dock-bg',
    overrides.dockBg || `rgba(${rgb}, ${ecoActive ? 0.94 : theme.glassAlpha})`
  );
  root.style.setProperty(
    '--dock-border',
    overrides.dockBorder || `rgba(${accentRgb}, 0.34)`
  );
  root.style.setProperty(
    '--control-bg',
    overrides.controlBg || `rgba(${rgb}, ${ecoActive ? 0.96 : 0.88})`
  );

  root.classList.toggle('eco-mode', Boolean(ecoActive));
}
