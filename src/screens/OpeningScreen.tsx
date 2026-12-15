import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../store';
import { c, f } from '../theme';

// The first thing a new reader sees: one question, before anything is given.
export function OpeningScreen() {
  const { opening, lang, setLang, completeOpening, t } = useStore();
  const insets = useSafeAreaInsets();
  const [answer, setAnswer] = useState('');

  return (
    <KeyboardAvoidingView style={st.wrap} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={[st.inner, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 28 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={st.langRow} accessibilityRole="radiogroup">
          {(['en', 'hi'] as const).map((l) => (
            <Pressable key={l} onPress={() => setLang(l)} style={st.langBtn} accessibilityRole="radio" accessibilityState={{ selected: lang === l }}>
              <Text style={[st.lang, lang === l && { color: c.accent }]}>{l === 'hi' ? 'हिंदी' : 'English'}</Text>
            </Pressable>
          ))}
        </View>

        <View>
          <View style={st.rule} />
          <Text style={lang === 'hi' ? st.qHi : st.qEn}>{lang === 'hi' ? opening.hi : opening.en}</Text>
          <TextInput
            style={st.input}
            multiline
            value={answer}
            onChangeText={setAnswer}
            placeholderTextColor={c.muted}
            accessibilityLabel={lang === 'hi' ? opening.hi : opening.en}
          />
          <Text style={st.hint}>{t('openingHint')}</Text>
        </View>

        <View>
          <Pressable style={st.btn} onPress={() => completeOpening(answer)} accessibilityRole="button">
            <Text style={st.btnText}>{answer.trim() ? t('enter') : t('enterSilence')}</Text>
          </Pressable>
          <Text style={st.kashi}>{t('kashi')}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: c.ground },
  inner: { flexGrow: 1, paddingHorizontal: 28, justifyContent: 'space-between', gap: 28 },
  langRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 4 },
  langBtn: { height: 44, paddingHorizontal: 12, justifyContent: 'center' },
  lang: { fontFamily: f.medium, fontSize: 15, color: c.muted },
  rule: { width: 48, height: 2, backgroundColor: c.accent, marginBottom: 24 },
  qHi: { fontFamily: f.sanskrit, fontSize: 32, lineHeight: 52, color: c.text },
  qEn: { fontFamily: f.semi, fontSize: 31, lineHeight: 42, color: c.text },
  input: {
    marginTop: 28, minHeight: 120, borderBottomWidth: 1, borderBottomColor: c.border, color: c.text,
    fontFamily: f.regular, fontSize: 19, lineHeight: 30, textAlignVertical: 'top', paddingVertical: 8,
  },
  hint: { fontFamily: f.regular, fontSize: 14, color: c.muted, marginTop: 10 },
  btn: { height: 54, borderRadius: 27, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: f.semi, fontSize: 17, color: c.ink },
  kashi: { fontFamily: f.regular, fontSize: 13, letterSpacing: 1.2, color: c.muted, textAlign: 'center', marginTop: 18 },
});
