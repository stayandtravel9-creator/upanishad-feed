import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store';
import { num } from '../strings';
import { sat, sittingsLabel } from '../time';
import { c, f, themed } from '../theme';
import { books } from '../data/books';
import { Stage } from '../scenes/Stage';
import { coverOf } from '../scenes';
import { Ring } from '../components/Ring';
import { Page } from './Page';

// Choose which text to read.
export function TextsScreen({ onBack }: { onBack: () => void }) {
  const { book, setBook, lang, welcome, intent, askAgain, modeOf, setReadMode, medSeconds, sittings, progressOf, scenes, t } = useStore();
  const [w, setW] = useState(0);
  const mine = welcome.options.find((o) => o.id === intent);
  return (
    <Page title={t('texts')} onBack={onBack} backLabel={t('back')}>
      {!!mine && (
        <View style={st.practice}>
          <Text style={st.now}>{t('yourPractice').toUpperCase()}</Text>
          <Text style={st.daily}>{mine.daily[lang]}</Text>
        </View>
      )}
      {books.map((b) => {
        const on = b.id === book;
        const have = b.items.filter((i) => i.type === 'verse').length;
        return (
          <Pressable
            key={b.id}
            style={[st.card, on && st.cardOn]}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onLayout={(e) => setW(e.nativeEvent.layout.width)}
            onPress={() => {
              setBook(b.id);
              onBack();
            }}
          >
            <View style={st.art}>
              {scenes && w > 0 && coverOf(b.id) && <Stage scene={coverOf(b.id)!} active={false} frozen width={w} />}
              <View style={st.ring}>
                <Ring value={progressOf(b.id)} label={`${num(lang, Math.round(progressOf(b.id) * 100))}%`} />
              </View>
            </View>
            <View style={st.text}>
            {on && <Text style={st.now}>{t('readingNow').toUpperCase()}</Text>}
            <Text style={st.title}>{b.title[lang]}</Text>
            <Text style={st.sub}>{b.sub[lang]}</Text>
            <Text style={st.count}>
              {have === b.total ? `${num(lang, have)} ${t('versesIn')}` : `${num(lang, have)} ${t('versesIn')} · ${t('ofTotal')} ${num(lang, b.total)}`}
            </Text>
            <View style={st.modes} accessibilityRole="radiogroup">
              {(['read', 'meditate'] as const).map((m) => {
                const sel = modeOf(b.id) === m;
                return (
                  <Pressable key={m} style={[st.pill, sel && st.pillOn]} onPress={() => setReadMode(b.id, m)} accessibilityRole="radio" accessibilityState={{ selected: sel }}>
                    <Text style={[st.pillText, sel && st.pillTextOn]}>{m === 'read' ? t('justRead') : t('readMeditate')}</Text>
                  </Pressable>
                );
              })}
            </View>
            </View>
          </Pressable>
        );
      })}
      {medSeconds > 0 && (
        <Text style={st.total}>{t('timeSat')}: {sat(lang, medSeconds)} · {sittingsLabel(lang, sittings)}</Text>
      )}
      <Pressable style={st.again} onPress={askAgain} accessibilityRole="button">
        <Text style={st.againText}>{t('askAgain')}</Text>
      </Pressable>
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  card: { borderWidth: 1, borderColor: c.line, borderRadius: 24, marginBottom: 16, backgroundColor: c.panel, overflow: 'hidden' },
  art: { height: 176, backgroundColor: c.ground, overflow: 'hidden' },
  ring: { position: 'absolute', right: 14, top: 14, backgroundColor: c.panel, borderRadius: 31 },
  text: { padding: 20 },
  cardOn: { borderColor: c.accent },
  now: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1, color: c.accent, marginBottom: 8 },
  title: { fontFamily: f.sanskrit, fontSize: 26, lineHeight: 38, color: c.text },
  sub: { fontFamily: f.regular, fontSize: 16, lineHeight: 25, color: c.soft, marginTop: 6 },
  practice: { borderLeftWidth: 2, borderLeftColor: c.accent, paddingLeft: 16, paddingVertical: 4, marginBottom: 24 },
  daily: { fontFamily: f.regular, fontSize: 18, lineHeight: 29, color: c.text },
  again: { height: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  againText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  pill: { height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: c.border, justifyContent: 'center' },
  pillOn: { backgroundColor: c.text, borderColor: c.text },
  pillText: { fontFamily: f.medium, fontSize: 15, color: c.soft },
  pillTextOn: { color: c.ink },
  total: { fontFamily: f.regular, fontSize: 15, color: c.muted, marginBottom: 8 },
  count: { fontFamily: f.regular, fontSize: 14, color: c.muted, marginTop: 12 },
}));
