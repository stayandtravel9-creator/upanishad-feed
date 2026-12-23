import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { c, f, themed } from '../theme';
import { BackIcon } from '../components/Icons';

// Shared frame for Settings, Saved and Editor.
export function Page({ title, onBack, backLabel, children }: { title: string; onBack: () => void; backLabel: string; children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[st.wrap, { paddingTop: insets.top + 8 }]}>
      <View style={st.head}>
        <Pressable style={st.back} onPress={onBack} accessibilityRole="button" accessibilityLabel={backLabel}>
          <BackIcon />
        </Pressable>
        <Text style={st.title}>{title}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: insets.bottom + 40 }} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </View>
  );
}

export const pg = themed(() => StyleSheet.create({
  section: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1.1, color: c.accent, marginTop: 28, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 64, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, borderWidth: 1, borderColor: c.line, marginBottom: 10 },
  rowOn: { borderColor: c.accent },
  rowTitle: { fontFamily: f.medium, fontSize: 17, color: c.text },
  rowSub: { fontFamily: f.regular, fontSize: 14, lineHeight: 20, color: c.muted },
  empty: { fontFamily: f.regular, fontSize: 16, color: c.muted },
  dot: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: c.muted },
  dotOn: { borderColor: c.accent, backgroundColor: c.accent },
}));

const st = themed(() => StyleSheet.create({
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: c.ground },
  head: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: f.display, fontSize: 22, color: c.text, marginLeft: 4 },
}));
