import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { FeedItem, FlagReason } from '../types';
import { c, f, themed } from '../theme';
import { StringKey } from '../strings';
import { Btn, Sheet, sheetStyles as ss } from './Sheet';

const reasons: { key: FlagReason; label: StringKey }[] = [
  { key: 'sloka', label: 'flagSloka' },
  { key: 'hi', label: 'flagHi' },
  { key: 'en', label: 'flagEn' },
  { key: 'other', label: 'flagOther' },
];

// Any reader can report a mistake in a verse or its meaning.
export function FlagSheet({ item, onClose }: { item: FeedItem | null; onClose: () => void }) {
  const { addFlag, t } = useStore();
  const [reason, setReason] = useState<FlagReason>('hi');
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (item) {
      setReason('hi');
      setNote('');
      setSent(false);
    }
  }, [item]);

  const send = () => {
    if (!item) return;
    addFlag(item.id, item.type === 'verse' ? item.ref : item.id, reason, note);
    setSent(true);
    setTimeout(onClose, 1200);
  };

  return (
    <Sheet visible={!!item} title={t('flagTitle')} onClose={onClose}>
      {sent ? (
        <Text style={[ss.hint, { color: c.text, fontSize: 18, marginVertical: 20 }]}>{t('flagThanks')}</Text>
      ) : (
        <>
          {reasons.map((r) => {
            const on = r.key === reason;
            return (
              <Pressable
                key={r.key}
                onPress={() => setReason(r.key)}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                style={[st.option, on && st.optionOn]}
              >
                <View style={[st.dot, on && st.dotOn]} />
                <Text style={st.optionText}>{t(r.label)}</Text>
              </Pressable>
            );
          })}
          <Text style={ss.label}>{t('flagNote')}</Text>
          <TextInput style={[ss.input, { minHeight: 90 }]} multiline value={note} onChangeText={setNote} />
          <View style={ss.row}>
            <Btn label={t('cancel')} kind="ghost" onPress={onClose} />
            <Btn label={t('send')} onPress={send} />
          </View>
        </>
      )}
    </Sheet>
  );
}

const st = themed(() => StyleSheet.create({
  option: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 52, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.line, marginBottom: 8 },
  optionOn: { borderColor: c.accent },
  optionText: { fontFamily: f.regular, fontSize: 17, color: c.text },
  dot: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: c.muted },
  dotOn: { borderColor: c.accent, backgroundColor: c.accent },
}));
