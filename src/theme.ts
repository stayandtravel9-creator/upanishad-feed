// Colours and fonts for the whole app. Every screen reads its colours from `c`,
// so changing the palette here changes everything.
//
// To switch palette, change DEFAULT_PALETTE below to one of the names in `palettes`.
// (A build can also choose one with EXPO_PUBLIC_PALETTE=name.)
const DEFAULT_PALETTE = 'peacock';

type Palette = {
  ground: string; // card background
  panel: string; // sheets and raised areas
  line: string; // thin dividers
  border: string; // button and field outlines
  text: string; // main text
  soft: string; // secondary text
  muted: string; // labels and hints
  accent: string; // the one highlight colour
  ink: string; // text on top of the accent colour
  inkSoft: string; // secondary text on the accent colour
  danger: string;
  deep: string; // behind the app on wide screens
};

export const palettes: Record<string, Palette> = {
  // Deep peacock green with marigold.
  peacock: {
    ground: '#062A30', panel: '#0C3A42', line: '#14474F', border: '#2B626B',
    text: '#F5F0E3', soft: '#D5DED9', muted: '#A5BDBB',
    accent: '#F6B93B', ink: '#08242A', inkSoft: '#24474C', danger: '#FF8A7A', deep: '#031A1E',
  },
  // Near-black with temple gold.
  gold: {
    ground: '#0B0B0C', panel: '#18181A', line: '#232326', border: '#3A3A3F',
    text: '#F4F1EA', soft: '#D8D3C8', muted: '#A9A498',
    accent: '#D9B36A', ink: '#15110A', inkSoft: '#3B301B', danger: '#E5766A', deep: '#000000',
  },
  // Dark kumkum maroon with gold.
  maroon: {
    ground: '#210D12', panel: '#32151C', line: '#3E1C24', border: '#5E2E38',
    text: '#F7EFE4', soft: '#E2D3C8', muted: '#C2A9A4',
    accent: '#EFC15C', ink: '#1E0B0F', inkSoft: '#4A2028', danger: '#FF9A8A', deep: '#14070A',
  },
  // The first version: night blue with saffron.
  night: {
    ground: '#0F1218', panel: '#1B2029', line: '#252A33', border: '#3A404B',
    text: '#F3EDE2', soft: '#D9D2C3', muted: '#B4AE9F',
    accent: '#F0A63A', ink: '#17120A', inkSoft: '#3A2C12', danger: '#E5766A', deep: '#07090C',
  },
};

export const paletteName = process.env.EXPO_PUBLIC_PALETTE && palettes[process.env.EXPO_PUBLIC_PALETTE] ? process.env.EXPO_PUBLIC_PALETTE : DEFAULT_PALETTE;
export const c: Palette = palettes[paletteName];

// Paper layers for the story scenes: each a step lighter than the card behind it.
function mix(a: string, b: string, t: number): string {
  const n = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
  const ch = (i: number) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t).toString(16).padStart(2, '0');
  return '#' + ch(1) + ch(3) + ch(5);
}
export const tone = {
  ground: c.ground,
  floor: mix(c.ground, c.text, 0.035),
  far: mix(c.ground, c.text, 0.085),
  mid: mix(c.ground, c.text, 0.14),
  near: mix(c.ground, c.text, 0.25),
  accent: c.accent,
};
export type Tones = typeof tone;

export const f = {
  sanskrit: 'TiroDevanagariSanskrit_400Regular',
  regular: 'Mukta_400Regular',
  medium: 'Mukta_500Medium',
  semi: 'Mukta_600SemiBold',
};
