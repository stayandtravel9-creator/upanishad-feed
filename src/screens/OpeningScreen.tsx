import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../store';
import { c, f, themed } from '../theme';
import { BookId, ReadMode } from '../types';
import { bookOf, books } from '../data/books';

// The first thing a new reader sees. One question; the answer suggests a text and
// one small thing to do each day. The reader can also go straight to choosing a text.
// The question, the answers, the suggested text and the daily line are edited in Editor.
export function OpeningScreen() {
  const { welcome, lang, setLang, completeWelcome, t } = useStore();
  const insets = useSafeAreaInsets();
  const [picked, setPicked] = useState<string | null>(null);
  const [choosing, setChoosing] = useState(false);
  const [chosenBook, setChosenBook] = useState<BookId | null>(null); // set once the text is decided; then we ask how to read
  const option = welcome.options.find((o) => o.id === picked) || null;
  const suggested = option ? bookOf(option.book) : null;

  const bookCard = (id: BookId, onPress: () => void) => {
    const b = bookOf(id);
    return (
      <Pressable key={id} style={st.book} onPress={onPress} accessibilityRole="button">
        <Text style={st.bookTitle}>{b.title[lang]}</Text>
        <Text style={st.bookSub}>{b.sub[lang]}</Text>
      </Pressable>
    );
  };

  const modeCard = (m: ReadMode, title: string, sub: string) => (
    <Pressable key={m} style={st.book} onPress={() => chosenBook && completeWelcome(picked, chosenBook, m)} accessibilityRole="button">
      <Text style={st.modeTitle}>{title}</Text>
      <Text style={st.bookSub}>{sub}</Text>
    </Pressable>
  );

  if (chosenBook) {
    return (
      <View style={st.wrap}>
        <ScrollView contentContainerStyle={[st.inner, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 28 }]}>
          <View style={{ height: 44 }} />
          <View>
            <Text style={st.label}>{bookOf(chosenBook).title[lang].toUpperCase()}</Text>
            <Text style={lang === 'hi' ? st.qHi : st.qEn}>{t('howRead')}</Text>
            <View style={{ marginTop: 24 }}>
              {modeCard('meditate', t('readMeditate'), t('readMeditateSub'))}
              {modeCard('read', t('justRead'), t('justReadSub'))}
            </View>
            <Text style={st.later}>{t('changeLater')}</Text>
          </View>
          <View>
            <Pressable style={st.textBtn} onPress={() => setChosenBook(null)} accessibilityRole="button">
              <Text style={st.textBtnText}>{t('back')}</Text>
            </Pressable>
            <Text style={st.kashi}>{t('kashi')}</Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={st.wrap}>
      <ScrollView contentContainerStyle={[st.inner, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 28 }]}>
        <View style={st.langRow} accessibilityRole="radiogroup">
          {(['en', 'hi'] as const).map((l) => (
            <Pressable key={l} onPress={() => setLang(l)} style={st.langBtn} accessibilityRole="radio" accessibilityState={{ selected: lang === l }}>
              <Text style={[st.lang, lang === l && { color: c.accent }]}>{l === 'hi' ? 'हिंदी' : 'English'}</Text>
            </Pressable>
          ))}
        </View>

        {choosing ? (
          <View>
            <View style={st.rule} />
            <Text style={lang === 'hi' ? st.qHi : st.qEn}>{t('chooseText')}</Text>
            <View style={{ marginTop: 24 }}>{books.map((b) => bookCard(b.id, () => setChosenBook(b.id)))}</View>
          </View>
        ) : !option || !suggested ? (
          <View>
            <View style={st.rule} />
            <Text style={lang === 'hi' ? st.qHi : st.qEn}>{welcome.question[lang]}</Text>
            <View style={{ marginTop: 24 }}>
              {welcome.options.map((o) => (
                <Pressable key={o.id} style={st.option} onPress={() => setPicked(o.id)} accessibilityRole="button">
                  <Text style={st.optionText}>{o[lang]}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : (
          <View>
            <Text style={st.label}>{t('startWith').toUpperCase()}</Text>
            <Text style={st.suggestTitle}>{suggested.title[lang]}</Text>
            <Text style={st.bookSub}>{suggested.sub[lang]}</Text>
            <Text style={[st.label, { marginTop: 32 }]}>{t('eachDay').toUpperCase()}</Text>
            <Text style={st.daily}>{option.daily[lang]}</Text>
          </View>
        )}

        <View>
          {choosing ? (
            <Pressable style={st.textBtn} onPress={() => setChoosing(false)} accessibilityRole="button">
              <Text style={st.textBtnText}>{t('back')}</Text>
            </Pressable>
          ) : option && suggested ? (
            <>
              <Pressable style={st.btn} onPress={() => setChosenBook(suggested.id)} accessibilityRole="button">
                <Text style={st.btnText}>{t('begin')}</Text>
              </Pressable>
              <Pressable style={st.textBtn} onPress={() => setChoosing(true)} accessibilityRole="button">
                <Text style={st.textBtnText}>{t('otherText')}</Text>
              </Pressable>
            </>
          ) : (
            <Pressable style={st.textBtn} onPress={() => setChoosing(true)} accessibilityRole="button">
              <Text style={st.textBtnText}>{t('skipChoose')}</Text>
            </Pressable>
          )}
          <Text style={st.kashi}>{t('kashi')}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  wrap: { flex: 1, backgroundColor: c.ground },
  inner: { flexGrow: 1, paddingHorizontal: 28, justifyContent: 'space-between', gap: 28 },
  langRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 4 },
  langBtn: { height: 44, paddingHorizontal: 12, justifyContent: 'center' },
  lang: { fontFamily: f.medium, fontSize: 15, color: c.muted },
  rule: { width: 48, height: 2, backgroundColor: c.accent, marginBottom: 24 },
  qHi: { fontFamily: f.sanskrit, fontSize: 30, lineHeight: 50, color: c.text },
  qEn: { fontFamily: f.display, fontSize: 30, lineHeight: 40, color: c.text },
  option: { minHeight: 58, justifyContent: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.line },
  optionText: { fontFamily: f.regular, fontSize: 19, lineHeight: 28, color: c.text },
  label: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1.1, color: c.accent, marginBottom: 10 },
  suggestTitle: { fontFamily: f.sanskrit, fontSize: 34, lineHeight: 50, color: c.text },
  daily: { fontFamily: f.regular, fontSize: 20, lineHeight: 32, color: c.text },
  book: { borderWidth: 1, borderColor: c.border, borderRadius: 18, padding: 20, marginBottom: 14, backgroundColor: c.panel },
  bookTitle: { fontFamily: f.sanskrit, fontSize: 26, lineHeight: 38, color: c.text },
  modeTitle: { fontFamily: f.semi, fontSize: 21, lineHeight: 30, color: c.text },
  later: { fontFamily: f.regular, fontSize: 14, color: c.muted, marginTop: 6 },
  bookSub: { fontFamily: f.regular, fontSize: 16, lineHeight: 25, color: c.soft, marginTop: 6 },
  btn: { height: 54, borderRadius: 27, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: f.semi, fontSize: 17, color: c.ink },
  textBtn: { height: 48, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  textBtnText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  kashi: { fontFamily: f.regular, fontSize: 13, letterSpacing: 1.2, color: c.muted, textAlign: 'center', marginTop: 14 },
}));
