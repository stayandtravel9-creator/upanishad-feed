import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { num } from '../strings';
import { c, f, themed } from '../theme';
import { FeedItem, Question } from '../types';
import { PencilIcon } from './Icons';
import { Btn, Sheet, sheetStyles as ss } from './Sheet';

export function QuestionCard({ item, top, bottom, onEdit }: { item: Question; top: number; bottom: number; onEdit: (i: FeedItem) => void }) {
  const { lang, notes, setNote, editor, t } = useStore();
  const [writing, setWriting] = useState(false);
  const [draft, setDraft] = useState('');
  const note = notes[item.id];
  const afterLabel = lang === 'hi' ? `${num(lang, item.after)} ${t('after')}` : `${t('after')} ${item.after}`;

  return (
    <View style={[st.card, { paddingTop: top, paddingBottom: bottom }]}>
      <View style={st.headRow}>
        <Text style={st.head}>{t('pause').toUpperCase()}</Text>
        <Text style={st.head}>{afterLabel}</Text>
      </View>
      <View>
        <View style={st.rule} />
        <Text style={lang === 'hi' ? st.qHi : st.qEn}>{lang === 'hi' ? item.hi : item.en}</Text>
        {!!note && (
          <View style={st.noteBox}>
            <Text style={st.noteLabel}>{t('yourThought')}</Text>
            <Text style={st.note} numberOfLines={4}>{note}</Text>
          </View>
        )}
      </View>
      <View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Pressable
            style={st.btn}
            accessibilityRole="button"
            onPress={() => {
              setDraft(note || '');
              setWriting(true);
            }}
          >
            <Text style={st.btnText}>{note ? t('editThought') : t('writeThought')}</Text>
          </Pressable>
          {editor && (
            <Pressable style={st.editBtn} onPress={() => onEdit(item)} accessibilityRole="button" accessibilityLabel={t('edit')}>
              <PencilIcon color={c.ink} />
            </Pressable>
          )}
        </View>
        <Text style={st.swipe}>{t('swipeSilence')}</Text>
      </View>

      <Sheet visible={writing} title={t('yourThought')} onClose={() => setWriting(false)}>
        <Text style={ss.hint}>{t('thoughtHint')}</Text>
        <TextInput style={[ss.input, { minHeight: 140 }]} multiline autoFocus value={draft} onChangeText={setDraft} />
        <View style={ss.row}>
          <Btn label={t('cancel')} kind="ghost" onPress={() => setWriting(false)} />
          <Btn
            label={t('saveBtn')}
            onPress={() => {
              setNote(item.id, draft);
              setWriting(false);
            }}
          />
        </View>
      </Sheet>
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  card: { flex: 1, backgroundColor: c.accent, paddingHorizontal: 28, justifyContent: 'space-between' },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  head: { fontFamily: f.medium, fontSize: 14, letterSpacing: 1.1, color: c.inkSoft },
  rule: { width: 48, height: 2, backgroundColor: c.ink, marginBottom: 24 },
  qHi: { fontFamily: f.sanskrit, fontSize: 34, lineHeight: 54, color: c.ink },
  qEn: { fontFamily: f.display, fontSize: 32, lineHeight: 42, color: c.ink },
  noteBox: { marginTop: 24, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: c.inkSoft },
  noteLabel: { fontFamily: f.medium, fontSize: 13, color: c.inkSoft, marginBottom: 4 },
  note: { fontFamily: f.regular, fontSize: 16, lineHeight: 24, color: c.ink },
  btn: { flex: 1, height: 52, borderRadius: 26, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: f.medium, fontSize: 16, color: c.text },
  editBtn: { width: 52, height: 52, borderRadius: 26, borderWidth: 1, borderColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  swipe: { fontFamily: f.regular, fontSize: 15, color: c.inkSoft, textAlign: 'center', marginTop: 14 },
}));
