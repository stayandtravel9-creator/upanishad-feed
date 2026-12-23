import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { c, f } from '../theme';

// Progress as a ring with the number inside. `value` is 0..1.
export function Ring({ value, size = 62, label }: { value: number; size?: number; label: string }) {
  const r = size / 2 - 5;
  const len = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }} accessibilityLabel={label}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.line} strokeWidth={5} />
        {v > 0 && <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.accent} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - v)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />}
      </Svg>
      <Text style={{ fontFamily: f.semi, fontSize: 13.5, color: c.text }}>{label}</Text>
    </View>
  );
}
