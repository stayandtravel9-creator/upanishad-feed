import React from 'react';
import { Actor, SceneSpec } from './Stage';
import { ArmyRow, Birds, BowDown, ChariotGroup, Cloud, Elephant, Figure, Ground, Hills, Palace, Pose, SoundArcs, Sun, Throne, Tortoise, Tree, Water } from './parts';

// The story scenes for the Bhagavad Gita. Each scene is a list of actors (see Stage.tsx).
// At the bottom of this file, verses are mapped to scenes by range.

// ---- pieces shared by several scenes ----
const ground: Actor = { key: 'ground', vb: [390, 90], x: 195, base: -66, w: 390, draw: (t) => <Ground fill={t.floor} />, enter: 'fade' };
const hills: Actor = { key: 'hills', vb: [390, 90], x: 195, base: -6, w: 390, draw: (t) => <Hills fill={t.far} />, enter: 'fade', opacity: 0.6 };
const sun = (x = 300, w = 210, base = 44): Actor => ({ key: 'sun', vb: [200, 200], x, base, w, draw: (t) => <Sun t={t} />, enter: 'fade' });
const cloud = (key: string, x: number, base: number, phase: number): Actor => ({
  key, vb: [160, 40], x, base, w: 150, draw: (t) => <Cloud fill={t.far} />, enter: 'fade', motion: 'drift', period: 90000, phase,
});
const birds = (phase: number): Actor => ({ key: 'birds', vb: [80, 26], x: 100, base: 190, w: 64, draw: (t) => <Birds stroke={t.near} />, enter: 'fade', motion: 'drift', period: 46000, phase, opacity: 0.8 });

// The two armies. `near` rows are a little larger and lighter than the `far` rows behind them.
const armies = (depth: 'both' | 'far'): Actor[] => {
  const far: Actor[] = [
    { key: 'elL', vb: [130, 100], x: 34, base: 22, w: 62, draw: (t) => <Elephant fill={t.far} tusk={t.accent} />, enter: 'left', delay: 200, opacity: 0.9 },
    { key: 'farL', vb: [145, 80], x: 78, base: 20, w: 150, draw: (t) => <ArmyRow fill={t.far} n={9} seed={3} banner={t.accent} />, enter: 'left', delay: 100, motion: 'bob', period: 4200 },
    { key: 'farR', vb: [145, 80], x: 312, base: 20, w: 150, draw: (t) => <ArmyRow fill={t.far} n={9} seed={7} banner={t.accent} />, enter: 'right', delay: 100, motion: 'bob', period: 4600 },
    { key: 'elR', vb: [130, 100], x: 356, base: 22, w: 62, flip: true, draw: (t) => <Elephant fill={t.far} tusk={t.accent} />, enter: 'right', delay: 200, opacity: 0.9 },
  ];
  const near: Actor[] = [
    { key: 'nearL', vb: [115, 80], x: 52, base: 0, w: 132, draw: (t) => <ArmyRow fill={t.mid} n={7} seed={11} banner={t.accent} />, enter: 'left', delay: 350, motion: 'bob', period: 3600 },
    { key: 'nearR', vb: [115, 80], x: 338, base: 0, w: 132, draw: (t) => <ArmyRow fill={t.mid} n={7} seed={5} banner={t.accent} />, enter: 'right', delay: 350, motion: 'bob', period: 3900 },
  ];
  return depth === 'both' ? [...far, ...near] : far;
};

// The chariot in the middle, with the two riders in the given poses.
const chariot = (arjuna: Pose, krishna: Pose, turned = false, enter: Actor['enter'] = 'left'): Actor => ({
  key: 'chariot', vb: [340, 200], x: 204, base: -4, w: 300,
  draw: (t) => <ChariotGroup t={t} arjuna={arjuna} krishna={krishna} krishnaTurned={turned} />,
  enter, delay: 600, motion: 'bob', period: 5200,
});

const reins: Pose = { front: [72, 84], back: [60, 80] };
const resting: Pose = { front: [26, 62], back: [20, 60] };

export const gitaScenes: Record<string, SceneSpec> = {
  palace: {
    id: 'palace',
    place: { hi: 'हस्तिनापुर · अंधे राजा का प्रश्न', en: 'Hastinapura · the blind king asks' },
    actors: [
      ground,
      { key: 'glow', vb: [200, 200], x: 195, base: 6, w: 150, draw: (t) => <Sun t={t} />, enter: 'fade' },
      { key: 'farArmy', vb: [145, 80], x: 195, base: 4, w: 96, draw: (t) => <ArmyRow fill={t.far} n={9} seed={4} banner={t.accent} />, enter: 'fade', delay: 900, opacity: 0.9 },
      { key: 'palace', vb: [260, 200], x: 195, base: 0, w: 300, draw: (t) => <Palace fill={t.mid} />, enter: 'fade' },
      { key: 'throne', vb: [100, 140], x: 104, base: 0, w: 92, draw: (t) => <Throne fill={t.mid} />, enter: 'fade', delay: 300 },
      { key: 'king', vb: [100, 140], x: 108, base: 0, w: 88, draw: (t) => <Figure pose={{ seat: 'throne', mark: 'king', front: [58, 18], back: [50, 20], head: 8 }} fill={t.near} t={t} />, enter: 'fade', delay: 500, motion: 'sway', period: 7000 },
      { key: 'sanjaya', vb: [100, 140], x: 286, base: 0, w: 84, draw: (t) => <Figure pose={{ mark: 'plain', front: [112, 150], back: [10, 20] }} fill={t.near} t={t} flip />, enter: 'right', delay: 800, motion: 'sway', period: 6200 },
    ],
  },
  armies: {
    id: 'armies',
    place: { hi: 'कुरुक्षेत्र · सेनाएँ तैयार खड़ी हैं', en: 'Kurukshetra · the armies stand ready' },
    actors: [
      sun(195, 230, 30), hills, cloud('c1', 90, 200, 0.2), ground, ...armies('both'),
      { key: 'duryodhana', vb: [100, 140], x: 168, base: 0, w: 82, draw: (t) => <Figure pose={{ mark: 'king', front: [96, 74], back: [-6, 6] }} fill={t.near} t={t} />, enter: 'left', delay: 700, motion: 'sway', period: 5600 },
      { key: 'drona', vb: [100, 140], x: 236, base: 0, w: 82, draw: (t) => <Figure pose={{ mark: 'warrior', front: [40, 80], back: [6, 4], hold: 'bow' }} fill={t.near} t={t} flip />, enter: 'right', delay: 900, motion: 'sway', period: 6400 },
    ],
  },
  conches: {
    id: 'conches',
    place: { hi: 'कुरुक्षेत्र · शंख बज उठे', en: 'Kurukshetra · the conches sound' },
    actors: [
      sun(300, 210, 50), hills, cloud('c1', 60, 210, 0.5), ground, ...armies('both'),
      chariot({ front: [100, 225], back: [8, 4], hold: 'conch' }, { front: [100, 225], back: [40, 70], hold: 'conch' }),
      { key: 'sound', vb: [120, 120], x: 236, base: 112, w: 104, draw: (t) => <SoundArcs stroke={t.accent} />, enter: 'fade', delay: 1600, motion: 'pulse', period: 2800 },
    ],
  },
  between: {
    id: 'between',
    place: { hi: 'दोनों सेनाओं के बीच', en: 'Between the two armies' },
    actors: [
      sun(300, 210, 50), hills, cloud('c1', 300, 205, 0.7), ground, ...armies('both'),
      chariot({ front: [62, 92], back: [6, 6], hold: 'bow' }, reins),
    ],
  },
  despair: {
    id: 'despair',
    place: { hi: 'दोनों सेनाओं के बीच · अर्जुन डगमगाता है', en: 'Between the two armies · Arjuna falters' },
    actors: [
      sun(300, 190, 34), hills, birds(0.3), ground, ...armies('far'),
      chariot({ lean: 16, head: 24, front: [14, 6], back: [4, 2], hold: 'bow-low' }, resting, true, 'fade'),
    ],
  },
  down: {
    id: 'down',
    place: { hi: 'धनुष रख दिया गया', en: 'The bow is set down' },
    actors: [
      sun(300, 180, 24), hills, birds(0.6), ground, ...armies('far'),
      chariot({ seat: 'sit', lean: 14, head: 28, front: [34, 64], back: [26, 60] }, resting, true, 'fade'),
      { key: 'bow', vb: [70, 20], x: 60, base: 2, w: 50, draw: (t) => <BowDown stroke={t.accent} />, enter: 'fade', delay: 1500 },
    ],
  },
  refuse: {
    id: 'refuse',
    place: { hi: '"मैं नहीं लड़ूँगा"', en: '"I will not fight"' },
    actors: [
      sun(300, 180, 24), hills, ground, ...armies('far'),
      chariot({ seat: 'sit', lean: 4, head: 10, front: [30, 200], back: [24, 196] }, { front: [70, 118], back: [20, 60] }, true, 'fade'),
      { key: 'bow', vb: [70, 20], x: 60, base: 2, w: 50, draw: (t) => <BowDown stroke={t.accent} />, enter: 'fade' },
    ],
  },
  teach: {
    id: 'teach',
    place: { hi: 'कृष्ण का उपदेश आरंभ', en: 'Krishna begins to teach' },
    actors: [
      sun(200, 240, 14), hills, cloud('c1', 200, 215, 0.1), ground, ...armies('far'),
      chariot({ seat: 'sit', head: -4, front: [30, 200], back: [24, 196] }, { front: [120, 172], back: [20, 60] }, true, 'fade'),
      { key: 'bow', vb: [70, 20], x: 60, base: 2, w: 50, draw: (t) => <BowDown stroke={t.accent} />, enter: 'fade' },
    ],
  },
  duty: {
    id: 'duty',
    place: { hi: 'रणभूमि प्रतीक्षा में है', en: 'The field is waiting' },
    actors: [
      sun(300, 210, 50), hills, ground, ...armies('both'),
      chariot({ seat: 'sit', head: -8, front: [24, 44], back: [18, 40] }, { front: [92, 92], back: [20, 60] }, true, 'fade'),
      { key: 'bow', vb: [70, 20], x: 60, base: 2, w: 50, draw: (t) => <BowDown stroke={t.accent} />, enter: 'fade' },
    ],
  },
  action: {
    id: 'action',
    place: { hi: 'कर्म करो, फल को पकड़े बिना', en: 'Act, without holding the fruit' },
    actors: [
      sun(300, 214, 44), hills, cloud('c1', 120, 210, 0.4), ground, ...armies('both'),
      chariot({ front: [90, 90], back: [-100, 80], hold: 'bow-drawn' }, reins),
    ],
  },
  steady: {
    id: 'steady',
    place: { hi: 'जिसकी बुद्धि स्थिर है', en: 'The one whose mind is still' },
    actors: [
      sun(282, 196, 60), hills, cloud('c1', 240, 212, 0.3), ground,
      { key: 'water', vb: [390, 30], x: 195, base: -30, w: 390, draw: (t) => <Water stroke={t.accent} />, enter: 'fade', delay: 600, motion: 'bob', period: 6000 },
      { key: 'tree', vb: [140, 170], x: 108, base: 0, w: 170, draw: (t) => <Tree fill={t.mid} />, enter: 'fade', delay: 200, motion: 'sway', period: 9000 },
      { key: 'sage', vb: [100, 140], x: 172, base: 0, w: 96, draw: (t) => <Figure pose={{ seat: 'sit', mark: 'warrior', front: [26, 62], back: [22, 60] }} fill={t.near} t={t} />, enter: 'fade', delay: 700 },
      { key: 'tortoise', vb: [60, 30], x: 270, base: 0, w: 44, draw: (t) => <Tortoise fill={t.near} />, enter: 'right', delay: 1200 },
    ],
  },
};

// Which scene each verse shows: [first verse, last verse, scene].
const ranges: [string, string, string][] = [
  ['1.1', '1.1', 'palace'],
  ['1.2', '1.11', 'armies'],
  ['1.12', '1.19', 'conches'],
  ['1.20', '1.27', 'between'],
  ['1.28', '1.46', 'despair'],
  ['1.47', '2.3', 'down'],
  ['2.4', '2.10', 'refuse'],
  ['2.11', '2.30', 'teach'],
  ['2.31', '2.38', 'duty'],
  ['2.39', '2.53', 'action'],
  ['2.54', '2.72', 'steady'],
];
const key = (ref: string) => {
  const [c, v] = ref.split('.').map(Number);
  return c * 1000 + v;
};
export function gitaSceneFor(ref: string): string | undefined {
  const k = key(ref);
  return ranges.find(([a, b]) => k >= key(a) && k <= key(b))?.[2];
}
