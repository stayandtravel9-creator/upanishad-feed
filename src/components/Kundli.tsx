import React from 'react';
import Svg, { Path, Rect, Text as SvgText } from 'react-native-svg';
import { c, f } from '../theme';
import { Lang } from '../types';
import { Chart, Graha, GRAHAS } from '../jyotish/astro';

// The birth chart drawn the North Indian way: a square of twelve houses, the first house
// in the top diamond, the rest counted anticlockwise. Each house shows its sign number
// and the grahas in it.
const CENTRE: [number, number][] = [
  [150, 78], [76, 34], [34, 78], [76, 150], [34, 224], [76, 268], [150, 224], [224, 268], [266, 224], [224, 150], [266, 78], [224, 34],
];
const SIGN_AT: [number, number][] = [
  [150, 138], [76, 64], [60, 80], [136, 154], [60, 226], [76, 242], [150, 170], [224, 242], [240, 226], [164, 154], [240, 80], [224, 64],
];
export const SHORT: Record<Graha, { hi: string; en: string }> = {
  sun: { hi: 'सू', en: 'Su' }, moon: { hi: 'चं', en: 'Mo' }, mars: { hi: 'मं', en: 'Ma' }, mercury: { hi: 'बु', en: 'Me' }, jupiter: { hi: 'गु', en: 'Ju' },
  venus: { hi: 'शु', en: 'Ve' }, saturn: { hi: 'श', en: 'Sa' }, rahu: { hi: 'रा', en: 'Ra' }, ketu: { hi: 'के', en: 'Ke' },
};

export function Kundli({ chart, lang, size }: { chart: Chart; lang: Lang; size: number }) {
  const inHouse = (h: number) => GRAHAS.filter((g) => chart.placements[g].house === h);
  return (
    <Svg width={size} height={size} viewBox="0 0 300 300" accessibilityLabel="Kundli">
      <Rect x={2} y={2} width={296} height={296} rx={16} fill={c.panel} stroke={c.border} strokeWidth={1.4} />
      <Path d="M150 2L224 76L150 150L76 76Z" fill={c.accent} opacity={0.14} />
      <Path d="M8 8L292 292M292 8L8 292M150 2L298 150L150 298L2 150Z" fill="none" stroke={c.border} strokeWidth={1.3} />
      {CENTRE.map(([x, y], i) => {
        const list = inHouse(i + 1);
        const rows = list.length > 2 ? [list.slice(0, 2), list.slice(2)] : [list];
        return (
          <React.Fragment key={i}>
            <SvgText x={SIGN_AT[i][0]} y={SIGN_AT[i][1]} fontSize={10.5} fontFamily={f.regular} fill={c.muted} textAnchor="middle">
              {((chart.lagnaSign + i) % 12) + 1}
            </SvgText>
            {rows.map((row, r) => (
              <SvgText key={r} x={x} y={y + (r - (rows.length - 1) / 2) * 17 + 5} fontSize={15} fontFamily={f.semi} fill={c.text} textAnchor="middle">
                {row.map((g) => SHORT[g][lang]).join(' ')}
              </SvgText>
            ))}
          </React.Fragment>
        );
      })}
    </Svg>
  );
}
