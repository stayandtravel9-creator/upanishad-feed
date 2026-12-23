import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { grammar } from '../grammar';
import { Verse, Word, WordLayer } from '../types';
import { c, f, themed } from '../theme';
import { Btn, Sheet, sheetStyles as ss } from './Sheet';

// Tap a word to see what it means and what job it does in the sentence.
// Below the words: the verse in plain sentence order, and a note on how it is built.
export function WordsSheet({ verse, onClose }: { verse: Verse | null; onClose: () => void }) {
  const { lang, editor, saveEdit, t } = useStore();
  const [picked, setPicked] = useState<number | null>(null);
  const [editing, setEditing] = useState<'word' | 'note' | null>(null);
  const [draft, setDraft] = useState<Word>({ s: '', hi: '', en: '', g: '' });
  const [anvaya, setAnvaya] = useState('');
  const [noteHi, setNoteHi] = useState('');
  const [noteEn, setNoteEn] = useState('');

  useEffect(() => {
    setPicked(null);
    setEditing(null);
  }, [verse?.id]);

  const layer = verse?.words;
  if (!verse || !layer) return <Sheet visible={false} title="" onClose={onClose}>{null}</Sheet>;
  const word = picked !== null ? layer.words[picked] : null;
  const save = (next: WordLayer) => saveEdit(verse.id, { words: JSON.stringify(next) });

  return (
    <Sheet visible title={t('wordByWord')} onClose={onClose}>
      {editing === 'word' && word ? (
        <>
          <Text style={ss.label}>Sanskrit word (separated form)</Text>
          <TextInput style={ss.input} value={draft.s} onChangeText={(v) => setDraft({ ...draft, s: v })} />
          <Text style={ss.label}>हिंदी</Text>
          <TextInput style={ss.input} value={draft.hi} onChangeText={(v) => setDraft({ ...draft, hi: v })} />
          <Text style={ss.label}>English</Text>
          <TextInput style={ss.input} value={draft.en} onChangeText={(v) => setDraft({ ...draft, en: v })} />
          <Text style={ss.label}>Grammar code, e.g. n1s, a2p, v-pres-3s, ind, abs</Text>
          <TextInput style={ss.input} value={draft.g} autoCapitalize="none" onChangeText={(v) => setDraft({ ...draft, g: v.trim() })} />
          <Text style={[ss.hint, { marginTop: 8 }]}>{grammar('en', draft.g)}</Text>
          <View style={ss.row}>
            <Btn label="Cancel" kind="ghost" onPress={() => setEditing(null)} />
            <Btn
              label="Save"
              onPress={async () => {
                await save({ ...layer, words: layer.words.map((w, i) => (i === picked ? draft : w)) });
                setEditing(null);
              }}
            />
          </View>
        </>
      ) : editing === 'note' ? (
        <>
          <Text style={ss.label}>Sentence order (anvaya)</Text>
          <TextInput style={[ss.input, { minHeight: 100 }]} multiline value={anvaya} onChangeText={setAnvaya} />
          <Text style={ss.label}>How it is built: हिंदी</Text>
          <TextInput style={[ss.input, { minHeight: 90 }]} multiline value={noteHi} onChangeText={setNoteHi} />
          <Text style={ss.label}>How it is built: English</Text>
          <TextInput style={[ss.input, { minHeight: 90 }]} multiline value={noteEn} onChangeText={setNoteEn} />
          <View style={ss.row}>
            <Btn label="Cancel" kind="ghost" onPress={() => setEditing(null)} />
            <Btn
              label="Save"
              onPress={async () => {
                await save({ ...layer, anvaya: anvaya.trim(), note: { hi: noteHi.trim(), en: noteEn.trim() } });
                setEditing(null);
              }}
            />
          </View>
        </>
      ) : (
        <>
          <View style={st.chips}>
            {layer.words.map((w, i) => (
              <Pressable
                key={i}
                onPress={() => setPicked(i)}
                accessibilityRole="button"
                accessibilityState={{ selected: picked === i }}
                style={[st.chip, picked === i && st.chipOn]}
              >
                <Text style={[st.chipText, picked === i && st.chipTextOn]}>{w.s}</Text>
              </Pressable>
            ))}
          </View>

          <View style={st.detail}>
            {word ? (
              <>
                <Text style={st.word}>{word.s}</Text>
                <Text style={st.meaning}>{lang === 'hi' ? word.hi : word.en}</Text>
                <Text style={st.gram}>{grammar(lang, word.g)}</Text>
                {editor && (
                  <Pressable
                    style={st.link}
                    accessibilityRole="button"
                    onPress={() => {
                      setDraft(word);
                      setEditing('word');
                    }}
                  >
                    <Text style={st.linkText}>Edit this word</Text>
                  </Pressable>
                )}
              </>
            ) : (
              <Text style={st.gram}>{t('tapWord')}</Text>
            )}
          </View>

          <Text style={st.section}>{t('sentenceOrder').toUpperCase()}</Text>
          <Text style={st.anvaya}>{layer.anvaya}</Text>
          <Text style={st.small}>{t('bracketHint')}</Text>

          <Text style={st.section}>{t('howBuilt').toUpperCase()}</Text>
          <Text style={st.note}>{lang === 'hi' ? layer.note.hi : layer.note.en}</Text>

          {editor && (
            <Pressable
              style={st.link}
              accessibilityRole="button"
              onPress={() => {
                setAnvaya(layer.anvaya);
                setNoteHi(layer.note.hi);
                setNoteEn(layer.note.en);
                setEditing('note');
              }}
            >
              <Text style={st.linkText}>Edit sentence order and note</Text>
            </Pressable>
          )}
          <View style={{ height: 18 }} />
          <Btn label={t('close')} kind="ghost" onPress={onClose} />
        </>
      )}
    </Sheet>
  );
}

const st = themed(() => StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 44, paddingHorizontal: 14, borderRadius: 22, borderWidth: 1, borderColor: c.border, justifyContent: 'center' },
  chipOn: { backgroundColor: c.accent, borderColor: c.accent },
  chipText: { fontFamily: f.sanskrit, fontSize: 18, lineHeight: 30, color: c.text },
  chipTextOn: { color: c.ink },
  detail: { marginTop: 16, padding: 16, borderRadius: 14, backgroundColor: c.ground, minHeight: 96, justifyContent: 'center' },
  word: { fontFamily: f.sanskrit, fontSize: 24, lineHeight: 40, color: c.accent },
  meaning: { fontFamily: f.medium, fontSize: 19, lineHeight: 28, color: c.text },
  gram: { fontFamily: f.regular, fontSize: 15, lineHeight: 23, color: c.muted, marginTop: 4 },
  section: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1.1, color: c.accent, marginTop: 24, marginBottom: 8 },
  anvaya: { fontFamily: f.sanskrit, fontSize: 18, lineHeight: 33, color: c.soft },
  small: { fontFamily: f.regular, fontSize: 13, lineHeight: 20, color: c.muted, marginTop: 6 },
  note: { fontFamily: f.regular, fontSize: 17, lineHeight: 27, color: c.text },
  link: { height: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
}));
