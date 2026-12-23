import React, { useState } from 'react';
import { Platform, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store';
import { num } from '../strings';
import { c, f, themed } from '../theme';
import { FeedItem, Verse } from '../types';
import { BookmarkIcon, FlagIcon, PencilIcon, ShareIcon } from './Icons';
import { LivingRings } from './LivingRings';
import { bookOf } from '../data/books';
import { Stage, STAGE_H, STAGE_W } from '../scenes/Stage';
import { sceneOf } from '../scenes';

type Props = { verse: Verse; width: number; height: number; active: boolean; top: number; bottom: number; lift: number; onFlag: (i: FeedItem) => void; onEdit: (i: FeedItem) => void; onWords: (v: Verse) => void };

const web = Platform.OS === 'web';

export function VerseCard({ verse, width, height, active, top, bottom, lift, onFlag, onEdit, onWords }: Props) {
  const { lang, mode, setLang, saved, toggleSaved, editor, showTranslit, scenes, t } = useStore();
  const book = bookOf(verse.book);
  const scene = scenes && width > 0 ? sceneOf(verse) : undefined;
  const longest = Math.max(...verse.sloka.map((l) => l.length));
  const webSize = Math.max(13, Math.min(22, Math.floor((width - 56) / (longest * 0.42))));
  // If a long verse would run into the picture, the picture steps back so the words stay clear.
  const lineH = web ? Math.round(webSize * 1.8) : 48;
  const textBottom = top + 150 + verse.sloka.length * lineH + (showTranslit ? 18 + verse.translit.length * 26 : 0);
  const sceneTop = height - lift - (250 * width) / STAGE_W;
  const crowded = textBottom > sceneTop;
  const stageH = scene ? Math.round((STAGE_H * width) / STAGE_W) : 0;
  const [open, setOpen] = useState(false);
  const isSaved = saved.includes(verse.id);
  const meaning = lang === 'hi' ? verse.hi : verse.en;
  const refLabel = `${book.title[lang]} · ${num(lang, verse.ref)}`;
  const progress = Math.min(1, verse.index / book.total);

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
      {scene ? <Stage scene={scene} active={active} dim={open ? 0.3 : crowded ? 0.28 : 1} width={width} lift={lift} /> : !open && <LivingRings active={active} />}

      <View>
        <View style={st.headRow}>
          <Text style={st.head}>{num(lang, verse.ref)}</Text>
          <Text style={st.head}>{num(lang, verse.index)} / {num(lang, book.total)}</Text>
        </View>
        <View style={st.track}><View style={[st.fill, { width: `${progress * 100}%` }]} /></View>
      </View>

      {!open ? (
        <View style={[st.center, !!scene && { flex: 1, justifyContent: 'flex-start', paddingTop: 26, paddingBottom: stageH + lift - bottom - 40 }]}>
          {!!scene && <Text style={st.place}>{scene.place[lang]}</Text>}
          <Text style={st.speaker}>{t(verse.speaker).toUpperCase()}</Text>
          <View style={{ alignSelf: 'stretch', marginTop: 22 }}>
            {verse.sloka.map((line, i) => (
              <Text
                key={i}
                style={[st.slokaBig, web && { fontSize: webSize, lineHeight: Math.round(webSize * 1.8) }]}
                numberOfLines={web ? undefined : 1}
                adjustsFontSizeToFit={!web}
                minimumFontScale={0.55}
              >
                {line}
              </Text>
            ))}
          </View>
          {showTranslit && (
            <View style={{ alignSelf: 'stretch', marginTop: 18 }}>
              {verse.translit.map((line, i) => (
                <Text key={i} style={st.translit} numberOfLines={web ? undefined : 1} adjustsFontSizeToFit={!web} minimumFontScale={0.6}>
                  {line}
                </Text>
              ))}
            </View>
          )}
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

const st = themed(() => StyleSheet.create({
  card: { flex: 1, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between', overflow: 'hidden' },
  headRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  head: { fontFamily: f.regular, fontSize: 14, color: c.muted },
  track: { height: 2, backgroundColor: c.line, borderRadius: 2, marginTop: 12 },
  fill: { height: 2, backgroundColor: c.accent, borderRadius: 2 },
  center: { alignItems: 'center' },
  place: { fontFamily: f.regular, fontSize: 15, color: c.soft, marginBottom: 10, textAlign: 'center' },
  speaker: { fontFamily: f.medium, fontSize: 14, letterSpacing: 1.1, color: c.accent },
  slokaBig: { fontFamily: f.sanskrit, fontSize: 27, lineHeight: 48, color: c.text, textAlign: 'center' },
  translit: { fontFamily: f.regular, fontSize: 16, lineHeight: 26, color: c.muted, textAlign: 'center' },
  openBody: { flex: 1, paddingTop: 22, paddingBottom: 10 },
  speakerSmall: { fontFamily: f.medium, fontSize: 13, letterSpacing: 1, color: c.accent },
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
}));
