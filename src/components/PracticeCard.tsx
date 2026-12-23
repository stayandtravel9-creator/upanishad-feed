import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, Vibration, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useStore } from '../store';
import { num } from '../strings';
import { c, f, themed } from '../theme';
import { FeedItem, Practice } from '../types';
import { PencilIcon } from './Icons';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const R = 104;
const LEN = 2 * Math.PI * R;

type Props = { item: Practice; active: boolean; top: number; bottom: number; onEdit: (i: FeedItem) => void };

// The timer starts by itself when the card comes on screen and resets when it leaves.
export function PracticeCard({ item, active, top, bottom, onEdit }: Props) {
  const { lang, editor, t } = useStore();
  const [left, setLeft] = useState(item.seconds);
  const [run, setRun] = useState(0);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progress.stopAnimation();
    progress.setValue(0);
    setLeft(item.seconds);
    if (!active) return;
    const started = Date.now();
    const anim = Animated.timing(progress, { toValue: 1, duration: item.seconds * 1000, easing: Easing.linear, useNativeDriver: false });
    anim.start();
    const tick = setInterval(() => {
      const remaining = Math.max(0, item.seconds - Math.floor((Date.now() - started) / 1000));
      setLeft(remaining);
      if (remaining === 0) {
        clearInterval(tick);
        Vibration.vibrate(300);
      }
    }, 250);
    return () => {
      clearInterval(tick);
      anim.stop();
    };
  }, [active, run, item.seconds, progress]);

  const done = active && left === 0;
  const offset = progress.interpolate({ inputRange: [0, 1], outputRange: [LEN, 0] });
  const clock = `${num(lang, 0)}:${num(lang, String(left).padStart(2, '0'))}`;

  return (
    <View style={[st.card, { paddingTop: top, paddingBottom: bottom }]}>
      <View style={st.headRow}>
        <Text style={st.head}>{t('practice').toUpperCase()}</Text>
        <Text style={st.headMuted}>{num(lang, item.seconds)} {t('seconds')}</Text>
      </View>

      <View style={{ alignItems: 'center' }}>
        <View style={st.ring} accessibilityRole="timer" accessibilityLabel={clock}>
          <Svg width={220} height={220} viewBox="0 0 220 220">
            <Circle cx="110" cy="110" r={R} fill="none" stroke={c.line} strokeWidth={3} />
            <AnimatedCircle
              cx="110" cy="110" r={R} fill="none" stroke={c.accent} strokeWidth={3} strokeLinecap="round"
              strokeDasharray={`${LEN} ${LEN}`} strokeDashoffset={offset} transform="rotate(-90 110 110)"
            />
            <Circle cx="110" cy="110" r="70" fill="none" stroke={c.accent} strokeOpacity={0.22} strokeWidth={1} />
            <Circle cx="110" cy="110" r="36" fill="none" stroke={c.accent} strokeOpacity={0.38} strokeWidth={1} />
          </Svg>
          <Text style={st.clock}>{clock}</Text>
        </View>
        <Text style={lang === 'hi' ? st.textHi : st.textEn}>{lang === 'hi' ? item.hi : item.en}</Text>
      </View>

      <View style={st.foot}>
        {done ? (
          <>
            <Text style={st.done}>{t('done')}</Text>
            <Pressable style={st.btn} onPress={() => setRun((n) => n + 1)} accessibilityRole="button">
              <Text style={st.btnText}>{t('again')}</Text>
            </Pressable>
          </>
        ) : (
          <View style={{ height: 48 }} />
        )}
        {editor && (
          <Pressable style={st.editBtn} onPress={() => onEdit(item)} accessibilityRole="button" accessibilityLabel={t('edit')}>
            <PencilIcon />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  card: { flex: 1, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between' },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  head: { fontFamily: f.medium, fontSize: 14, letterSpacing: 1.1, color: c.accent },
  headMuted: { fontFamily: f.medium, fontSize: 14, color: c.muted },
  ring: { width: 220, height: 220, alignItems: 'center', justifyContent: 'center', marginBottom: 36 },
  clock: { position: 'absolute', fontFamily: f.medium, fontSize: 30, color: c.text },
  textHi: { fontFamily: f.sanskrit, fontSize: 28, lineHeight: 46, color: c.text, textAlign: 'center' },
  textEn: { fontFamily: f.medium, fontSize: 24, lineHeight: 36, color: c.text, textAlign: 'center' },
  foot: { alignItems: 'center', gap: 12, minHeight: 48 },
  done: { fontFamily: f.regular, fontSize: 16, color: c.muted },
  btn: { height: 48, paddingHorizontal: 24, borderRadius: 24, borderWidth: 1, borderColor: c.border, justifyContent: 'center' },
  btnText: { fontFamily: f.regular, fontSize: 15, color: c.soft },
  editBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
}));
