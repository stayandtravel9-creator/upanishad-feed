import React from 'react';
import { Text, View } from 'react-native';
import { useStore } from '../store';
import { num } from '../strings';
import { c, f } from '../theme';
import { Page, pg } from './Page';
import { bookOf } from '../data/books';

export function SavedScreen({ onBack }: { onBack: () => void }) {
  const { allItems: items, saved, notes, lang, opening, t } = useStore();
  const verses = items.filter((i) => i.type === 'verse' && saved.includes(i.id));
  const thoughts = items.filter((i) => i.type === 'question' && notes[i.id]);

  return (
    <Page title={t('savedTitle')} onBack={onBack} backLabel={t('back')}>
      <Text style={[pg.section, { marginTop: 4 }]}>{t('savedVerses').toUpperCase()}</Text>
      {verses.length === 0 && <Text style={pg.empty}>{t('nothingSaved')}</Text>}
      {verses.map((v) =>
        v.type !== 'verse' ? null : (
          <View key={v.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
            <Text style={pg.rowSub}>{bookOf(v.book).title[lang]} · {num(lang, v.ref)}</Text>
            <Text style={{ fontFamily: f.sanskrit, fontSize: 17, lineHeight: 31, color: c.soft }}>{v.sloka.join('\n')}</Text>
            <Text style={{ fontFamily: f.regular, fontSize: 16, lineHeight: 26, color: c.text }}>{lang === 'hi' ? v.hi : v.en}</Text>
          </View>
        ),
      )}

      <Text style={pg.section}>{t('myThoughts').toUpperCase()}</Text>
      {thoughts.length === 0 && !notes.opening && <Text style={pg.empty}>{t('noThoughts')}</Text>}
      {!!notes.opening && (
        <View style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <Text style={pg.rowSub}>{t('yourFirstQuestion')} · {lang === 'hi' ? opening.hi : opening.en}</Text>
          <Text style={{ fontFamily: f.regular, fontSize: 16, lineHeight: 26, color: c.text }}>{notes.opening}</Text>
        </View>
      )}
      {thoughts.map((q) => (
        <View key={q.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 8 }]}>
          <Text style={pg.rowSub}>{lang === 'hi' ? q.hi : q.en}</Text>
          <Text style={{ fontFamily: f.regular, fontSize: 16, lineHeight: 26, color: c.text }}>{notes[q.id]}</Text>
        </View>
      ))}
    </Page>
  );
}
