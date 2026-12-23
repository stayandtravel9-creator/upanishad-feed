import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store';
import { num } from '../strings';
import { sat, sittingsLabel } from '../time';
import { c, f, themed } from '../theme';

// In "read and meditate": the reading stops here and the reader is asked to sit.
// "One more verse" pushes this stop (and so every later stop) one verse on; after it has
// been used as often as Editor allows, the choice becomes "Not today".
export function StopCard({ top, bottom, onMeditate }: { top: number; bottom: number; onMeditate: () => void }) {
  const { t, lang, canPush, pushStop, skipStop, medSeconds, sittings } = useStore();
  return (
    <View style={[st.card, { paddingTop: top, paddingBottom: bottom }]}>
      <View />
      <View>
        <View style={st.rule} />
        <Text style={st.title}>{t('stopTitle')}</Text>
        <Text style={st.body}>{t('stopBody')}</Text>
        {medSeconds > 0 && (
          <Text style={st.total}>
            {t('timeSat')}: {sat(lang, medSeconds)} · {sittingsLabel(lang, sittings)}
          </Text>
        )}
      </View>
      <View>
        <Pressable style={st.btn} onPress={onMeditate} accessibilityRole="button">
          <Text style={st.btnText}>{t('sitNow')}</Text>
        </Pressable>
        <Pressable style={st.textBtn} onPress={canPush ? pushStop : skipStop} accessibilityRole="button">
          <Text style={st.textBtnText}>{canPush ? t('oneMore') : t('notToday')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  card: { flex: 1, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between' },
  rule: { width: 48, height: 2, backgroundColor: c.accent, marginBottom: 24 },
  title: { fontFamily: f.display, fontSize: 36, lineHeight: 48, color: c.text },
  body: { fontFamily: f.regular, fontSize: 19, lineHeight: 30, color: c.soft, marginTop: 12 },
  total: { fontFamily: f.regular, fontSize: 15, color: c.muted, marginTop: 22 },
  btn: { height: 54, borderRadius: 27, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: f.semi, fontSize: 17, color: c.ink },
  textBtn: { height: 52, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  textBtnText: { fontFamily: f.medium, fontSize: 16, color: c.accent },
}));
