import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { c, themed } from '../theme';

// The background of a verse card: slow rings that spread outward like a ripple
// on still water. One full ripple takes 14 seconds, so it is felt more than seen.
// It runs only on the card in view, and stays still if the phone is set to reduce motion.
const RINGS = 4;
const SIZE = 340;
const STEPS = 28;
const scaleAt = (p: number) => 0.45 + 1.45 * p;
const opacityAt = (p: number) => (p < 0.25 ? (p / 0.25) * 0.34 : ((1 - p) / 0.75) * 0.34);

export function LivingRings({ active }: { active: boolean }) {
  const t = useRef(new Animated.Value(0)).current;
  const [still, setStill] = useState(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setStill).catch(() => {});
  }, []);

  useEffect(() => {
    if (!active || still) return;
    const loop = Animated.loop(
      Animated.timing(t, { toValue: 1, duration: 14000, easing: Easing.linear, useNativeDriver: Platform.OS !== 'web' }),
    );
    loop.start();
    return () => loop.stop();
  }, [active, still, t]);

  const input = Array.from({ length: STEPS + 1 }, (_, k) => k / STEPS);
  return (
    <View style={st.wrap} pointerEvents="none">
      {Array.from({ length: RINGS }, (_, i) => {
        const phase = (k: number) => (k + i / RINGS) % 1; // each ring starts a quarter-turn later
        return (
          <Animated.View
            key={i}
            style={[
              st.ring,
              {
                opacity: t.interpolate({ inputRange: input, outputRange: input.map((k) => opacityAt(phase(k))) }),
                transform: [{ scale: t.interpolate({ inputRange: input, outputRange: input.map((k) => scaleAt(phase(k))) }) }],
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  ring: { position: 'absolute', width: SIZE, height: SIZE, borderRadius: SIZE / 2, borderWidth: 1, borderColor: c.accent },
}));
