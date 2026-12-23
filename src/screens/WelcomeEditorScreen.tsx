import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { Bi, WelcomeConfig, WelcomeOption } from '../types';
import { c, f, themed } from '../theme';
import { books } from '../data/books';
import { Btn, Sheet, sheetStyles as ss } from '../components/Sheet';
import { BiRow, medStyles as ms } from './MedEditorScreen';
import { Page, pg } from './Page';

type Editing = { title: string; value: Bi; save: (v: Bi) => void } | null;

// The first-time questions: the question, each answer, the text it suggests and
// its daily practice. Each change is saved as you make it.
export function WelcomeEditorScreen({ onBack }: { onBack: () => void }) {
  const { welcome, setSetting } = useStore();
  const [editing, setEditing] = useState<Editing>(null);
  const [hi, setHi] = useState('');
  const [en, setEn] = useState('');

  const save = (w: WelcomeConfig) => setSetting('welcome', w);
  const setOption = (id: string, p: Partial<WelcomeOption>) => save({ ...welcome, options: welcome.options.map((o) => (o.id === id ? { ...o, ...p } : o)) });
  const move = (i: number, d: number) => {
    const list = [...welcome.options];
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    save({ ...welcome, options: list });
  };
  const edit = (title: string, value: Bi, onSave: (v: Bi) => void) => {
    setHi(value.hi);
    setEn(value.en);
    setEditing({ title, value, save: onSave });
  };

  return (
    <Page title="First-time questions" onBack={onBack} backLabel="Back">
      <Text style={pg.rowSub}>A new reader sees the question, picks an answer, and is shown the text you chose for it with one daily practice. They can always pick a different text.</Text>

      <Text style={pg.section}>THE QUESTION</Text>
      <BiRow title="Shown when the app is first opened" value={welcome.question} onEdit={() => edit('The question', welcome.question, (v) => save({ ...welcome, question: v }))} />

      <Text style={pg.section}>ANSWERS</Text>
      {welcome.options.map((o, i) => (
        <View key={o.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 6 }]}>
          <Text style={pg.rowTitle}>{o.en}</Text>
          <Text style={ms.preview}>{o.hi}</Text>
          <Text style={[ms.rowLabel, { marginTop: 6 }]}>Suggests this text</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup">
            {books.map((b) => (
              <Pressable key={b.id} style={[st.pill, o.book === b.id && st.pillOn]} onPress={() => setOption(o.id, { book: b.id })} accessibilityRole="radio" accessibilityState={{ selected: o.book === b.id }}>
                <Text style={[st.pillText, o.book === b.id && st.pillTextOn]}>{b.title.en}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={[ms.rowLabel, { marginTop: 6 }]}>Daily practice</Text>
          <Text style={ms.preview}>{o.daily.en}</Text>
          <Text style={ms.preview}>{o.daily.hi}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            <Pressable style={ms.link} onPress={() => edit('Answer', o, (v) => setOption(o.id, v))} accessibilityRole="button"><Text style={ms.linkText}>Edit answer</Text></Pressable>
            <Pressable style={ms.link} onPress={() => edit(`${o.en} · daily practice`, o.daily, (v) => setOption(o.id, { daily: { hi: v.hi, en: v.en } }))} accessibilityRole="button"><Text style={ms.linkText}>Edit practice</Text></Pressable>
            {i > 0 && <Pressable style={ms.link} onPress={() => move(i, -1)} accessibilityRole="button"><Text style={ms.linkText}>Move up</Text></Pressable>}
            {i < welcome.options.length - 1 && <Pressable style={ms.link} onPress={() => move(i, 1)} accessibilityRole="button"><Text style={ms.linkText}>Move down</Text></Pressable>}
            {welcome.options.length > 1 && (
              <Pressable style={ms.link} onPress={() => save({ ...welcome, options: welcome.options.filter((x) => x.id !== o.id) })} accessibilityRole="button">
                <Text style={[ms.linkText, { color: c.danger }]}>Delete</Text>
              </Pressable>
            )}
          </View>
        </View>
      ))}
      <Btn
        label="Add an answer"
        kind="ghost"
        onPress={() =>
          save({ ...welcome, options: [...welcome.options, { id: 'x' + Date.now().toString(36), hi: 'नया उत्तर', en: 'New answer', book: books[0].id, daily: { hi: 'हर दिन तीन श्लोक पढ़ो।', en: 'Read three verses each day.' } }] })
        }
      />

      <Sheet visible={!!editing} title={editing?.title || ''} onClose={() => setEditing(null)}>
        <Text style={ss.label}>English</Text>
        <TextInput style={[ss.input, { minHeight: 110 }]} multiline value={en} onChangeText={setEn} />
        <Text style={ss.label}>हिंदी</Text>
        <TextInput style={[ss.input, { minHeight: 110 }]} multiline value={hi} onChangeText={setHi} />
        <View style={ss.row}>
          <Btn label="Cancel" kind="ghost" onPress={() => setEditing(null)} />
          <Btn
            label="Save"
            disabled={!hi.trim() || !en.trim()}
            onPress={() => {
              editing?.save({ ...editing.value, hi: hi.trim(), en: en.trim() });
              setEditing(null);
            }}
          />
        </View>
      </Sheet>
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  pill: { height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: c.border, justifyContent: 'center' },
  pillOn: { backgroundColor: c.text, borderColor: c.text },
  pillText: { fontFamily: f.medium, fontSize: 15, color: c.soft },
  pillTextOn: { color: c.ink },
}));
