import React, { useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useStore } from '../store';
import { c, f, themed } from '../theme';
import { groups, rules, RuleEdit, withEdit } from '../jyotish';
import { Btn, Sheet, sheetStyles as ss } from '../components/Sheet';
import { Page, pg } from './Page';

type Field = 'says' | 'do' | 'avoid';
const FIELDS: { key: Field; label: string }[] = [
  { key: 'says', label: 'What the tradition says' },
  { key: 'do', label: 'Do' },
  { key: 'avoid', label: 'Avoid' },
];

// The Jyotish section: turn it on for readers, make readings paid or free, and correct,
// review or hide each rule. A rule shows "not yet reviewed" to readers until it is marked here.
export function JyotishEditorScreen({ onBack }: { onBack: () => void }) {
  const { jyotish, setSetting } = useStore();
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const save = (edits: Record<string, RuleEdit>) => setSetting('jyotish', { ...jyotish, edits });
  const patchRule = (id: string, p: RuleEdit) => save({ ...jyotish.edits, [id]: { ...jyotish.edits[id], ...p } });
  const reviewed = rules.filter((r) => jyotish.edits[r.id]?.reviewed).length;
  const open = openId ? rules.find((r) => r.id === openId) : null;

  const start = (id: string) => {
    const r = withEdit(rules.find((x) => x.id === id)!, jyotish.edits);
    setDraft({ saysEn: r.says.en, saysHi: r.says.hi, doEn: r.do.en, doHi: r.do.hi, avoidEn: r.avoid.en, avoidHi: r.avoid.hi });
    setOpenId(id);
  };

  return (
    <Page title="Jyotish" onBack={onBack} backLabel="Back">
      <Text style={pg.rowSub}>
        The chart is calculated exactly. The readings below were drafted from general knowledge of the Parashari tradition and have not been checked against the texts. Have a practising jyotishi read each rule, correct it, and mark it reviewed before you charge for this.
      </Text>
      <Text style={[pg.rowSub, { marginTop: 8, color: c.accent }]}>
        Reviewed: {reviewed} of {rules.length}
      </Text>

      <Text style={pg.section}>VISIBILITY</Text>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Show Jyotish to readers</Text>
          <Text style={pg.rowSub}>Off: only you, in editor mode, can open it.</Text>
        </View>
        <Switch value={jyotish.enabled} onValueChange={(v) => setSetting('jyotish', { ...jyotish, enabled: v })} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} accessibilityLabel="Show Jyotish to readers" />
      </View>
      <View style={pg.row}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>Readings need a subscription</Text>
          <Text style={pg.rowSub}>The chart stays free. Readers without a subscription see which rules apply, not what they say.</Text>
        </View>
        <Switch value={jyotish.paid} onValueChange={(v) => setSetting('jyotish', { ...jyotish, paid: v })} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} accessibilityLabel="Readings need a subscription" />
      </View>

      {groups.map((g) => (
        <View key={g.id}>
          <Text style={pg.section}>{`${g.topic === 'career' ? 'CAREER' : 'RELATIONSHIPS'} · ${g.title.en.toUpperCase()}`}</Text>
          <Text style={[pg.rowSub, { marginBottom: 8 }]}>{g.source.en}</Text>
          {rules.filter((r) => r.group === g.id).map((r0) => {
            const r = withEdit(r0, jyotish.edits);
            const when = r.when.kind === 'lordIn' ? `in the ${r.when.house}${['st', 'nd', 'rd'][r.when.house - 1] || 'th'} house` : r.when.kind === 'grahaIn' ? r.when.graha : r.when.graha;
            return (
              <Pressable key={r.id} style={[pg.row, { flexDirection: 'column', alignItems: 'stretch', gap: 4 }, r.hidden && { opacity: 0.5 }]} onPress={() => start(r.id)} accessibilityRole="button">
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                  <Text style={[pg.rowTitle, { textTransform: 'capitalize' }]}>{when}</Text>
                  <Text style={[st.badge, r.reviewed && { color: c.accent }]}>{r.hidden ? 'Hidden' : r.reviewed ? 'Reviewed' : 'Not reviewed'}</Text>
                </View>
                <Text style={pg.rowSub} numberOfLines={2}>{r.says.en}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}

      <Sheet visible={!!open} title="Edit rule" onClose={() => setOpenId(null)}>
        {open && (
          <>
            {FIELDS.map((fl) => (
              <View key={fl.key}>
                <Text style={ss.label}>{fl.label} · English</Text>
                <TextInput style={[ss.input, { minHeight: 80 }]} multiline value={draft[fl.key + 'En']} onChangeText={(v) => setDraft((d) => ({ ...d, [fl.key + 'En']: v }))} />
                <Text style={ss.label}>{fl.label} · हिंदी</Text>
                <TextInput style={[ss.input, { minHeight: 80 }]} multiline value={draft[fl.key + 'Hi']} onChangeText={(v) => setDraft((d) => ({ ...d, [fl.key + 'Hi']: v }))} />
              </View>
            ))}
            <View style={[pg.row, { marginTop: 18 }]}>
              <Text style={[pg.rowTitle, { flex: 1 }]}>Reviewed by a jyotishi</Text>
              <Switch value={!!jyotish.edits[open.id]?.reviewed} onValueChange={(v) => patchRule(open.id, { reviewed: v })} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} accessibilityLabel="Reviewed by a jyotishi" />
            </View>
            <View style={pg.row}>
              <Text style={[pg.rowTitle, { flex: 1 }]}>Hide this rule from readers</Text>
              <Switch value={!!jyotish.edits[open.id]?.hidden} onValueChange={(v) => patchRule(open.id, { hidden: v })} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} accessibilityLabel="Hide this rule from readers" />
            </View>
            <View style={ss.row}>
              <Btn label="Cancel" kind="ghost" onPress={() => setOpenId(null)} />
              <Btn
                label="Save"
                onPress={() => {
                  const t = (k: string) => (draft[k] || '').trim();
                  if (FIELDS.every((fl) => t(fl.key + 'En') && t(fl.key + 'Hi'))) {
                    patchRule(open.id, { says: { en: t('saysEn'), hi: t('saysHi') }, do: { en: t('doEn'), hi: t('doHi') }, avoid: { en: t('avoidEn'), hi: t('avoidHi') } });
                    setOpenId(null);
                  }
                }}
              />
            </View>
          </>
        )}
      </Sheet>
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  badge: { fontFamily: f.medium, fontSize: 13, color: c.muted },
}));
