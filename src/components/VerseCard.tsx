import React, { useState } from 'react';
import { Platform, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useStore } from '../store';
import { config } from '../config';
import { num } from '../strings';
import { c, f } from '../theme';
import { FeedItem, Verse } from '../types';
import { BookmarkIcon, FlagIcon, PencilIcon, ShareIcon } from './Icons';

type Props = { verse: Verse; top: number; bottom: number; onFlag: (i: FeedItem) => void; onEdit: (i: FeedItem) => void; onWords: (v: Verse) => void };

const web = Platform.OS === 'web';

export function VerseCard({ verse, top, bottom, onFlag, onEdit, onWords }: Props) {
  const { lang, mode, setLang, saved, toggleSaved, editor, t } = useStore();
  const [open, setOpen] = useState(false);
  const isSaved = saved.includes(verse.id);
  const meaning = lang === 'hi' ? verse.hi : verse.en;
  const refLabel = `${t('upanishad')} · ${num(lang, verse.ref)}`;
  const progress = Math.min(1, verse.index / config.totalVerses);

  const [copied, setCopied] = useState(false);
  const share = async () => {
    const message = `${verse.sloka.join('\n')}\n\n${meaning}\n\n${refLabel}`;
    try {
      // Browsers without a share menu (most desktops) copy the text instead.
      const nav: any = web ? (globalThis as any).navigator : null;
      if (web && !nav?.share) {
        await nav?.clipboard?.writeText(message);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
        return;
      }
      await Share.share({ message });
    } catch {}
  };

  return (
    <Pressable
      style={[st.card, { paddingTop: top, paddingBottom: bottom }]}
      onPress={() => setOpen((v) => !v)}
      accessibilityLabel={open ? undefined : t('tapMeaning')}
    >
      {!open && (
        <View style={st.rings} pointerEvents="none">
          <Svg width={620} height={620} viewBox="0 0 620 620">
            <Circle cx="310" cy="310" r="120" fill="none" stroke={c.accent} strokeOpacity={0.3} strokeWidth={1} />
            <Circle cx="310" cy="310" r="180" fill="none" stroke={c.accent} strokeOpacity={0.18} strokeWidth={1} />
            <Circle cx="310" cy="310" r="240" fill="none" stroke={c.accent} strokeOpacity={0.1} strokeWidth={1} />
            <Circle cx="310" cy="310" r="300" fill="none" stroke={c.accent} strokeOpacity={0.06} strokeWidth={1} />
          </Svg>
        </View>
      )}

      <View>
        <View style={st.headRow}>
          <Text style={st.head}>{refLabel}</Text>
          <Text style={st.head}>{num(lang, verse.index)} / {num(lang, config.totalVerses)}</Text>
        </View>
        <View style={st.track}><View style={[st.fill, { width: `${progress * 100}%` }]} /></View>
      </View>

      {!open ? (
        <View style={st.center}>
          <Text style={st.speaker}>{t(verse.speaker).toUpperCase()}</Text>
          <View style={{ alignSelf: 'stretch', marginTop: 24 }}>
            {verse.sloka.map((line, i) => (
              <Text
                key={i}
                style={[st.slokaBig, web && st.slokaBigWeb]}
                numberOfLines={web ? undefined : 1}
                adjustsFontSizeToFit={!web}
                minimumFontScale={0.55}
              >
                {line}
              </Text>
            ))}
          </View>
        </View>
      ) : (
        <View style={st.openBody}>
          <Text style={st.speakerSmall}>{t(verse.speaker).toUpperCase()}</Text>
          <Text style={st.slokaSmall}>{verse.sloka.join('\n')}</Text>
          {mode === 'switch' && (
            <View style={st.toggle} accessibilityRole="radiogroup">
              {(['hi', 'en'] as const).map((l) => (
                <Pressable
                  key={l}
                  onPress={() => setLang(l)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: lang === l }}
                  style={[st.pill, lang === l && st.pillOn]}
                >
                  <Text style={[st.pillText, lang === l && st.pillTextOn]}>{l === 'hi' ? 'हिंदी' : 'English'}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <Text style={[st.meaning, lang === 'en' && { fontSize: 20, lineHeight: 30 }]} numberOfLines={9} adjustsFontSizeToFit minimumFontScale={0.75}>
            {meaning}
          </Text>
          {!!verse.words && (
            <Pressable style={st.wordsBtn} onPress={() => onWords(verse)} accessibilityRole="button">
              <Text style={st.wordsText}>{t('wordByWord')}</Text>
            </Pressable>
          )}
        </View>
      )}

      {!open ? (
        <Text style={st.hint}>{t('tapMeaning')}</Text>
      ) : (
        <View style={st.actions}>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            <Pressable style={st.iconBtn} onPress={() => onFlag(verse)} accessibilityRole="button" accessibilityLabel={t('flag')}>
              <FlagIcon />
            </Pressable>
            {editor && (
              <Pressable style={st.iconBtn} onPress={() => onEdit(verse)} accessibilityRole="button" accessibilityLabel={t('edit')}>
                <PencilIcon />
              </Pressable>
            )}
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Pressable style={st.ghostBtn} onPress={() => toggleSaved(verse.id)} accessibilityRole="button">
              <BookmarkIcon filled={isSaved} />
              <Text style={st.ghostText}>{isSaved ? t('saved') : t('save')}</Text>
            </Pressable>
            <Pressable style={st.solidBtn} onPress={share} accessibilityRole="button">
              <ShareIcon />
              <Text style={st.solidText}>{copied ? t('copied') : t('share')}</Text>
            </Pressable>
          </View>
        </View>
      )}
    </Pressable>
  );
}

const st = StyleSheet.create({
  card: { flex: 1, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between', overflow: 'hidden' },
  rings: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  head: { fontFamily: f.regular, fontSize: 14, color: c.muted },
  track: { height: 2, backgroundColor: c.line, borderRadius: 2, marginTop: 12 },
  fill: { height: 2, backgroundColor: c.accent, borderRadius: 2 },
  center: { alignItems: 'center' },
  speaker: { fontFamily: f.medium, fontSize: 14, letterSpacing: 1.1, color: c.accent },
  slokaBig: { fontFamily: f.sanskrit, fontSize: 27, lineHeight: 50, color: c.text, textAlign: 'center' },
  openBody: { flex: 1, paddingTop: 22, paddingBottom: 10 },
  speakerSmall: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1, color: c.accent },
  slokaBigWeb: { fontSize: 22, lineHeight: 40 },
  slokaSmall: { fontFamily: f.sanskrit, fontSize: 17, lineHeight: 30, color: c.soft, marginTop: 10 },
  wordsBtn: { alignSelf: 'flex-start', height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: c.accent, justifyContent: 'center', marginTop: 16 },
  wordsText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  toggle: { flexDirection: 'row', alignSelf: 'flex-start', padding: 3, borderRadius: 24, backgroundColor: c.panel, marginTop: 16 },
  pill: { height: 44, paddingHorizontal: 20, borderRadius: 22, justifyContent: 'center' },
  pillOn: { backgroundColor: c.text },
  pillText: { fontFamily: f.medium, fontSize: 15, color: c.soft },
  pillTextOn: { color: c.ink },
  meaning: { fontFamily: f.regular, fontSize: 21, lineHeight: 33, color: c.text, marginTop: 18 },
  hint: { fontFamily: f.regular, fontSize: 15, color: c.muted, textAlign: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  ghostBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 48, paddingHorizontal: 16, borderRadius: 24, borderWidth: 1, borderColor: c.border },
  ghostText: { fontFamily: f.regular, fontSize: 15, color: c.text },
  solidBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 48, paddingHorizontal: 16, borderRadius: 24, backgroundColor: c.accent },
  solidText: { fontFamily: f.semi, fontSize: 15, color: c.ink },
});
