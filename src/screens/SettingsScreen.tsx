import React, { useState } from 'react';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { LangMode } from '../types';
import { StringKey } from '../strings';
import { c } from '../theme';
import { Btn, Sheet, sheetStyles as ss } from '../components/Sheet';
import { Page, pg } from './Page';

const modes: { key: LangMode; title: StringKey; sub: StringKey }[] = [
  { key: 'hi', title: 'langHi', sub: 'langHiSub' },
  { key: 'en', title: 'langEn', sub: 'langEnSub' },
  { key: 'switch', title: 'langSwitch', sub: 'langSwitchSub' },
];

export function SettingsScreen({ onBack, onEditor }: { onBack: () => void; onEditor: () => void }) {
  const { mode, setMode, paywall, subscriber, editor, unlockEditor, showTranslit, setTranslit, scenes, setScenes, sound, setSound, t } = useStore();
  const [asking, setAsking] = useState(false);
  const [key, setKey] = useState('');
  const [wrong, setWrong] = useState(false);
  const [busy, setBusy] = useState(false);

  const unlock = async () => {
    setBusy(true);
    const ok = await unlockEditor(key);
    setBusy(false);
    if (ok) {
      setAsking(false);
      setKey('');
      onEditor();
    } else setWrong(true);
  };

  return (
    <Page title={t('settings')} onBack={onBack} backLabel={t('back')}>
      <Text style={[pg.section, { marginTop: 4 }]}>{t('language').toUpperCase()}</Text>
      <View accessibilityRole="radiogroup">
        {modes.map((m) => {
          const on = mode === m.key;
          return (
            <Pressable key={m.key} style={[pg.row, on && pg.rowOn]} onPress={() => setMode(m.key)} accessibilityRole="radio" accessibilityState={{ selected: on }}>
              <View style={[pg.dot, on && pg.dotOn]} />
              <View style={{ flex: 1 }}>
                <Text style={pg.rowTitle}>{t(m.title)}</Text>
                <Text style={pg.rowSub}>{t(m.sub)}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>{t('translitTitle')}</Text>
          <Text style={pg.rowSub}>{t('translitSub')}</Text>
        </View>
        <Switch
          value={showTranslit}
          onValueChange={setTranslit}
          accessibilityLabel={t('translitTitle')}
          trackColor={{ true: c.accent, false: c.border }}
          thumbColor={c.text}
        />
      </View>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>{t('storyScenes')}</Text>
          <Text style={pg.rowSub}>{t('storyScenesSub')}</Text>
        </View>
        <Switch
          value={scenes}
          onValueChange={setScenes}
          accessibilityLabel={t('storyScenes')}
          trackColor={{ true: c.accent, false: c.border }}
          thumbColor={c.text}
        />
      </View>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>{t('sound')}</Text>
          <Text style={pg.rowSub}>{t('soundSub')}</Text>
        </View>
        <Switch
          value={sound}
          onValueChange={setSound}
          accessibilityLabel={t('sound')}
          trackColor={{ true: c.accent, false: c.border }}
          thumbColor={c.text}
        />
      </View>

      {paywall.enabled && (
        <>
          <Text style={pg.section}>{t('subscription').toUpperCase()}</Text>
          <View style={pg.row}>
            <View style={{ flex: 1 }}>
              <Text style={pg.rowTitle}>{subscriber ? t('subActive') : t('subNone')}</Text>
              <Text style={pg.rowSub}>{paywall.priceLabel}</Text>
            </View>
          </View>
        </>
      )}

      <Text style={pg.section}>{t('editor').toUpperCase()}</Text>
      <Pressable
        style={[pg.row, editor && pg.rowOn]}
        accessibilityRole="button"
        onPress={() => {
          if (editor) onEditor();
          else {
            setWrong(false);
            setAsking(true);
          }
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>{t('editor')}{editor ? ` · ${t('editorOn')}` : ''}</Text>
          <Text style={pg.rowSub}>{t('editorSub')}</Text>
        </View>
      </Pressable>

      <Text style={{ fontFamily: 'Mukta_400Regular', fontSize: 13, letterSpacing: 1.2, color: c.muted, textAlign: 'center', marginTop: 36 }}>{t('kashi')}</Text>

      <Sheet visible={asking} title={t('enterKey')} onClose={() => setAsking(false)}>
        <TextInput
          style={ss.input}
          value={key}
          onChangeText={(v) => {
            setKey(v);
            setWrong(false);
          }}
          secureTextEntry
          autoFocus
          autoCapitalize="none"
        />
        {wrong && <Text style={[ss.label, { color: c.danger }]}>{t('wrongKey')}</Text>}
        <View style={ss.row}>
          <Btn label={t('cancel')} kind="ghost" onPress={() => setAsking(false)} />
          <Btn label={t('unlock')} onPress={unlock} disabled={busy} />
        </View>
      </Sheet>
    </Page>
  );
}
