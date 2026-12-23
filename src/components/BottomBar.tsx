import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../store';
import { c, f, themed } from '../theme';
import { BookIcon, PersonIcon, SitIcon, StarIcon } from './Icons';

// The four places in the app, in a floating bar within reach of the thumb.
export type Tab = 'feed' | 'meditate' | 'jyotish' | 'settings';
export const BAR_SPACE = 92; // room a screen leaves for the bar, above the safe area

export function BottomBar({ current, onTab }: { current: Tab; onTab: (t: Tab) => void }) {
  const { t, jyotish, editor } = useStore();
  const insets = useSafeAreaInsets();
  const tabs: { id: Tab; label: string; Icon: (p: { size?: number; color?: string }) => React.ReactElement }[] = [
    { id: 'feed', label: t('tabRead'), Icon: BookIcon },
    { id: 'meditate', label: t('tabSit'), Icon: SitIcon },
    ...(jyotish.enabled || editor ? [{ id: 'jyotish' as Tab, label: t('jyotish'), Icon: StarIcon }] : []),
    { id: 'settings', label: t('tabYou'), Icon: PersonIcon },
  ];
  return (
    <View style={[st.bar, { bottom: insets.bottom + 16 }]} accessibilityRole="tablist">
      {tabs.map(({ id, label, Icon }) => {
        const on = id === current;
        return (
          <Pressable key={id} style={[st.item, on && st.itemOn]} onPress={() => onTab(id)} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={label}>
            <Icon size={21} color={on ? c.ground : c.muted} />
            <Text style={[st.label, { color: on ? c.ground : c.muted }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  bar: {
    position: 'absolute', left: 16, right: 16, height: 66, borderRadius: 33, backgroundColor: c.panel, flexDirection: 'row', alignItems: 'center', padding: 6,
    borderWidth: 1, borderColor: c.line, shadowColor: '#000', shadowOpacity: c.light ? 0.12 : 0.4, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 10,
  },
  item: { flex: 1, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', gap: 1 },
  itemOn: { backgroundColor: c.text },
  label: { fontFamily: f.medium, fontSize: 12 },
}));
