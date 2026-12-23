import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import Svg from 'react-native-svg';
import { tone, Tones, themed } from '../theme';
import { Bi } from '../types';

// The paper-cut stage at the bottom of a verse card. A scene is a list of actors;
// each actor is one drawn piece that enters when the card comes into view and then
// moves a little on its own. See docs/scenes.md for the rules.

export type Actor = {
  key: string;
  vb: [number, number]; // the piece's own drawing box
  x: number; // centre, on a 390-wide stage
  base: number; // how far its feet are above the ground line
  w: number; // width on a 390-wide stage
  draw: (t: Tones) => React.ReactNode;
  enter?: 'left' | 'right' | 'fade';
  delay?: number; // ms before it enters
  motion?: 'sway' | 'bob' | 'drift' | 'pulse' | 'flicker' | 'fall';
  period?: number; // ms for one loop of its motion
  phase?: number; // 0..1, where a drifting piece starts
  opacity?: number;
  flip?: boolean; // mirror the piece
};
export type SceneSpec = { id: string; place: Bi; actors: Actor[] };

export const STAGE_W = 390;
export const STAGE_H = 330;
const GROUND = 66; // the ground line sits this far above the bottom of the stage
const native = Platform.OS !== 'web';

function ActorView({ a, s, active, still }: { a: Actor; s: number; active: boolean; still: boolean }) {
  const enter = useRef(new Animated.Value(0)).current;
  const loop = useRef(new Animated.Value(a.phase || 0)).current;

  useEffect(() => {
    if (still) {
      enter.setValue(1);
      return;
    }
    if (!active) {
      enter.stopAnimation();
      enter.setValue(0);
      return;
    }
    const anim = Animated.timing(enter, { toValue: 1, duration: 1400, delay: a.delay || 0, easing: Easing.out(Easing.cubic), useNativeDriver: native });
    anim.start();
    return () => anim.stop();
  }, [active, still, enter, a.delay]);

  useEffect(() => {
    if (!active || still || !a.motion) return;
    const period = a.period || (a.motion === 'drift' ? 60000 : a.motion === 'pulse' || a.motion === 'flicker' ? 2600 : a.motion === 'fall' ? 3200 : a.motion === 'bob' ? 3400 : 5200);
    const start = a.motion === 'drift' ? a.phase || 0 : 0;
    loop.setValue(start);
    let running: Animated.CompositeAnimation;
    const first = Animated.timing(loop, { toValue: 1, duration: period * (1 - start), easing: Easing.linear, useNativeDriver: native });
    running = first;
    first.start(({ finished }) => {
      if (!finished) return;
      loop.setValue(0);
      running = Animated.loop(Animated.timing(loop, { toValue: 1, duration: period, easing: Easing.linear, useNativeDriver: native }));
      running.start();
    });
    return () => running.stop();
  }, [active, still, loop, a.motion, a.period, a.phase]);

  const width = a.w * s;
  const height = (a.w * a.vb[1] * s) / a.vb[0];
  const left = (a.x - a.w / 2) * s;
  const from = a.enter === 'left' ? -36 : a.enter === 'right' ? 36 : 0;
  const transform: any[] = [{ translateX: enter.interpolate({ inputRange: [0, 1], outputRange: [from * s, 0] }) }];
  let opacity: any = enter.interpolate({ inputRange: [0, 1], outputRange: [0, a.opacity ?? 1] });

  if (a.motion === 'sway') {
    // rock about the feet: move the pivot to the bottom, turn, move back
    transform.push({ translateY: height / 2 });
    transform.push({ rotate: loop.interpolate({ inputRange: [0, 0.25, 0.75, 1], outputRange: ['0deg', '1.3deg', '-1.3deg', '0deg'] }) });
    transform.push({ translateY: -height / 2 });
  } else if (a.motion === 'bob') {
    transform.push({ translateY: loop.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, -2.2 * s, 0] }) });
  } else if (a.motion === 'drift') {
    transform.push({ translateX: loop.interpolate({ inputRange: [0, 1], outputRange: [-(left + width), STAGE_W * s - left] }) });
  } else if (a.motion === 'flicker') {
    // a flame: breathes from its foot
    transform.push({ translateY: height / 2 });
    transform.push({ scaleY: loop.interpolate({ inputRange: [0, 0.3, 0.6, 1], outputRange: [1, 1.07, 0.95, 1] }) });
    transform.push({ scaleX: loop.interpolate({ inputRange: [0, 0.3, 0.6, 1], outputRange: [1, 0.96, 1.03, 1] }) });
    transform.push({ translateY: -height / 2 });
  } else if (a.motion === 'fall') {
    // rain: slides down and fades, then starts again from the top
    transform.push({ translateY: loop.interpolate({ inputRange: [0, 1], outputRange: [-26 * s, 26 * s] }) });
    opacity = Animated.multiply(enter, loop.interpolate({ inputRange: [0, 0.2, 0.8, 1], outputRange: [0, a.opacity ?? 1, a.opacity ?? 1, 0] }));
  } else if (a.motion === 'pulse') {
    transform.push({ scale: loop.interpolate({ inputRange: [0, 1], outputRange: [0.75, 1.25] }) });
    opacity = Animated.multiply(enter, loop.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, a.opacity ?? 1, 0] }));
  }

  return (
    <Animated.View style={{ position: 'absolute', left, bottom: (GROUND + a.base) * s, width, height, opacity, transform }}>
      <Svg width={width} height={height} style={a.flip ? { transform: [{ scaleX: -1 }] } : undefined} viewBox={`0 0 ${a.vb[0]} ${a.vb[1]}`}>
        {a.draw(tone)}
      </Svg>
    </Animated.View>
  );
}

// `lift` raises the stage above the bottom bar and fills the gap with ground colour.
// `frozen` shows the finished picture with no movement (used for covers).
export function Stage({ scene, active, dim, width, lift = 0, frozen = false }: { scene: SceneSpec; active: boolean; dim?: number; width: number; lift?: number; frozen?: boolean }) {
  const [still, setStill] = useState(frozen);
  useEffect(() => {
    if (!frozen) AccessibilityInfo.isReduceMotionEnabled().then(setStill).catch(() => {});
  }, [frozen]);
  const s = width / STAGE_W;
  return (
    <View style={[st.stage, { height: STAGE_H * s + lift, opacity: dim ?? 1 }]} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {lift > 0 && <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: lift + 2, backgroundColor: tone.floor }} />}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: lift, height: STAGE_H * s }}>
      {scene.actors.map((a) => (
        <ActorView key={scene.id + a.key} a={a} s={s} active={active} still={still} />
      ))}
      </View>
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  stage: { position: 'absolute', left: 0, right: 0, bottom: 0, overflow: 'hidden' },
}));
