import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { LangMode } from '../types';
import { StringKey } from '../strings';
import { c, f, palettes, themed, themeLabels, themeNames } from '../theme';
import { Btn, Sheet, sheetStyles as ss } from '../components/Sheet';
import { Page, pg } from './Page';

const modes: { key: LangMode; title: StringKey; sub: StringKey }[] = [
  { key: 'hi', title: 'langHi', sub: 'langHiSub' },
  { key: 'en', title: 'langEn', sub: 'langEnSub' },
  { key: 'switch', title: 'langSwitch', sub: 'langSwitchSub' },
];

export function SettingsScreen({ onEditor, onSaved }: { onEditor: () => void; onSaved: () => void }) {
  const { mode, setMode, paywall, subscriber, editor, unlockEditor, showTranslit, setTranslit, scenes, setScenes, sound, setSound, t, lang, theme, setTheme } = useStore();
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
    <Page title={t('settings')} tab>
      <Pressable style={pg.row} onPress={onSaved} accessibilityRole="button">
        <Text style={[pg.rowTitle, { flex: 1 }]}>{t('savedTitle')}</Text>
        <Text style={{ color: c.muted, fontSize: 20 }}>›</Text>
      </Pressable>

      <Text style={pg.section}>{t('themeTitle').toUpperCase()}</Text>
      <View style={st.themes} accessibilityRole="radiogroup">
        {themeNames.map((name) => {
          const p = palettes[name];
          const on = theme === name;
          return (
            <Pressable key={name} style={[st.theme, { backgroundColor: p.ground, borderColor: on ? c.accent : p.border }, on && { borderWidth: 2.5 }]} onPress={() => setTheme(name)} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={themeLabels[name].en}>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <View style={[st.swatch, { backgroundColor: p.accent }]} />
                <View style={[st.swatch, { backgroundColor: p.panel, borderWidth: 1, borderColor: p.border }]} />
                <View style={[st.swatch, { backgroundColor: p.text }]} />
              </View>
              <Text style={[st.themeName, { color: p.text }]}>{themeLabels[name][lang]}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={pg.section}>{t('language').toUpperCase()}</Text>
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

const st = themed(() => StyleSheet.create({
  themes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  theme: { flexBasis: '47%', flexGrow: 1, borderRadius: 18, borderWidth: 1, padding: 14, minHeight: 86, justifyContent: 'space-between' },
  swatch: { width: 22, height: 22, borderRadius: 11 },
  themeName: { fontFamily: f.medium, fontSize: 15.5, marginTop: 12 },
}));
