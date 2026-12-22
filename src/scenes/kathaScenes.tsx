import React from 'react';
import { Actor, SceneSpec } from './Stage';
import { Altar, Birds, Cave, ChariotGroup, City, Cloud, Cow, Elephant, Figure, Flame, Fork, Gate, Ground, Hills, Horse, Lamps, Moon, Peak, Pose, Rain, Ridge, RootTree, SoundArcs, Stars, Sun, Tree, Water } from './parts';

// The story scenes for the Katha Upanishad. Each scene is a list of actors (see Stage.tsx).
// The cast: Nachiketa is the small figure with the tuft; Yama has the horned crown and the staff.
// At the bottom of this file, verses are mapped to scenes by range.

// ---- pieces shared by several scenes ----
const ground: Actor = { key: 'ground', vb: [390, 90], x: 195, base: -66, w: 390, draw: (t) => <Ground fill={t.floor} />, enter: 'fade' };
const hills: Actor = { key: 'hills', vb: [390, 90], x: 195, base: -6, w: 390, draw: (t) => <Hills fill={t.far} />, enter: 'fade', opacity: 0.6 };
const sun = (x: number, w: number, base: number): Actor => ({ key: 'sun', vb: [200, 200], x, base, w, draw: (t) => <Sun t={t} />, enter: 'fade' });
const moon = (x: number, base: number): Actor => ({ key: 'moon', vb: [80, 80], x, base, w: 70, draw: (t) => <Moon t={t} cut={t.ground} />, enter: 'fade', delay: 400 });
const stars: Actor = { key: 'stars', vb: [390, 120], x: 195, base: 140, w: 390, draw: (t) => <Stars t={t} />, enter: 'fade', delay: 300 };
const cloud = (x: number, base: number, phase: number): Actor => ({ key: 'cloud', vb: [160, 40], x, base, w: 150, draw: (t) => <Cloud fill={t.far} />, enter: 'fade', motion: 'drift', period: 90000, phase });
const gate = (x: number): Actor => ({ key: 'gate', vb: [200, 240], x, base: 0, w: 190, draw: (t) => <Gate fill={t.mid} inner={t.ground} />, enter: 'fade' });

// The boy and Death, in any pose. The boy is always smaller.
const boy = (x: number, pose: Pose, opts: Partial<Actor> = {}): Actor => ({
  key: 'boy', vb: [100, 140], x, base: 0, w: 62, draw: (t) => <Figure pose={{ mark: 'boy', ...pose }} fill={t.near} t={t} />, enter: 'left', delay: 600, motion: 'sway', period: 6400, ...opts,
});
const yama = (x: number, pose: Pose, opts: Partial<Actor> = {}): Actor => ({
  key: 'yama', vb: [100, 140], x, base: 0, w: 104, flip: true, draw: (t) => <Figure pose={{ mark: 'yama', ...pose }} fill={t.near} t={t} />, enter: 'right', delay: 900, motion: 'sway', period: 7600, ...opts,
});
const flame = (x: number, base: number, w: number, delay = 800): Actor => ({ key: 'flame' + x, vb: [60, 90], x, base, w, draw: (t) => <Flame t={t} />, enter: 'fade', delay, motion: 'flicker', period: 2800 });

const sitting: Pose = { seat: 'sit', front: [26, 62], back: [22, 60] };
const listening: Pose = { seat: 'sit', head: -6, front: [28, 64], back: [22, 60] };
const withStaff: Pose = { front: [34, 96], back: [-6, 4], hold: 'staff' };
const teaching: Pose = { seat: 'sit', front: [118, 170], back: [22, 60] };

export const kathaScenes: Record<string, SceneSpec> = {
  gift: {
    id: 'gift',
    place: { hi: 'यज्ञ · पिता सब कुछ दान कर रहे हैं', en: 'The sacrifice · a father gives everything away' },
    actors: [
      sun(300, 200, 50), hills, cloud(80, 205, 0.3), ground,
      { key: 'cow1', vb: [120, 80], x: 318, base: 6, w: 96, draw: (t) => <Cow fill={t.mid} />, enter: 'right', delay: 300, motion: 'bob', period: 5200 },
      { key: 'cow2', vb: [120, 80], x: 262, base: 0, w: 84, draw: (t) => <Cow fill={t.far} />, enter: 'right', delay: 500, opacity: 0.9 },
      { key: 'altar', vb: [100, 120], x: 176, base: 0, w: 70, draw: (t) => <Altar fill={t.mid} />, enter: 'fade' },
      flame(176, 24, 30),
      { key: 'father', vb: [100, 140], x: 112, base: 0, w: 98, draw: (t) => <Figure pose={{ mark: 'sage', front: [84, 80], back: [-6, 4], hold: 'pot' }} fill={t.near} t={t} />, enter: 'left', delay: 500, motion: 'sway', period: 7000 },
      boy(48, { head: -8, front: [20, 30], back: [-4, 2] }, { delay: 1000 }),
    ],
  },
  sent: {
    id: 'sent',
    place: { hi: '"तुझे मृत्यु को देता हूँ"', en: '"I give you to Death"' },
    actors: [
      sun(310, 170, 30), hills, ground,
      { key: 'altar', vb: [100, 120], x: 72, base: 0, w: 60, draw: (t) => <Altar fill={t.mid} />, enter: 'fade' },
      flame(72, 20, 26),
      { key: 'father', vb: [100, 140], x: 122, base: 0, w: 98, draw: (t) => <Figure pose={{ mark: 'sage', front: [100, 96], back: [-6, 4] }} fill={t.near} t={t} />, enter: 'fade', delay: 300, motion: 'sway', period: 7000 },
      boy(250, { lean: 6, front: [34, 14], back: [-24, -8] }, { enter: 'fade', delay: 900, motion: 'bob', period: 3400 }),
      { key: 'birds', vb: [80, 26], x: 100, base: 200, w: 64, draw: (t) => <Birds stroke={t.near} />, enter: 'fade', motion: 'drift', period: 46000, phase: 0.4, opacity: 0.8 },
    ],
  },
  door: {
    id: 'door',
    place: { hi: 'मृत्यु का द्वार · तीन रातें, बिना अन्न-जल', en: "Death's door · three nights without food or water" },
    actors: [
      stars, moon(88, 196), ground, gate(238),
      boy(128, { seat: 'sit', head: 8, front: [26, 62], back: [22, 60] }, { enter: 'fade', motion: undefined }),
    ],
  },
  boons: {
    id: 'boons',
    place: { hi: 'यम लौटते हैं · तीन वर', en: 'Yama returns · three boons' },
    actors: [
      stars, moon(60, 200), ground, gate(290),
      yama(232, { front: [70, 100], back: [-8, 4], hold: 'staff' }),
      boy(126, { front: [150, 176], back: [150, 176] }, { enter: 'fade', delay: 300 }),
    ],
  },
  fire: {
    id: 'fire',
    place: { hi: 'दूसरा वर · वह अग्नि जो स्वर्ग ले जाती है', en: 'The second boon · the fire that leads to heaven' },
    actors: [
      stars, ground,
      { key: 'glow', vb: [200, 200], x: 195, base: 0, w: 190, draw: (t) => <Sun t={t} />, enter: 'fade' },
      { key: 'altar', vb: [100, 120], x: 195, base: 0, w: 92, draw: (t) => <Altar fill={t.mid} />, enter: 'fade' },
      flame(195, 30, 46, 500),
      yama(292, { front: [96, 110], back: [-8, 4], hold: 'staff' }),
      boy(96, listening, { enter: 'fade', delay: 300 }),
    ],
  },
  tempt: {
    id: 'tempt',
    place: { hi: 'तीसरा वर · "यह मत पूछो, नचिकेता"', en: 'The third boon · "Do not ask this, Nachiketa"' },
    actors: [
      sun(300, 190, 40), hills, ground,
      { key: 'el', vb: [130, 100], x: 330, base: 14, w: 104, draw: (t) => <Elephant fill={t.far} tusk={t.accent} />, enter: 'right', delay: 300, opacity: 0.95, flip: true },
      { key: 'horse', vb: [120, 110], x: 262, base: 2, w: 84, draw: (t) => <Horse fill={t.mid} />, enter: 'right', delay: 500, flip: true },
      yama(196, { front: [-70, -110], back: [60, 90] }, { delay: 700 }),
      boy(84, { front: [14, 6], back: [-6, 2] }, { enter: 'fade', delay: 300 }),
    ],
  },
  paths: {
    id: 'paths',
    place: { hi: 'दो रास्ते · जो अच्छा है, और जो अच्छा लगता है', en: 'Two paths · the good, and the pleasant' },
    actors: [
      sun(330, 150, 110), hills, ground,
      { key: 'fork', vb: [390, 110], x: 195, base: -22, w: 390, draw: (t) => <Fork t={t} />, enter: 'fade', delay: 400 },
      boy(146, { front: [60, 80], back: [-6, 2] }, { enter: 'left' }),
      yama(62, withStaff, { flip: false, enter: 'left', delay: 300, w: 96 }),
    ],
  },
  teach: {
    id: 'teach',
    place: { hi: 'यम सिखाते हैं · वह जो देखने में कठिन है', en: 'Yama teaches · what is hard to see' },
    actors: [
      stars, sun(195, 230, 10), ground,
      { key: 'tree', vb: [140, 170], x: 318, base: 0, w: 176, draw: (t) => <Tree fill={t.mid} />, enter: 'fade', delay: 200, motion: 'sway', period: 9000 },
      yama(250, teaching, { enter: 'fade', delay: 400, motion: undefined }),
      boy(130, listening, { enter: 'fade', delay: 600, motion: undefined }),
    ],
  },
  om: {
    id: 'om',
    place: { hi: 'वह एक अक्षर', en: 'The one syllable' },
    actors: [
      stars, sun(195, 250, 6), ground,
      { key: 'ringL', vb: [120, 120], x: 96, base: 80, w: 110, flip: true, draw: (t) => <SoundArcs stroke={t.accent} />, enter: 'fade', delay: 1200, motion: 'pulse', period: 3600 },
      { key: 'ringR', vb: [120, 120], x: 294, base: 80, w: 110, draw: (t) => <SoundArcs stroke={t.accent} />, enter: 'fade', delay: 1200, motion: 'pulse', period: 3600 },
      yama(272, teaching, { enter: 'fade', delay: 400, motion: undefined }),
      boy(146, sitting, { enter: 'fade', delay: 600, motion: undefined }),
    ],
  },
  cave: {
    id: 'cave',
    place: { hi: 'हृदय की गुफा में छिपा हुआ', en: 'Hidden in the cave of the heart' },
    actors: [
      stars, hills, ground,
      { key: 'cave', vb: [240, 200], x: 195, base: 0, w: 250, draw: (t) => <Cave fill={t.mid} inner={t.ground} />, enter: 'fade' },
      flame(195, 28, 26, 900),
      boy(110, sitting, { enter: 'fade', delay: 500, motion: undefined }),
    ],
  },
  chariot: {
    id: 'chariot',
    place: { hi: 'शरीर रथ है · बुद्धि सारथी', en: 'The body is a chariot · the mind holds the reins' },
    actors: [
      sun(300, 200, 50), hills, cloud(110, 206, 0.5), ground,
      {
        key: 'chariot', vb: [340, 200], x: 204, base: -4, w: 300,
        draw: (t) => <ChariotGroup t={t} flag={false} arjuna={{ mark: 'boy', seat: 'sit', front: [26, 62], back: [22, 60] }} krishna={{ mark: 'plain', front: [72, 84], back: [60, 80] }} />,
        enter: 'left', delay: 500, motion: 'bob', period: 5200,
      },
    ],
  },
  edge: {
    id: 'edge',
    place: { hi: '"उठो, जागो" · छुरे की धार जैसा मार्ग', en: '"Arise, awake" · a path like a razor\'s edge' },
    actors: [
      sun(322, 170, 110), stars,
      { key: 'ridge', vb: [390, 150], x: 195, base: -66, w: 390, draw: (t) => <Ridge fill={t.far} t={t} />, enter: 'fade' },
      boy(150, { lean: 8, front: [40, 20], back: [-30, -10] }, { base: 8, enter: 'left', motion: 'bob', period: 3200 }),
    ],
  },
  inward: {
    id: 'inward',
    place: { hi: 'इंद्रियाँ बाहर देखती हैं · कोई एक भीतर मुड़ता है', en: 'The senses look out · someone turns within' },
    actors: [
      sun(195, 220, 20), hills, cloud(300, 210, 0.2), ground,
      { key: 'tree', vb: [140, 170], x: 86, base: 0, w: 170, draw: (t) => <Tree fill={t.mid} />, enter: 'fade', delay: 200, motion: 'sway', period: 9000 },
      { key: 'birds', vb: [80, 26], x: 100, base: 204, w: 64, draw: (t) => <Birds stroke={t.near} />, enter: 'fade', motion: 'drift', period: 46000, phase: 0.2, opacity: 0.8 },
      boy(195, sitting, { enter: 'fade', delay: 500, motion: undefined, w: 74 }),
    ],
  },
  flame: {
    id: 'flame',
    place: { hi: 'अँगूठे भर का पुरुष · बिना धुएँ की लौ', en: 'A person the size of a thumb · a smokeless flame' },
    actors: [
      stars, ground,
      { key: 'glow', vb: [200, 200], x: 195, base: 0, w: 230, draw: (t) => <Sun t={t} />, enter: 'fade' },
      flame(195, 4, 84, 500),
      yama(310, teaching, { enter: 'fade', delay: 500, motion: undefined, w: 92 }),
      boy(84, sitting, { enter: 'fade', delay: 700, motion: undefined }),
    ],
  },
  rain: {
    id: 'rain',
    place: { hi: 'पर्वत पर गिरा जल · जल में मिला जल', en: 'Rain on the mountain · water poured into water' },
    actors: [
      { key: 'cloudA', vb: [160, 40], x: 120, base: 214, w: 210, draw: (t) => <Cloud fill={t.far} />, enter: 'fade' },
      { key: 'cloudB', vb: [160, 40], x: 280, base: 222, w: 200, draw: (t) => <Cloud fill={t.far} />, enter: 'fade' },
      { key: 'peak', vb: [260, 170], x: 195, base: -8, w: 320, draw: (t) => <Peak fill={t.mid} />, enter: 'fade' },
      { key: 'rain', vb: [390, 260], x: 195, base: -20, w: 390, draw: (t) => <Rain stroke={t.accent} />, enter: 'fade', delay: 500, motion: 'fall', period: 3200 },
      ground,
      { key: 'water', vb: [390, 30], x: 195, base: -30, w: 390, draw: (t) => <Water stroke={t.accent} />, enter: 'fade', delay: 600, motion: 'bob', period: 6000 },
    ],
  },
  city: {
    id: 'city',
    place: { hi: 'ग्यारह द्वारों का नगर', en: 'The city of eleven gates' },
    actors: [
      sun(300, 190, 60), hills, cloud(90, 210, 0.6), ground,
      { key: 'city', vb: [300, 150], x: 195, base: 0, w: 330, draw: (t) => <City fill={t.mid} t={t} />, enter: 'fade', delay: 200 },
      { key: 'birds', vb: [80, 26], x: 100, base: 196, w: 64, draw: (t) => <Birds stroke={t.near} />, enter: 'fade', motion: 'drift', period: 46000, phase: 0.5, opacity: 0.8 },
    ],
  },
  forms: {
    id: 'forms',
    place: { hi: 'एक ही अग्नि · हर रूप में उसी का रूप', en: 'One fire · taking the shape of every form' },
    actors: [
      stars, ground,
      { key: 'lamps', vb: [260, 60], x: 195, base: 4, w: 300, draw: (t) => <Lamps fill={t.near} t={t} />, enter: 'fade', delay: 700, motion: 'flicker', period: 3000 },
      flame(195, 96, 60, 300),
    ],
  },
  light: {
    id: 'light',
    place: { hi: 'वहाँ सूर्य नहीं चमकता · उसी के प्रकाश से सब प्रकाशित', en: 'The sun does not shine there · all shines by that light' },
    actors: [
      stars, moon(70, 190),
      { key: 'glowA', vb: [200, 200], x: 215, base: -40, w: 300, draw: (t) => <Sun t={t} />, enter: 'fade', motion: 'pulse', period: 9000, opacity: 0.9 },
      sun(215, 180, 20), ground,
      boy(120, sitting, { enter: 'fade', delay: 500, motion: undefined }),
    ],
  },
  roots: {
    id: 'roots',
    place: { hi: 'वह वृक्ष जिसकी जड़ ऊपर है', en: 'The tree whose root is above' },
    actors: [
      stars, hills, ground,
      { key: 'tree', vb: [200, 230], x: 220, base: 20, w: 210, draw: (t) => <RootTree fill={t.mid} t={t} />, enter: 'fade', delay: 300, motion: 'sway', period: 10000 },
      yama(322, withStaff, { enter: 'fade', delay: 500, w: 92 }),
      boy(80, { head: -14, front: [14, 6], back: [-6, 2] }, { enter: 'fade', delay: 700 }),
    ],
  },
  still: {
    id: 'still',
    place: { hi: 'जब पाँचों इंद्रियाँ और मन ठहर जाते हैं', en: 'When the five senses and the mind are still' },
    actors: [
      sun(195, 240, 8), hills, ground,
      { key: 'water', vb: [390, 30], x: 195, base: -30, w: 390, draw: (t) => <Water stroke={t.accent} />, enter: 'fade', delay: 600, motion: 'bob', period: 7000 },
      boy(195, sitting, { enter: 'fade', delay: 400, motion: undefined, w: 78 }),
    ],
  },
  free: {
    id: 'free',
    place: { hi: 'नचिकेता लौटता है · मृत्यु से मुक्त', en: 'Nachiketa goes back · free of death' },
    actors: [
      sun(318, 230, 24), hills, cloud(150, 212, 0.3), ground, gate(70),
      yama(92, { front: [118, 160], back: [-8, 4], hold: 'none' }, { flip: false, enter: 'fade', delay: 300, w: 96 }),
      boy(236, { front: [36, 16], back: [-26, -8] }, { enter: 'left', delay: 800, motion: 'bob', period: 3400 }),
      { key: 'birds', vb: [80, 26], x: 100, base: 200, w: 64, draw: (t) => <Birds stroke={t.near} />, enter: 'fade', motion: 'drift', period: 46000, phase: 0.5, opacity: 0.8 },
    ],
  },
};

// Which scene each verse shows: [first verse, last verse, scene].
const ranges: [string, string, string][] = [
  ['1.1.1', '1.1.3', 'gift'],
  ['1.1.4', '1.1.6', 'sent'],
  ['1.1.7', '1.1.8', 'door'],
  ['1.1.9', '1.1.11', 'boons'],
  ['1.1.12', '1.1.19', 'fire'],
  ['1.1.20', '1.1.29', 'tempt'],
  ['1.2.1', '1.2.6', 'paths'],
  ['1.2.7', '1.2.14', 'teach'],
  ['1.2.15', '1.2.17', 'om'],
  ['1.2.18', '1.2.25', 'cave'],
  ['1.3.1', '1.3.2', 'teach'],
  ['1.3.3', '1.3.9', 'chariot'],
  ['1.3.10', '1.3.13', 'cave'],
  ['1.3.14', '1.3.14', 'edge'],
  ['1.3.15', '1.3.17', 'teach'],
  ['2.1.1', '2.1.2', 'inward'],
  ['2.1.3', '2.1.11', 'teach'],
  ['2.1.12', '2.1.13', 'flame'],
  ['2.1.14', '2.1.15', 'rain'],
  ['2.2.1', '2.2.7', 'city'],
  ['2.2.8', '2.2.12', 'forms'],
  ['2.2.13', '2.2.15', 'light'],
  ['2.3.1', '2.3.5', 'roots'],
  ['2.3.6', '2.3.13', 'still'],
  ['2.3.14', '2.3.17', 'flame'],
  ['2.3.18', '2.3.18', 'free'],
];
const key = (ref: string) => {
  const [a, v, n] = ref.split('.').map(Number);
  return a * 10000 + v * 100 + n;
};
export function kathaSceneFor(ref: string): string | undefined {
  const k = key(ref);
  return ranges.find(([a, b]) => k >= key(a) && k <= key(b))?.[2];
}
