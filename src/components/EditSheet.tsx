import React, { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { FeedItem } from '../types';
import { c } from '../theme';
import { Btn, Sheet, sheetStyles as ss } from './Sheet';

// Editor mode only: correct a verse or its meanings.
export function EditSheet({ item, onClose }: { item: FeedItem | null; onClose: () => void }) {
  const { saveEdit, t } = useStore();
  const [sloka, setSloka] = useState('');
  const [translit, setTranslitText] = useState('');
  const [hi, setHi] = useState('');
  const [en, setEn] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!item) return;
    setSloka(item.type === 'verse' ? item.sloka.join('\n') : '');
    setTranslitText(item.type === 'verse' ? item.translit.join('\n') : '');
    setHi(item.hi);
    setEn(item.en);
    setFailed(false);
  }, [item]);

  const save = async () => {
    if (!item) return;
    setBusy(true);
    const ok = await saveEdit(item.id, item.type === 'verse' ? { sloka, translit, hi, en } : { hi, en });
    setBusy(false);
    if (ok) onClose();
    else setFailed(true);
  };

  return (
    <Sheet visible={!!item} title={t('edit')} onClose={onClose}>
      {item?.type === 'verse' && (
        <>
          <Text style={ss.label}>Sanskrit (one line per row)</Text>
          <TextInput style={[ss.input, { minHeight: 130 }]} multiline value={sloka} onChangeText={setSloka} />
          <Text style={ss.label}>The same lines in English letters</Text>
          <TextInput style={[ss.input, { minHeight: 110 }]} multiline autoCapitalize="none" value={translit} onChangeText={setTranslitText} />
        </>
      )}
      <Text style={ss.label}>हिंदी</Text>
      <TextInput style={[ss.input, { minHeight: 110 }]} multiline value={hi} onChangeText={setHi} />
      <Text style={ss.label}>English</Text>
      <TextInput style={[ss.input, { minHeight: 110 }]} multiline value={en} onChangeText={setEn} />
      {failed && <Text style={[ss.label, { color: c.danger }]}>Could not save to the server. Check the connection and try again.</Text>}
      <View style={ss.row}>
        <Btn label={t('cancel')} kind="ghost" onPress={onClose} />
        <Btn label={t('saveBtn')} onPress={save} disabled={busy} />
      </View>
    </Sheet>
  );
}
