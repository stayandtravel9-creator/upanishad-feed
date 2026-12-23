import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { online } from '../api';
import { Flag } from '../types';
import { c, f, themed } from '../theme';
import { Btn, sheetStyles as ss } from '../components/Sheet';
import { Page, pg } from './Page';

const reasonLabel: Record<Flag['reason'], string> = { sloka: 'Sanskrit verse', hi: 'Hindi meaning', en: 'English meaning', other: 'Something else' };

// Your own control room: paywall settings and readers' reports.
// Verses and meanings are edited from the pencil button on each card.
export function EditorScreen({ onBack, onMeditation, onWelcome, onJyotish }: { onBack: () => void; onMeditation: () => void; onWelcome: () => void; onJyotish: () => void }) {
  const { paywall, setPaywall, loadFlags, resolveFlag, lockEditor, feed, items } = useStore();
  const [flags, setFlags] = useState<Flag[]>([]);
  const [price, setPrice] = useState(paywall.priceLabel);

  const refresh = () => loadFlags().then(setFlags);
  useEffect(() => {
    refresh();
  }, []);

  const open = flags.filter((x) => !x.resolved);
  const step = (d: number) => setPaywall({ ...paywall, freeCards: Math.max(1, Math.min(items.length, paywall.freeCards + d)) });

  return (
    <Page title="Editor" onBack={onBack} backLabel="Back">
      <Text style={pg.rowSub}>
        {online
          ? 'Connected to your server. Changes here reach every reader.'
          : 'No server connected. Changes here stay on this phone only.'}
      </Text>
      <Text style={[pg.rowSub, { marginTop: 8 }]}>To correct a verse or meaning, go back to the feed, open the card and tap the pencil.</Text>

      <Text style={pg.section}>FIRST OPENING</Text>
      <Pressable style={pg.row} onPress={onWelcome} accessibilityRole="button">
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>First-time questions</Text>
          <Text style={pg.rowSub}>The question a new reader sees, the answers, the text each answer suggests and its daily practice.</Text>
        </View>
      </Pressable>

      <Text style={pg.section}>MEDITATION</Text>
      <Pressable style={pg.row} onPress={onMeditation} accessibilityRole="button">
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Meditation and progress</Text>
          <Text style={pg.rowSub}>Reasons, plans, daily instructions and the stops in "Read and meditate".</Text>
        </View>
      </Pressable>

      <Text style={pg.section}>JYOTISH</Text>
      <Pressable style={pg.row} onPress={onJyotish} accessibilityRole="button">
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Jyotish readings</Text>
          <Text style={pg.rowSub}>Turn the section on, make it paid or free, and correct, review or hide each rule.</Text>
        </View>
      </Pressable>

      <Text style={pg.section}>PAYWALL</Text>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Paywall on</Text>
          <Text style={pg.rowSub}>Readers without a subscription stop after the free cards.</Text>
        </View>
        <Switch
          value={paywall.enabled}
          onValueChange={(v) => setPaywall({ ...paywall, enabled: v })}
          trackColor={{ true: c.accent, false: c.border }}
          thumbColor={c.text}
        />
      </View>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Free cards: {paywall.freeCards}</Text>
          <Text style={pg.rowSub}>Counts verses and pause cards. The feed has {items.length} cards now.</Text>
        </View>
        <Pressable style={st.step} onPress={() => step(-1)} accessibilityRole="button" accessibilityLabel="Fewer free cards"><Text style={st.stepText}>−</Text></Pressable>
        <Pressable style={st.step} onPress={() => step(1)} accessibilityRole="button" accessibilityLabel="More free cards"><Text style={st.stepText}>+</Text></Pressable>
      </View>
      <Text style={ss.label}>Price shown on the paywall card</Text>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <TextInput style={[ss.input, { flex: 1 }]} value={price} onChangeText={setPrice} />
        <View style={{ width: 96 }}><Btn label="Save" onPress={() => setPaywall({ ...paywall, priceLabel: price.trim() || paywall.priceLabel })} /></View>
      </View>
      <Text style={[pg.rowSub, { marginTop: 10 }]}>
        While editor mode is on, you always see the full feed. Lock the editor to see what readers see ({feed.length} cards for you now).
      </Text>

      <Text style={pg.section}>REPORTS FROM READERS ({open.length})</Text>
      {!online && <Text style={[pg.rowSub, { marginBottom: 10 }]}>Without a server you only see reports made on this phone.</Text>}
      {open.length === 0 && <Text style={pg.empty}>No open reports.</Text>}
      {open.map((x) => (
        <View key={x.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 6 }]}>
          <Text style={pg.rowTitle}>{x.ref} · {reasonLabel[x.reason]}</Text>
          {!!x.note && <Text style={{ fontFamily: f.regular, fontSize: 15, lineHeight: 23, color: c.soft }}>{x.note}</Text>}
          <Text style={pg.rowSub}>{new Date(x.at).toLocaleDateString()}</Text>
          <Pressable
            style={st.resolve}
            accessibilityRole="button"
            onPress={async () => {
              await resolveFlag(x.id);
              setFlags((list) => list.map((y) => (y.id === x.id ? { ...y, resolved: true } : y)));
            }}
          >
            <Text style={st.resolveText}>Mark as fixed</Text>
          </Pressable>
        </View>
      ))}

      <View style={{ height: 28 }} />
      <Btn
        label="Lock editor"
        kind="ghost"
        onPress={() => {
          lockEditor();
          onBack();
        }}
      />
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  step: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontFamily: f.semi, fontSize: 22, color: c.text, lineHeight: 26 },
  resolve: { alignSelf: 'flex-start', height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: c.accent, justifyContent: 'center', marginTop: 4 },
  resolveText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
}));
