import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../store';
import { c, themed } from '../theme';
import { FeedItem, PaywallItem, StopItem, Verse } from '../types';
import { VerseCard } from '../components/VerseCard';
import { QuestionCard } from '../components/QuestionCard';
import { PaywallCard } from '../components/PaywallCard';
import { StopCard } from '../components/StopCard';
import { FlagSheet } from '../components/FlagSheet';
import { EditSheet } from '../components/EditSheet';
import { WordsSheet } from '../components/WordsSheet';
import { BookIcon, BookmarkIcon, GearIcon, SitIcon, SoundIcon, StarIcon } from '../components/Icons';

export function FeedScreen({ onOpen, visible }: { onOpen: (s: 'settings' | 'saved' | 'meditate' | 'texts' | 'jyotish') => void; visible: boolean }) {
  const { feed, items, book, place, setPlace, sound, setSound, jyotish, editor, t } = useStore();
  const [width, setWidth] = useState(0);
  const insets = useSafeAreaInsets();
  const [height, setHeight] = useState(0);
  // Open each text where the reader left it.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const start = useMemo(() => Math.max(0, feed.findIndex((i) => i.id === place[book])), [book]);
  const [active, setActive] = useState(start);
  useEffect(() => setActive(start), [book, start]);
  // Remember the card in view (the stop and the paywall are not places in the text).
  useEffect(() => {
    const cur = feed[active];
    if (cur && (cur.type === 'verse' || cur.type === 'question')) setPlace(cur.id);
  }, [active, feed, setPlace]);
  const [flagging, setFlagging] = useState<FeedItem | null>(null);
  const [editing, setEditing] = useState<FeedItem | null>(null);
  const [wordsId, setWordsId] = useState<string | null>(null);
  // Looked up fresh each time, so an edit made inside the sheet shows at once.
  const wordsVerse = (items.find((i) => i.id === wordsId && i.type === 'verse') as Verse | undefined) || null;
  const top = insets.top + 68;
  const bottom = insets.bottom + 28;

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (height <= 0) return;
      const next = Math.round(e.nativeEvent.contentOffset.y / height);
      setActive((cur) => (cur === next ? cur : next));
    },
    [height],
  );

  const render = ({ item, index }: { item: FeedItem | PaywallItem | StopItem; index: number }) => (
    <View style={{ height }}>
      {item.type === 'verse' && <VerseCard verse={item} width={width} height={height} active={visible && index === active} top={top} bottom={bottom} onFlag={setFlagging} onEdit={setEditing} onWords={(v) => setWordsId(v.id)} />}
      {item.type === 'question' && <QuestionCard item={item} top={top} bottom={bottom} onEdit={setEditing} />}
      {item.type === 'paywall' && <PaywallCard top={top} bottom={bottom} />}
      {item.type === 'stop' && <StopCard top={top} bottom={bottom} onMeditate={() => onOpen('meditate')} />}
    </View>
  );

  const current = feed[active];
  const onSaffron = current?.type === 'question';

  return (
    <View style={st.wrap} onLayout={(e) => {
      setHeight(e.nativeEvent.layout.height);
      setWidth(e.nativeEvent.layout.width);
    }}>
      {height > 0 && (
        <FlatList
          key={book}
          data={feed}
          keyExtractor={(i) => i.id}
          renderItem={render}
          extraData={[active, visible, height, width]}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
          onScroll={onScroll}
          scrollEventThrottle={100}
          windowSize={3}
          initialNumToRender={2}
          initialScrollIndex={start}
          keyboardShouldPersistTaps="handled"
        />
      )}
      <View style={[st.bar, { top: insets.top + 8 }]} pointerEvents="box-none">
        <Pressable style={st.icon} onPress={() => onOpen('meditate')} accessibilityRole="button" accessibilityLabel={t('meditate')}>
          <SitIcon color={onSaffron ? c.ink : c.accent} />
        </Pressable>
        <Pressable style={st.icon} onPress={() => setSound(!sound)} accessibilityRole="button" accessibilityLabel={sound ? t('soundOff') : t('soundOn')}>
          <SoundIcon off={!sound} color={onSaffron ? c.ink : sound ? c.text : c.muted} />
        </Pressable>
        {(jyotish.enabled || editor) && (
          <Pressable style={st.icon} onPress={() => onOpen('jyotish')} accessibilityRole="button" accessibilityLabel={t('jyotish')}>
            <StarIcon color={onSaffron ? c.ink : c.text} />
          </Pressable>
        )}
        <Pressable style={st.icon} onPress={() => onOpen('texts')} accessibilityRole="button" accessibilityLabel={t('texts')}>
          <BookIcon color={onSaffron ? c.ink : c.text} />
        </Pressable>
        <Pressable style={st.icon} onPress={() => onOpen('saved')} accessibilityRole="button" accessibilityLabel={t('savedTitle')}>
          <BookmarkIcon size={22} color={onSaffron ? c.ink : c.text} />
        </Pressable>
        <Pressable style={st.icon} onPress={() => onOpen('settings')} accessibilityRole="button" accessibilityLabel={t('settings')}>
          <GearIcon color={onSaffron ? c.ink : c.text} />
        </Pressable>
      </View>
      <FlagSheet item={flagging} onClose={() => setFlagging(null)} />
      <EditSheet item={editing} onClose={() => setEditing(null)} />
      <WordsSheet verse={wordsVerse} onClose={() => setWordsId(null)} />
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  wrap: { flex: 1, backgroundColor: c.ground },
  bar: { position: 'absolute', right: 14, flexDirection: 'row', gap: 2 },
  icon: { width: 46, height: 48, alignItems: 'center', justifyContent: 'center' },
}));
