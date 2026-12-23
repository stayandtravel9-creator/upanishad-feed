import { Platform } from 'react-native';

// Colours and fonts for the whole app.
//
// There are four themes and the reader chooses one in Settings. Every screen reads its
// colours from `c`. When the theme changes, `c` and `tone` are refilled in place and the
// app redraws, so nothing else needs to know which theme is on.
//
// Style sheets must be made with `themed(() => StyleSheet.create({...}))`, not with
// StyleSheet.create alone: that is what lets them pick up the new colours.

export type Palette = {
  light: boolean; // a light background (dark status-bar icons, darker paper for the scenes)
  ground: string; // card background
  panel: string; // sheets and raised areas
  line: string; // thin dividers
  border: string; // button and field outlines
  text: string; // main text
  soft: string; // secondary text
  muted: string; // labels and hints
  accent: string; // the one highlight colour
  ink: string; // text on top of the accent colour, and on a selected pill
  inkSoft: string; // secondary text on the accent colour
  danger: string;
  deep: string; // behind the app on wide screens
};

export type ThemeName = 'peacock' | 'kashi' | 'ember' | 'sandstone';
export const DEFAULT_THEME: ThemeName = 'peacock';

export const palettes: Record<ThemeName, Palette> = {
  // Deep peacock green with marigold.
  peacock: {
    light: false,
    ground: '#062A30', panel: '#0C3A42', line: '#14474F', border: '#2B626B',
    text: '#F5F0E3', soft: '#D5DED9', muted: '#A5BDBB',
    accent: '#F6B93B', ink: '#08242A', inkSoft: '#24474C', danger: '#FF8A7A', deep: '#031A1E',
  },
  // Warm ivory with saffron orange.
  kashi: {
    light: true,
    ground: '#FAF3E7', panel: '#FFFFFF', line: '#EFE4D3', border: '#DCCDB6',
    text: '#2B1B12', soft: '#4A382C', muted: '#85705F',
    accent: '#E8611A', ink: '#FFFFFF', inkSoft: '#FFE6D6', danger: '#C0392B', deep: '#EDE2CF',
  },
  // Warm near-black with orange.
  ember: {
    light: false,
    ground: '#17100C', panel: '#251A14', line: '#32241B', border: '#4A372A',
    text: '#FBF0E4', soft: '#E3D5C7', muted: '#B49F8E',
    accent: '#FF8A3D', ink: '#1B0F07', inkSoft: '#4A2A14', danger: '#FF8A7A', deep: '#0B0705',
  },
  // Soft sand with deep indigo.
  sandstone: {
    light: true,
    ground: '#F3EEE6', panel: '#FFFFFF', line: '#E6DFD3', border: '#D3C9B9',
    text: '#1E2340', soft: '#3B405C', muted: '#74778C',
    accent: '#3B3FA8', ink: '#FFFFFF', inkSoft: '#DADBF5', danger: '#B8372B', deep: '#E4DDD1',
  },
};
export const themeNames = Object.keys(palettes) as ThemeName[];
export const themeLabels: Record<ThemeName, { hi: string; en: string }> = {
  peacock: { hi: 'मयूर', en: 'Peacock' },
  kashi: { hi: 'काशी की सुबह', en: 'Kashi morning' },
  ember: { hi: 'अंगार', en: 'Ember' },
  sandstone: { hi: 'बलुआ पत्थर', en: 'Sandstone' },
};

function mix(a: string, b: string, t: number): string {
  const n = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
  const ch = (i: number) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t).toString(16).padStart(2, '0');
  return '#' + ch(1) + ch(3) + ch(5);
}
// Paper layers for the story scenes: each a step further from the card colour. On a light
// card the paper needs a little more weight to read as a silhouette.
function tonesOf(p: Palette) {
  const k = p.light ? 2.1 : 1;
  return {
    ground: p.ground,
    floor: mix(p.ground, p.text, 0.035 * k),
    far: mix(p.ground, p.text, 0.085 * k),
    mid: mix(p.ground, p.text, 0.14 * k),
    near: mix(p.ground, p.text, 0.25 * k),
    accent: p.accent,
  };
}

// On the web the saved choice can be read at once, so the first paint is already right.
function savedTheme(): ThemeName {
  try {
    if (Platform.OS === 'web') {
      const raw = (globalThis as any).localStorage?.getItem('upanishad.state.v1');
      const name = raw ? JSON.parse(raw).theme : null;
      if (name && palettes[name as ThemeName]) return name;
    }
  } catch {}
  return DEFAULT_THEME;
}

let current: ThemeName = savedTheme();
let version = 0;
export const c: Palette = { ...palettes[current] };
export const tone = tonesOf(c);
export type Tones = typeof tone;
export const themeName = () => current;

// Switch theme: refill the colours in place. The caller redraws the app (App.tsx keys the
// whole tree on the theme name).
export function applyTheme(name: ThemeName) {
  if (!palettes[name] || name === current) return;
  current = name;
  version += 1;
  Object.assign(c, palettes[name]);
  Object.assign(tone, tonesOf(c));
}

// A style sheet that follows the theme. `make` runs again the first time the sheet is read
// after a theme change; until then the cached sheet is used.
export function themed<T extends object>(make: () => T): T {
  let sheet: T | null = null;
  let madeAt = -1;
  const get = () => {
    if (!sheet || madeAt !== version) {
      sheet = make();
      madeAt = version;
    }
    return sheet;
  };
  return new Proxy({} as T, {
    get: (_, key) => (get() as any)[key],
    has: (_, key) => key in (get() as any),
    ownKeys: () => Reflect.ownKeys(get() as any),
    getOwnPropertyDescriptor: (_, key) => ({ ...Object.getOwnPropertyDescriptor(get() as any, key), configurable: true }),
  });
}

// Fonts. Eczar for titles and large numbers, Anek Devanagari for everything else (both
// cover Hindi and English), and Tiro Devanagari Sanskrit for the verses, which is drawn
// for Sanskrit conjuncts.
export const f = {
  sanskrit: 'TiroDevanagariSanskrit_400Regular',
  display: 'Eczar_600SemiBold',
  regular: 'AnekDevanagari_400Regular',
  medium: 'AnekDevanagari_500Medium',
  semi: 'AnekDevanagari_600SemiBold',
};
