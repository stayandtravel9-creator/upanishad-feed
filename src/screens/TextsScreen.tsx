import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store';
import { num } from '../strings';
import { c, f } from '../theme';
import { books } from '../data/books';
import { Page } from './Page';

// Choose which text to read.
export function TextsScreen({ onBack }: { onBack: () => void }) {
  const { book, setBook, lang, t } = useStore();
  return (
    <Page title={t('texts')} onBack={onBack} backLabel={t('back')}>
      {books.map((b) => {
        const on = b.id === book;
        const have = b.items.filter((i) => i.type === 'verse').length;
        return (
          <Pressable
            key={b.id}
            style={[st.card, on && st.cardOn]}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => {
              setBook(b.id);
              onBack();
            }}
          >
            {on && <Text style={st.now}>{t('reading').toUpperCase()}</Text>}
            <Text style={st.title}>{b.title[lang]}</Text>
            <Text style={st.sub}>{b.sub[lang]}</Text>
            <Text style={st.count}>
              {have === b.total ? `${num(lang, have)} ${t('versesIn')}` : `${num(lang, have)} ${t('versesIn')} · ${t('ofTotal')} ${num(lang, b.total)}`}
            </Text>
          </Pressable>
        );
      })}
    </Page>
  );
}

const st = StyleSheet.create({
  card: { borderWidth: 1, borderColor: c.border, borderRadius: 18, padding: 20, marginBottom: 14, backgroundColor: c.panel },
  cardOn: { borderColor: c.accent },
  now: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1, color: c.accent, marginBottom: 8 },
  title: { fontFamily: f.sanskrit, fontSize: 26, lineHeight: 38, color: c.text },
  sub: { fontFamily: f.regular, fontSize: 16, lineHeight: 25, color: c.soft, marginTop: 6 },
  count: { fontFamily: f.regular, fontSize: 14, color: c.muted, marginTop: 12 },
});
