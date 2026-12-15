import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store';
import { c, f } from '../theme';

// Last card when the next verses are still closed: they open after a sitting.
export function GateCard({ top, bottom, onMeditate }: { top: number; bottom: number; onMeditate: () => void }) {
  const { t } = useStore();
  return (
    <View style={[st.card, { paddingTop: top, paddingBottom: bottom }]}>
      <View />
      <View>
        <View style={st.rule} />
        <Text style={st.title}>{t('gateTitle')}</Text>
        <Text style={st.body}>{t('gateBody')}</Text>
      </View>
      <Pressable style={st.btn} onPress={onMeditate} accessibilityRole="button">
        <Text style={st.btnText}>{t('goMeditate')}</Text>
      </Pressable>
    </View>
  );
}

const st = StyleSheet.create({
  card: { flex: 1, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between' },
  rule: { width: 48, height: 2, backgroundColor: c.accent, marginBottom: 24 },
  title: { fontFamily: f.semi, fontSize: 36, lineHeight: 48, color: c.text },
  body: { fontFamily: f.regular, fontSize: 19, lineHeight: 30, color: c.soft, marginTop: 12 },
  btn: { height: 54, borderRadius: 27, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: f.semi, fontSize: 17, color: c.ink },
});
