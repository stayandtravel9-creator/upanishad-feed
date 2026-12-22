import React from 'react';
import { Circle, Ellipse, G, Line, Path, Polyline, Rect } from 'react-native-svg';
import { Tones } from '../theme';

// The paper-cut parts every scene is built from. See docs/scenes.md.
// Each part is drawn in its own box (`vb`), facing right, standing on the bottom edge.
// Figures use a 100 x 140 box.

const rad = (deg: number) => (deg * Math.PI) / 180;

// An arm: shoulder -> elbow -> hand. Angles: 0 = straight down, 90 = forward, 180 = up.
function arm(sx: number, sy: number, upper: number, fore: number): { points: string; hand: [number, number] } {
  const ex = sx + 21 * Math.sin(rad(upper));
  const ey = sy + 21 * Math.cos(rad(upper));
  const hx = ex + 19 * Math.sin(rad(fore));
  const hy = ey + 19 * Math.cos(rad(fore));
  return { points: `${sx},${sy} ${ex},${ey} ${hx},${hy}`, hand: [hx, hy] };
}

export type Pose = {
  seat?: 'stand' | 'sit' | 'throne';
  lean?: number; // upper body tips forward, degrees
  head?: number; // head drops, degrees
  front?: [number, number]; // front arm: upper, fore
  back?: [number, number]; // back arm
  mark?: 'krishna' | 'king' | 'warrior' | 'plain' | 'boy' | 'yama' | 'sage';
  hold?: 'bow' | 'bow-low' | 'bow-drawn' | 'conch' | 'staff' | 'pot' | 'none';
};

// One human figure. `fill` is the paper tone; accent lines pick out the character's mark.
export function Figure({ pose, fill, t, x = 0, y = 0, s = 1, flip = false }: { pose: Pose; fill: string; t: Tones; x?: number; y?: number; s?: number; flip?: boolean }) {
  const seat = pose.seat || 'stand';
  const drop = seat === 'sit' ? 44 : seat === 'throne' ? 22 : 0;
  const front = arm(56, 41, ...(pose.front || [12, 4]));
  const back = arm(45, 41, ...(pose.back || [-8, 2]));
  const mark = pose.mark || 'plain';
  const [hx, hy] = front.hand;
  return (
    <G transform={`translate(${x} ${y}) scale(${s})${flip ? ' translate(100 0) scale(-1 1)' : ''}`}>
      {seat === 'stand' && <Path d="M41 70 L59 70 L65 134 L53 134 L50 98 L47 134 L35 134 Z" fill={fill} />}
      {seat === 'sit' && <Path d="M24 138 Q28 116 45 113 L55 113 Q72 116 76 138 Q50 143 24 138 Z" fill={fill} />}
      {seat === 'throne' && <Path d="M41 92 L60 90 L82 96 L82 136 L71 136 L71 106 L43 108 Z" fill={fill} />}
      <G transform={`translate(0 ${drop}) rotate(${pose.lean || 0} 50 72)`}>
        <Polyline points={back.points} fill="none" stroke={fill} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M38 37 Q50 32 62 37 L59 73 L41 73 Z" fill={fill} />
        <G transform={`rotate(${pose.head || 0} 50 32)`}>
          <Rect x={47} y={29} width={6} height={7} fill={fill} />
          <Circle cx={50} cy={21} r={9.5} fill={fill} />
          {mark === 'warrior' && <Circle cx={46} cy={10.5} r={4.2} fill={fill} />}
          {mark === 'boy' && <Path d="M48 12 Q44 4 50 2 Q52 8 51 12 Z" fill={fill} />}
          {mark === 'sage' && (
            <>
              <Circle cx={50} cy={9.5} r={4.6} fill={fill} />
              <Path d="M52 26 L60 27 L56 40 Z" fill={fill} />
            </>
          )}
          {mark === 'yama' && (
            <>
              <Path d="M41 14 L43 6 L57 6 L59 14 Z" fill={t.accent} opacity={0.9} />
              <Path d="M43 7 Q32 4 33 -8 Q38 0 46 2 Z" fill={t.accent} opacity={0.9} />
              <Path d="M57 7 Q68 4 67 -8 Q62 0 54 2 Z" fill={t.accent} opacity={0.9} />
            </>
          )}
          {mark === 'king' && <Path d="M40 14 L42 3 L46 10 L50 1 L54 10 L58 3 L60 14 Z" fill={t.accent} opacity={0.85} />}
          {mark === 'krishna' && (
            <>
              <Path d="M41 14 L44 4 L50 -3 L56 4 L59 14 Z" fill={t.accent} opacity={0.9} />
              <Ellipse cx={45} cy={-7} rx={3.2} ry={7.5} fill={t.accent} opacity={0.9} transform="rotate(-24 45 -7)" />
            </>
          )}
        </G>
        <Polyline points={front.points} fill="none" stroke={fill} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" />
        {pose.hold === 'bow' && (
          <>
            <Path d={`M${hx} ${hy - 34} Q${hx + 20} ${hy} ${hx} ${hy + 34}`} fill="none" stroke={t.accent} strokeWidth={2.4} strokeLinecap="round" />
            <Line x1={hx} y1={hy - 34} x2={hx} y2={hy + 34} stroke={t.accent} strokeWidth={0.8} opacity={0.7} />
          </>
        )}
        {pose.hold === 'bow-low' && (
          <Path d={`M${hx - 6} ${hy - 8} Q${hx + 22} ${hy + 14} ${hx + 2} ${hy + 50}`} fill="none" stroke={t.accent} strokeWidth={2.4} strokeLinecap="round" />
        )}
        {pose.hold === 'bow-drawn' && (
          <>
            <Path d={`M${hx} ${hy - 32} Q${hx + 20} ${hy} ${hx} ${hy + 32}`} fill="none" stroke={t.accent} strokeWidth={2.4} strokeLinecap="round" />
            <Polyline points={`${hx},${hy - 32} ${back.hand[0]},${back.hand[1]} ${hx},${hy + 32}`} fill="none" stroke={t.accent} strokeWidth={0.8} opacity={0.7} />
            <Line x1={back.hand[0]} y1={back.hand[1]} x2={hx + 16} y2={hy} stroke={t.accent} strokeWidth={1.2} />
          </>
        )}
        {pose.hold === 'staff' && <Line x1={hx} y1={hy - 58} x2={hx} y2={hy + 62} stroke={t.accent} strokeWidth={2.2} strokeLinecap="round" />}
        {pose.hold === 'pot' && <Path d={`M${hx - 6} ${hy - 2} Q${hx - 9} ${hy + 12} ${hx} ${hy + 12} Q${hx + 9} ${hy + 12} ${hx + 6} ${hy - 2} Z`} fill={t.accent} opacity={0.85} />}
        {pose.hold === 'conch' && <Path d={`M${hx - 3} ${hy - 4} Q${hx + 6} ${hy - 9} ${hx + 13} ${hy - 2} Q${hx + 6} ${hy + 6} ${hx - 3} ${hy + 3} Z`} fill={t.accent} opacity={0.9} />}
      </G>
    </G>
  );
}

// A horse, 120 x 110.
export function Horse({ fill, x = 0, y = 0, s = 1 }: { fill: string; x?: number; y?: number; s?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Path d="M23 52 Q8 60 12 86" fill="none" stroke={fill} strokeWidth={5} strokeLinecap="round" />
      <Ellipse cx={52} cy={56} rx={30} ry={13} fill={fill} />
      <Path d="M70 50 L83 21 L96 28 L86 64 Z" fill={fill} />
      <Path d="M83 21 L104 30 L107 38 L92 41 L87 31 Z" fill={fill} />
      <Path d="M85 22 L89 11 L93 23 Z" fill={fill} />
      <G stroke={fill} strokeWidth={5.5} strokeLinecap="round">
        <Line x1={33} y1={62} x2={27} y2={106} />
        <Line x1={42} y1={64} x2={47} y2={106} />
        <Line x1={66} y1={64} x2={61} y2={106} />
        <Line x1={75} y1={62} x2={84} y2={104} />
      </G>
    </G>
  );
}

// The chariot with its two riders and two horses, 340 x 200. This is one piece so the
// riders always sit right. `arjuna` and `krishna` are poses; Krishna can turn to face Arjuna.
export function ChariotGroup({ t, arjuna, krishna, krishnaTurned = false, flag = true }: { t: Tones; arjuna: Pose; krishna: Pose; krishnaTurned?: boolean; flag?: boolean }) {
  const spokes = Array.from({ length: 8 }, (_, i) => i * 22.5);
  return (
    <>
      {/* flag */}
      {flag && (
        <>
          <Line x1={46} y1={124} x2={46} y2={14} stroke={t.near} strokeWidth={3} strokeLinecap="round" />
          <Path d="M47 16 L86 27 L47 40 Z" fill={t.accent} opacity={0.75} />
        </>
      )}
      {/* horses, the far one a shade back */}
      <Horse fill={t.mid} x={222} y={80} s={1.0} />
      <Horse fill={t.near} x={196} y={90} s={1.0} />
      {/* riders */}
      <Figure pose={{ mark: 'warrior', ...arjuna }} fill={t.near} t={t} x={38} y={arjuna.seat === 'sit' ? 8 : 5} s={0.85} />
      <Figure pose={{ mark: 'krishna', seat: 'sit', ...krishna }} fill={t.near} t={t} x={104} y={12} s={0.8} flip={krishnaTurned} />
      {/* reins */}
      {!krishnaTurned && <Path d="M172 96 Q210 100 286 118" fill="none" stroke={t.accent} strokeWidth={0.9} opacity={0.7} />}
      {/* body and yoke */}
      <Path d="M36 124 L156 124 L156 114 L36 114 Z" fill={t.near} />
      <Path d="M156 124 Q178 110 174 72 L166 72 Q168 104 150 114 Z" fill={t.near} />
      <Rect x={36} y={78} width={5} height={38} fill={t.near} />
      <Line x1={156} y1={128} x2={232} y2={140} stroke={t.near} strokeWidth={4} strokeLinecap="round" />
      {/* wheel */}
      <Circle cx={96} cy={160} r={33} fill="none" stroke={t.near} strokeWidth={5} />
      {spokes.map((a) => (
        <Line key={a} x1={96 - 31 * Math.cos(rad(a))} y1={160 - 31 * Math.sin(rad(a))} x2={96 + 31 * Math.cos(rad(a))} y2={160 + 31 * Math.sin(rad(a))} stroke={t.near} strokeWidth={2.2} />
      ))}
      <Circle cx={96} cy={160} r={6} fill={t.accent} opacity={0.8} />
    </>
  );
}

// A row of soldiers with spears and a few banners. Width = n * 15 + 10, height 80.
export function ArmyRow({ fill, n, seed = 1, banner }: { fill: string; n: number; seed?: number; banner: string }) {
  let r = seed * 9301 + 49297;
  const rnd = () => ((r = (r * 233280 + 49297) % 2147483647) / 2147483647);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = 5 + i * 15;
        const h = rnd();
        const flag = h > 0.86;
        const top = flag ? 2 : 8 + h * 12;
        return (
          <G key={i}>
            <Line x1={x + 12} y1={78} x2={x + 12} y2={top} stroke={fill} strokeWidth={1.3} />
            {flag && <Path d={`M${x + 12} 3 L${x + 26} 9 L${x + 12} 16 Z`} fill={banner} opacity={0.6} />}
            <Circle cx={x + 7} cy={30 + h * 3} r={3.6} fill={fill} />
            <Path d={`M${x + 2.5} ${35 + h * 3} L${x + 11.5} ${35 + h * 3} L${x + 12.5} 80 L${x + 1.5} 80 Z`} fill={fill} />
            <Circle cx={x + 5} cy={48 + h * 3} r={4.8} fill={fill} />
          </G>
        );
      })}
    </>
  );
}

// An elephant with a howdah, 130 x 100.
export function Elephant({ fill, tusk }: { fill: string; tusk: string }) {
  return (
    <>
      <Path d="M20 44 Q22 24 52 22 L82 22 Q100 24 100 46 L100 70 L22 70 Z" fill={fill} />
      <Circle cx={100} cy={42} r={18} fill={fill} />
      <Path d="M112 48 Q124 62 114 88" fill="none" stroke={fill} strokeWidth={9} strokeLinecap="round" />
      <Rect x={26} y={64} width={13} height={34} fill={fill} />
      <Rect x={46} y={64} width={13} height={34} fill={fill} />
      <Rect x={70} y={64} width={13} height={34} fill={fill} />
      <Rect x={87} y={64} width={13} height={34} fill={fill} />
      <Path d="M40 22 L44 6 L72 6 L76 22 Z" fill={fill} />
      <Path d="M108 54 L120 60" stroke={tusk} strokeWidth={2} strokeLinecap="round" opacity={0.8} />
    </>
  );
}

// Rolling ground with far hills, 390 wide.
export const Hills = ({ fill }: { fill: string }) => <Path d="M0 60 Q40 20 90 44 Q140 8 200 40 Q250 14 300 42 Q350 22 390 46 L390 90 L0 90 Z" fill={fill} />;
export const Ground = ({ fill }: { fill: string }) => <Path d="M0 10 Q100 0 200 8 Q300 14 390 4 L390 90 L0 90 Z" fill={fill} />;
export const Sun = ({ t }: { t: Tones }) => (
  <>
    <Circle cx={100} cy={100} r={78} fill={t.accent} opacity={0.13} />
    <Circle cx={100} cy={100} r={96} fill="none" stroke={t.accent} strokeWidth={1} opacity={0.22} />
  </>
);
export const Cloud = ({ fill }: { fill: string }) => (
  <G opacity={0.7}>
    <Ellipse cx={50} cy={24} rx={46} ry={10} fill={fill} />
    <Ellipse cx={96} cy={18} rx={40} ry={12} fill={fill} />
    <Ellipse cx={128} cy={26} rx={30} ry={8} fill={fill} />
  </G>
);
export const Birds = ({ stroke }: { stroke: string }) => (
  <G fill="none" stroke={stroke} strokeWidth={1.4} strokeLinecap="round">
    <Path d="M2 10 Q8 2 14 10 Q20 2 26 10" />
    <Path d="M34 22 Q39 16 44 22 Q49 16 54 22" />
    <Path d="M60 6 Q64 1 68 6 Q72 1 76 6" />
  </G>
);
// Sound spreading from a conch, 120 x 120, centre left.
export const SoundArcs = ({ stroke }: { stroke: string }) => (
  <G fill="none" stroke={stroke} strokeLinecap="round">
    <Path d="M30 40 Q44 60 30 80" strokeWidth={1.6} opacity={0.8} />
    <Path d="M52 26 Q76 60 52 94" strokeWidth={1.4} opacity={0.55} />
    <Path d="M76 12 Q110 60 76 108" strokeWidth={1.2} opacity={0.35} />
  </G>
);
// Palace: two pillars and an arch, 260 x 200.
export const Palace = ({ fill }: { fill: string }) => (
  <>
    <Rect x={14} y={40} width={22} height={160} fill={fill} />
    <Rect x={224} y={40} width={22} height={160} fill={fill} />
    <Rect x={6} y={30} width={38} height={12} fill={fill} />
    <Rect x={216} y={30} width={38} height={12} fill={fill} />
    <Path d="M14 40 Q130 -40 246 40 L246 30 Q130 -56 14 30 Z" fill={fill} />
  </>
);
// A throne, 100 x 140, drawn behind a figure in the `throne` pose.
export const Throne = ({ fill }: { fill: string }) => (
  <>
    <Path d="M18 136 L18 30 Q34 10 50 30 L50 100 L86 100 L86 136 Z" fill={fill} />
    <Rect x={12} y={132} width={80} height={8} fill={fill} />
  </>
);
// A tree, 140 x 170.
export const Tree = ({ fill }: { fill: string }) => (
  <>
    <Path d="M64 170 Q70 120 62 86 L78 86 Q72 120 80 170 Z" fill={fill} />
    <Circle cx={70} cy={58} r={40} fill={fill} />
    <Circle cx={36} cy={76} r={26} fill={fill} />
    <Circle cx={106} cy={74} r={28} fill={fill} />
  </>
);
// A tortoise, 60 x 30.
export const Tortoise = ({ fill }: { fill: string }) => (
  <>
    <Path d="M8 24 Q10 4 30 4 Q50 4 52 24 Z" fill={fill} />
    <Ellipse cx={55} cy={19} rx={5} ry={3.6} fill={fill} />
    <Rect x={14} y={23} width={6} height={6} fill={fill} />
    <Rect x={40} y={23} width={6} height={6} fill={fill} />
  </>
);
// Slow water lines, 390 x 30.
export const Water = ({ stroke }: { stroke: string }) => (
  <G fill="none" stroke={stroke} strokeWidth={1} opacity={0.5} strokeLinecap="round">
    <Path d="M0 8 Q30 2 60 8 T120 8 T180 8 T240 8 T300 8 T360 8 T420 8" />
    <Path d="M-20 20 Q10 14 40 20 T100 20 T160 20 T220 20 T280 20 T340 20 T400 20" />
  </G>
);
// A bow lying on the ground, 70 x 20.
export const BowDown = ({ stroke }: { stroke: string }) => <Path d="M4 16 Q35 -8 66 16" fill="none" stroke={stroke} strokeWidth={2.4} strokeLinecap="round" />;

// ---- pieces first drawn for the Katha Upanishad ----

// A sacrificial fire on a stepped altar, 100 x 120. The flame is its own piece so it can flicker.
export const Altar = ({ fill }: { fill: string }) => (
  <>
    <Rect x={14} y={98} width={72} height={22} fill={fill} />
    <Rect x={24} y={84} width={52} height={16} fill={fill} />
  </>
);
// A flame, 60 x 90, standing on the bottom edge.
export const Flame = ({ t }: { t: Tones }) => (
  <>
    <Path d="M30 0 Q52 34 46 60 Q44 88 30 90 Q16 88 14 60 Q8 34 30 0 Z" fill={t.accent} opacity={0.55} />
    <Path d="M30 34 Q42 56 38 72 Q36 88 30 90 Q24 88 22 72 Q18 56 30 34 Z" fill={t.accent} opacity={0.9} />
  </>
);
// A cow, 120 x 80, facing right.
export const Cow = ({ fill }: { fill: string }) => (
  <>
    <Path d="M18 30 Q20 20 40 20 L84 20 Q96 20 98 34 L98 52 L18 52 Z" fill={fill} />
    <Path d="M36 20 Q44 10 54 20 Z" fill={fill} />
    <Path d="M92 24 L108 18 L116 30 L110 40 L96 38 Z" fill={fill} />
    <Path d="M104 19 Q104 9 112 8" fill="none" stroke={fill} strokeWidth={3} strokeLinecap="round" />
    <Path d="M18 30 Q8 36 10 58" fill="none" stroke={fill} strokeWidth={3} strokeLinecap="round" />
    <Rect x={24} y={50} width={7} height={30} fill={fill} />
    <Rect x={38} y={50} width={7} height={30} fill={fill} />
    <Rect x={76} y={50} width={7} height={30} fill={fill} />
    <Rect x={89} y={50} width={7} height={30} fill={fill} />
  </>
);
// The door of Death's house: a tall dark gateway, 200 x 240.
export const Gate = ({ fill, inner }: { fill: string; inner: string }) => (
  <>
    <Path d="M10 240 L10 60 L0 60 L0 44 L200 44 L200 60 L190 60 L190 240 Z" fill={fill} />
    <Path d="M-6 44 L100 0 L206 44 Z" fill={fill} />
    <Path d="M56 240 L56 118 Q100 70 144 118 L144 240 Z" fill={inner} />
  </>
);
// A crescent moon, 80 x 80.
export const Moon = ({ t, cut }: { t: Tones; cut: string }) => (
  <>
    <Circle cx={40} cy={40} r={30} fill={t.accent} opacity={0.5} />
    <Circle cx={52} cy={34} r={27} fill={cut} />
  </>
);
// Stars, 390 x 120.
export const Stars = ({ t }: { t: Tones }) => (
  <G fill={t.accent} opacity={0.55}>
    {[[30, 20], [78, 64], [120, 14], [166, 48], [214, 22], [250, 78], [292, 34], [330, 10], [364, 62], [52, 96], [196, 100], [312, 92]].map(([x, y], i) => (
      <Circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.1} />
    ))}
  </G>
);
// A road that forks: one branch climbs, one goes down, 390 x 110.
export const Fork = ({ t }: { t: Tones }) => (
  <G fill="none" strokeLinecap="round">
    <Path d="M0 96 L150 92" stroke={t.mid} strokeWidth={9} />
    <Path d="M150 92 Q250 84 380 18" stroke={t.accent} strokeWidth={2.4} opacity={0.8} />
    <Path d="M150 92 Q260 100 390 104" stroke={t.mid} strokeWidth={9} />
  </G>
);
// A narrow ridge, sharp as a razor's edge, 390 x 150.
export const Ridge = ({ fill, t }: { fill: string; t: Tones }) => (
  <>
    <Path d="M0 150 L0 112 L120 84 L250 40 L390 6 L390 150 Z" fill={fill} />
    <Path d="M0 112 L120 84 L250 40 L390 6" fill="none" stroke={t.accent} strokeWidth={1.2} opacity={0.6} />
  </>
);
// Rain, 390 x 260: slanted strokes. Moved by the `fall` motion.
export const Rain = ({ stroke }: { stroke: string }) => (
  <G stroke={stroke} strokeWidth={1.2} strokeLinecap="round" opacity={0.55}>
    {Array.from({ length: 44 }, (_, i) => {
      const x = (i * 53) % 390;
      const y = (i * 97) % 240;
      return <Line key={i} x1={x} y1={y} x2={x - 5} y2={y + 16} />;
    })}
  </G>
);
// A peak for the rain to fall on, 260 x 170.
export const Peak = ({ fill }: { fill: string }) => <Path d="M0 170 L70 80 L104 104 L150 10 L200 90 L226 70 L260 170 Z" fill={fill} />;
// The city of eleven gates, 300 x 150.
export const City = ({ fill, t }: { fill: string; t: Tones }) => (
  <>
    <Path d="M0 150 L0 70 L16 70 L16 56 L30 56 L30 70 L60 70 L60 40 L72 22 L84 40 L84 70 L118 70 L118 30 L150 4 L182 30 L182 70 L214 70 L214 44 L226 28 L238 44 L238 70 L270 70 L270 56 L284 56 L284 70 L300 70 L300 150 Z" fill={fill} />
    <G fill={t.accent} opacity={0.7}>
      {[10, 36, 66, 96, 126, 143, 160, 190, 220, 250, 278].map((x, i) => (
        <Path key={i} d={`M${x} 150 L${x} ${i === 5 ? 104 : 122} Q${x + 6} ${i === 5 ? 92 : 112} ${x + 12} ${i === 5 ? 104 : 122} L${x + 12} 150 Z`} />
      ))}
    </G>
  </>
);
// The tree with its root above and branches below, 200 x 230.
export const RootTree = ({ fill, t }: { fill: string; t: Tones }) => (
  <>
    <G fill="none" stroke={t.accent} strokeWidth={1.6} strokeLinecap="round" opacity={0.75}>
      <Path d="M100 44 Q90 20 60 8" />
      <Path d="M100 44 Q100 18 104 2" />
      <Path d="M100 44 Q114 22 142 10" />
      <Path d="M100 44 Q76 30 44 30" />
      <Path d="M100 44 Q128 32 158 32" />
    </G>
    <Path d="M92 40 L108 40 L106 120 L94 120 Z" fill={fill} />
    <Circle cx={100} cy={150} r={46} fill={fill} />
    <Circle cx={56} cy={136} r={32} fill={fill} />
    <Circle cx={146} cy={138} r={34} fill={fill} />
    <Circle cx={80} cy={188} r={30} fill={fill} />
    <Circle cx={126} cy={190} r={28} fill={fill} />
  </>
);
// A row of small lamps: one fire, many forms. 260 x 60.
export const Lamps = ({ fill, t }: { fill: string; t: Tones }) => (
  <>
    {[20, 75, 130, 185, 240].map((x) => (
      <G key={x}>
        <Path d={`M${x - 14} 44 Q${x} 62 ${x + 14} 44 Z`} fill={fill} />
        <Path d={`M${x} 14 Q${x + 8} 32 ${x} 44 Q${x - 8} 32 ${x} 14 Z`} fill={t.accent} opacity={0.85} />
      </G>
    ))}
  </>
);
// The mouth of a cave, 240 x 200: the "secret place" of the heart.
export const Cave = ({ fill, inner }: { fill: string; inner: string }) => (
  <>
    <Path d="M0 200 L10 90 Q40 10 120 4 Q204 10 232 96 L240 200 Z" fill={fill} />
    <Path d="M52 200 L58 118 Q76 52 122 50 Q170 54 184 120 L190 200 Z" fill={inner} />
  </>
);
