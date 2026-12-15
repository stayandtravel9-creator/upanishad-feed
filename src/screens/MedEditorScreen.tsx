import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { Bi, MedConfig, MedLevel, MedReason } from '../types';
import { c, f } from '../theme';
import { Btn, Sheet, sheetStyles as ss } from '../components/Sheet';
import { Page, pg } from './Page';

const newId = () => 'x' + Date.now().toString(36);

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <View style={st.stepRow}>
      <Text style={[pg.rowSub, { flex: 1 }]}>{label}: <Text style={{ color: c.text, fontFamily: f.semi }}>{value}</Text></Text>
      <Pressable style={st.step} onPress={() => onChange(Math.max(min, value - 1))} accessibilityRole="button" accessibilityLabel={`Less: ${label}`}><Text style={st.stepText}>−</Text></Pressable>
      <Pressable style={st.step} onPress={() => onChange(Math.min(max, value + 1))} accessibilityRole="button" accessibilityLabel={`More: ${label}`}><Text style={st.stepText}>+</Text></Pressable>
    </View>
  );
}

// A row showing a Hindi + English text; tap to edit both.
function BiRow({ title, value, onEdit, onDelete }: { title: string; value: Bi; onEdit: () => void; onDelete?: () => void }) {
  return (
    <View style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 4 }]}>
      <Text style={st.rowLabel}>{title}</Text>
      <Text style={st.preview} numberOfLines={3}>{value.en}</Text>
      <Text style={st.preview} numberOfLines={3}>{value.hi}</Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pressable style={st.link} onPress={onEdit} accessibilityRole="button"><Text style={st.linkText}>Edit text</Text></Pressable>
        {onDelete && <Pressable style={st.link} onPress={onDelete} accessibilityRole="button"><Text style={[st.linkText, { color: c.danger }]}>Delete</Text></Pressable>}
      </View>
    </View>
  );
}

type Editing = { title: string; value: Bi; save: (v: Bi) => void } | null;

// Everything about the Meditate section, the practice gate and the opening
// question. Each change is saved as you make it.
export function MedEditorScreen({ onBack }: { onBack: () => void }) {
  const { meditation, gate, opening, setSetting, items } = useStore();
  const [editing, setEditing] = useState<Editing>(null);
  const [hi, setHi] = useState('');
  const [en, setEn] = useState('');
  const [openReason, setOpenReason] = useState<string | null>(null);

  const save = (m: MedConfig) => setSetting('meditation', m);
  const edit = (title: string, value: Bi, onSave: (v: Bi) => void) => {
    setHi(value.hi);
    setEn(value.en);
    setEditing({ title, value, save: onSave });
  };
  const setLevel = (id: string, p: Partial<MedLevel>) => save({ ...meditation, levels: meditation.levels.map((l) => (l.id === id ? { ...l, ...p } : l)) });
  const setReason = (id: string, p: Partial<MedReason>) => save({ ...meditation, reasons: meditation.reasons.map((r) => (r.id === id ? { ...r, ...p } : r)) });

  return (
    <Page title="Meditation and progress" onBack={onBack} backLabel="Back">
      <Text style={[pg.section, { marginTop: 4 }]}>OPENING QUESTION</Text>
      <BiRow title="Shown once, when the app is first opened" value={opening} onEdit={() => edit('Opening question', opening, (v) => setSetting('opening', v))} />

      <Text style={pg.section}>VERSES OPEN WITH PRACTICE</Text>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Practice gate on</Text>
          <Text style={pg.rowSub}>New cards open only after a sitting. Paying does not skip this.</Text>
        </View>
        <Switch value={gate.enabled} onValueChange={(v) => setSetting('gate', { ...gate, enabled: v })} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} />
      </View>
      <Stepper label="Cards open at the start" value={gate.initialCards} min={1} max={items.length} onChange={(v) => setSetting('gate', { ...gate, initialCards: v })} />
      <Stepper label="Cards opened by each sitting" value={gate.cardsPerSitting} min={1} max={50} onChange={(v) => setSetting('gate', { ...gate, cardsPerSitting: v })} />

      <Text style={pg.section}>FIRST MESSAGE</Text>
      <BiRow title="Shown before the reader picks a reason" value={meditation.intro} onEdit={() => edit('First message', meditation.intro, (v) => save({ ...meditation, intro: v }))} />

      <Text style={pg.section}>EXPERIENCE LEVELS AND PLANS</Text>
      {meditation.levels.map((l) => (
        <View key={l.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 2 }]}>
          <Text style={pg.rowTitle}>{l.en}</Text>
          <Text style={st.preview}>{l.hi}</Text>
          <Stepper label="Minutes per sitting" value={l.minutes} min={1} max={120} onChange={(v) => setLevel(l.id, { minutes: v })} />
          <Stepper label="Sittings per day" value={l.timesPerDay} min={1} max={3} onChange={(v) => setLevel(l.id, { timesPerDay: v })} />
          <Stepper label="Days in the plan" value={l.days} min={1} max={365} onChange={(v) => setLevel(l.id, { days: v })} />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable style={st.link} onPress={() => edit('Level name', l, (v) => setLevel(l.id, v))} accessibilityRole="button"><Text style={st.linkText}>Edit name</Text></Pressable>
            {meditation.levels.length > 1 && (
              <Pressable style={st.link} onPress={() => save({ ...meditation, levels: meditation.levels.filter((x) => x.id !== l.id) })} accessibilityRole="button">
                <Text style={[st.linkText, { color: c.danger }]}>Delete</Text>
              </Pressable>
            )}
          </View>
        </View>
      ))}
      <Btn
        label="Add a level"
        kind="ghost"
        onPress={() => save({ ...meditation, levels: [...meditation.levels, { id: newId(), hi: 'नया स्तर', en: 'New level', minutes: 10, timesPerDay: 1, days: 21 }] })}
      />

      <Text style={pg.section}>REASONS AND DAILY INSTRUCTIONS</Text>
      <Text style={[pg.rowSub, { marginBottom: 10 }]}>Each reason has its own instruction for day 1, day 2 and so on. After the last one, that last instruction repeats.</Text>
      {meditation.reasons.map((r) => {
        const open = openReason === r.id;
        return (
          <View key={r.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 4 }, open && pg.rowOn]}>
            <Pressable onPress={() => setOpenReason(open ? null : r.id)} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text style={pg.rowTitle}>{r.en}</Text>
              <Text style={st.preview}>{r.hi} · {r.days.length} day instructions · {open ? 'tap to close' : 'tap to open'}</Text>
            </Pressable>
            {open && (
              <>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Pressable style={st.link} onPress={() => edit('Reason', r, (v) => setReason(r.id, v))} accessibilityRole="button"><Text style={st.linkText}>Edit name</Text></Pressable>
                  {meditation.reasons.length > 1 && (
                    <Pressable style={st.link} onPress={() => save({ ...meditation, reasons: meditation.reasons.filter((x) => x.id !== r.id) })} accessibilityRole="button">
                      <Text style={[st.linkText, { color: c.danger }]}>Delete reason</Text>
                    </Pressable>
                  )}
                </View>
                {r.days.map((d, i) => (
                  <BiRow
                    key={i}
                    title={`Day ${i + 1}`}
                    value={d}
                    onEdit={() => edit(`${r.en} · Day ${i + 1}`, d, (v) => setReason(r.id, { days: r.days.map((x, j) => (j === i ? v : x)) }))}
                    onDelete={r.days.length > 1 ? () => setReason(r.id, { days: r.days.filter((_, j) => j !== i) }) : undefined}
                  />
                ))}
                <Btn label="Add a day" kind="ghost" onPress={() => setReason(r.id, { days: [...r.days, { hi: 'नया निर्देश', en: 'New instruction' }] })} />
              </>
            )}
          </View>
        );
      })}
      <Btn
        label="Add a reason"
        kind="ghost"
        onPress={() => {
          const id = newId();
          save({ ...meditation, reasons: [...meditation.reasons, { id, hi: 'नया कारण', en: 'New reason', days: [{ hi: 'नया निर्देश', en: 'New instruction' }] }] });
          setOpenReason(id);
        }}
      />

      <Sheet visible={!!editing} title={editing?.title || ''} onClose={() => setEditing(null)}>
        <Text style={ss.label}>English</Text>
        <TextInput style={[ss.input, { minHeight: 120 }]} multiline value={en} onChangeText={setEn} />
        <Text style={ss.label}>हिंदी</Text>
        <TextInput style={[ss.input, { minHeight: 120 }]} multiline value={hi} onChangeText={setHi} />
        <View style={ss.row}>
          <Btn label="Cancel" kind="ghost" onPress={() => setEditing(null)} />
          <Btn
            label="Save"
            disabled={!hi.trim() || !en.trim()}
            onPress={() => {
              editing?.save({ ...editing.value, hi: hi.trim(), en: en.trim() });
              setEditing(null);
            }}
          />
        </View>
      </Sheet>
    </Page>
  );
}

const st = StyleSheet.create({
  rowLabel: { fontFamily: f.medium, fontSize: 13, color: c.muted },
  preview: { fontFamily: f.regular, fontSize: 15, lineHeight: 23, color: c.soft },
  link: { height: 44, justifyContent: 'center', paddingRight: 14 },
  linkText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 52 },
  step: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontFamily: f.semi, fontSize: 22, color: c.text, lineHeight: 26 },
});
