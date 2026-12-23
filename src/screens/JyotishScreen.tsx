import React, { useMemo, useState } from 'react';
import { Linking, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { online } from '../api';
import { useStore } from '../store';
import { num, StringKey } from '../strings';
import { c, f, themed } from '../theme';
import { Lang, Verse } from '../types';
import { bookOf } from '../data/books';
import { Birth, Chart, GRAHAS, makeChart, runningDasha } from '../jyotish/astro';
import { factOf, GRAHA_NAME, houseName, NAKSHATRAS, readingsFor, SIGNS, Topic } from '../jyotish';
import { places, placeStates } from '../jyotish/places';
import { Btn, sheetStyles as ss } from '../components/Sheet';
import { Kundli, SHORT } from '../components/Kundli';
import { Page, pg } from './Page';

const two = (n: number) => String(n).padStart(2, '0');
const dateText = (lang: Lang, ms: number) => {
  const d = new Date(ms);
  return num(lang, `${two(d.getDate())}.${two(d.getMonth() + 1)}.${d.getFullYear()}`);
};
const daysIn = (y: number, m: number) => new Date(y, m, 0).getDate();

// ---------- the birth details form ----------
function BirthForm({ initial, onDone }: { initial: Birth | null; onDone: (b: Birth) => void }) {
  const { t } = useStore();
  const [day, setDay] = useState(initial ? String(initial.day) : '');
  const [month, setMonth] = useState(initial ? String(initial.month) : '');
  const [year, setYear] = useState(initial ? String(initial.year) : '');
  const [hour, setHour] = useState(initial && initial.timeKnown ? String(initial.hour) : '');
  const [minute, setMinute] = useState(initial && initial.timeKnown ? String(initial.minute) : '');
  const [noTime, setNoTime] = useState(initial ? !initial.timeKnown : false);
  const [query, setQuery] = useState(initial?.place || '');
  const [picked, setPicked] = useState<{ place: string; lat: number; lon: number } | null>(initial ? { place: initial.place, lat: initial.lat, lon: initial.lon } : null);
  const [abroad, setAbroad] = useState(initial ? initial.utcOffset !== 5.5 : false);
  const [lat, setLat] = useState(initial && initial.utcOffset !== 5.5 ? String(initial.lat) : '');
  const [lon, setLon] = useState(initial && initial.utcOffset !== 5.5 ? String(initial.lon) : '');
  const [offset, setOffset] = useState(initial && initial.utcOffset !== 5.5 ? String(initial.utcOffset) : '');
  const [bad, setBad] = useState(false);

  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2 || (picked && picked.place === query)) return [];
    const starts = places.filter((p) => p[0].toLowerCase().startsWith(q));
    const rest = starts.length < 8 ? places.filter((p) => !p[0].toLowerCase().startsWith(q) && p[0].toLowerCase().includes(q)) : [];
    return [...starts, ...rest].slice(0, 8);
  }, [query, picked]);

  const submit = () => {
    const y = Number(year), m = Number(month), d = Number(day);
    const h = noTime ? 12 : Number(hour), mi = noTime ? 0 : Number(minute);
    const okDate = Number.isInteger(y) && y >= 1900 && y <= 2100 && Number.isInteger(m) && m >= 1 && m <= 12 && Number.isInteger(d) && d >= 1 && d <= daysIn(y, m);
    const okTime = noTime || (hour !== '' && minute !== '' && Number.isInteger(h) && h >= 0 && h <= 23 && Number.isInteger(mi) && mi >= 0 && mi <= 59);
    let where: { place: string; lat: number; lon: number; utcOffset: number } | null = null;
    if (abroad) {
      const la = Number(lat), lo = Number(lon), of = Number(offset);
      if (lat !== '' && lon !== '' && offset !== '' && Math.abs(la) <= 66 && Math.abs(lo) <= 180 && Math.abs(of) <= 14) where = { place: query.trim() || `${la}, ${lo}`, lat: la, lon: lo, utcOffset: of };
    } else if (picked) where = { ...picked, utcOffset: 5.5 };
    if (!okDate || !okTime || !where) return setBad(true);
    onDone({ year: y, month: m, day: d, hour: h, minute: mi, timeKnown: !noTime, ...where });
  };

  const box = (value: string, set: (v: string) => void, ph: string, max: number, label: string) => (
    <TextInput style={[ss.input, st.box]} value={value} onChangeText={(v) => set(v.replace(/[^0-9]/g, ''))} placeholder={ph} placeholderTextColor={c.muted} keyboardType="number-pad" maxLength={max} accessibilityLabel={label} />
  );

  return (
    <View>
      <Text style={st.intro}>{t('jyIntro')}</Text>
      <Text style={ss.label}>{t('jyDate')}</Text>
      <View style={st.boxes}>
        {box(day, setDay, 'DD', 2, 'Day')}
        {box(month, setMonth, 'MM', 2, 'Month')}
        {box(year, setYear, 'YYYY', 4, 'Year')}
      </View>

      <Text style={ss.label}>{t('jyTime')}</Text>
      <View style={[st.boxes, noTime && { opacity: 0.4 }]} pointerEvents={noTime ? 'none' : 'auto'}>
        {box(hour, setHour, 'HH', 2, 'Hour')}
        {box(minute, setMinute, 'MM', 2, 'Minute')}
      </View>
      <View style={[pg.row, { marginTop: 12 }]}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>{t('jyNoTime')}</Text>
          <Text style={pg.rowSub}>{t('jyNoTimeSub')}</Text>
        </View>
        <Switch value={noTime} onValueChange={setNoTime} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} accessibilityLabel={t('jyNoTime')} />
      </View>

      <Text style={ss.label}>{t('jyPlace')}</Text>
      <TextInput
        style={ss.input}
        value={query}
        onChangeText={(v) => {
          setQuery(v);
          setPicked(null);
        }}
        placeholder={t('jyPlaceHint')}
        placeholderTextColor={c.muted}
        autoCorrect={false}
        accessibilityLabel={t('jyPlace')}
      />
      {!abroad &&
        found.map((p) => (
          <Pressable
            key={p[0] + p[1]}
            style={st.hit}
            accessibilityRole="button"
            onPress={() => {
              const place = `${p[0]}, ${placeStates[p[1]]}`;
              setPicked({ place, lat: p[2], lon: p[3] });
              setQuery(place);
            }}
          >
            <Text style={st.hitText}>{p[0]}</Text>
            <Text style={st.hitSub}>{placeStates[p[1]]}</Text>
          </Pressable>
        ))}
      <View style={[pg.row, { marginTop: 12 }]}>
        <View style={{ flex: 1 }}>
          <Text style={pg.rowTitle}>{t('jyAbroad')}</Text>
        </View>
        <Switch value={abroad} onValueChange={setAbroad} trackColor={{ true: c.accent, false: c.border }} thumbColor={c.text} accessibilityLabel={t('jyAbroad')} />
      </View>
      {abroad && (
        <>
          <Text style={ss.label}>{t('jyLat')}</Text>
          <TextInput style={ss.input} value={lat} onChangeText={setLat} keyboardType="numbers-and-punctuation" placeholder="51.51" placeholderTextColor={c.muted} accessibilityLabel={t('jyLat')} />
          <Text style={ss.label}>{t('jyLon')}</Text>
          <TextInput style={ss.input} value={lon} onChangeText={setLon} keyboardType="numbers-and-punctuation" placeholder="-0.13" placeholderTextColor={c.muted} accessibilityLabel={t('jyLon')} />
          <Text style={ss.label}>{t('jyOffset')}</Text>
          <TextInput style={ss.input} value={offset} onChangeText={setOffset} keyboardType="numbers-and-punctuation" placeholder="0" placeholderTextColor={c.muted} accessibilityLabel={t('jyOffset')} />
        </>
      )}

      {bad && <Text style={st.bad}>{t('jyBad')}</Text>}
      <View style={{ height: 22 }} />
      <Btn label={t('jyMake')} onPress={submit} />
      <Text style={st.private}>{t('jyPrivate')}</Text>
      <Text style={[st.private, { marginTop: 4 }]}>Places: GeoNames, CC BY 4.0</Text>
    </View>
  );
}

// ---------- the chart and the readings ----------
function ChartView({ chart, onEdit, onChat }: { chart: Chart; onEdit: () => void; onChat: () => void }) {
  const { t, lang, jyotish, subscriber, editor, allItems, startSubscription } = useStore();
  const [topic, setTopic] = useState<Topic>('career');
  const [w, setW] = useState(0);
  const [showTable, setShowTable] = useState(false);
  const [msg, setMsg] = useState<StringKey | null>(null);
  const now = Date.now();
  const running = runningDasha(chart, now);
  const locked = jyotish.paid && !subscriber && !editor;
  const readings = useMemo(() => readingsFor(chart, topic, jyotish.edits, now), [chart, topic, jyotish.edits]); // eslint-disable-line react-hooks/exhaustive-deps
  const b = chart.birth;
  const verseOf = (book: string, ref: string) => allItems.find((i) => i.type === 'verse' && i.book === book && i.ref === ref) as Verse | undefined;

  const subscribe = async () => {
    if (!online) return setMsg('payNotReady');
    try {
      const url = await startSubscription();
      if (url) await Linking.openURL(url);
      else setMsg('payFailed');
    } catch {
      setMsg('payFailed');
    }
  };

  return (
    <View>
      <Text style={st.birthLine}>
        {num(lang, `${two(b.day)}.${two(b.month)}.${b.year}`)}
        {b.timeKnown ? ` · ${num(lang, `${two(b.hour)}:${two(b.minute)}`)}` : ''} · {b.place}
      </Text>
      <Pressable style={st.link} onPress={onEdit} accessibilityRole="button">
        <Text style={st.linkText}>{t('jyEdit')}</Text>
      </Pressable>

      <Text style={[pg.section, { marginTop: 16 }]}>{t('jyChart').toUpperCase()}</Text>
      <Text style={st.hero}>{chart.houseFrom === 'lagna' ? `${SIGNS[chart.lagnaSign][lang]} ${t('jyLagna')}` : `${SIGNS[chart.moonSign][lang]} · ${t('jyMoon')}`}</Text>
      <View style={{ alignItems: 'center', marginTop: 12 }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        {w > 0 && <Kundli chart={chart} lang={lang} size={Math.min(w, 360)} />}
      </View>
      {chart.houseFrom === 'moon' && <Text style={st.note}>{t('jyFromMoon')}</Text>}
      <View style={st.stats}>
        <View style={st.stat}>
          <Text style={st.statLabel}>{t('jyMoon').toUpperCase()}</Text>
          <Text style={st.statValue}>{SIGNS[chart.moonSign][lang]}</Text>
        </View>
        <View style={st.stat}>
          <Text style={st.statLabel}>{t('jyNak').toUpperCase()}</Text>
          <Text style={st.statValue}>{NAKSHATRAS[chart.nakshatra][lang]}</Text>
        </View>
      </View>

      {running && (
        <>
          <Text style={[st.statLabel, { marginTop: 22 }]}>
            {t('jyDasha').toUpperCase()} · {GRAHA_NAME[running.maha.lord][lang].toUpperCase()} · {t('jyUntil').toUpperCase()} {dateText(lang, running.maha.end)}
          </Text>
          <View style={st.timeline}>
            {chart.dashas.map((d) => (
              <View key={d.lord} style={{ flex: d.end - d.start, backgroundColor: d.lord === running.maha.lord ? c.accent : now > d.end ? c.border : c.line, marginRight: 2 }} />
            ))}
          </View>
          <View style={st.timelineNames}>
            {chart.dashas.map((d) => (
              <Text key={d.lord} style={[st.timelineName, { flex: d.end - d.start }, d.lord === running.maha.lord && { color: c.accent, flexBasis: 34, flexShrink: 0 }]} numberOfLines={1}>{d.lord === running.maha.lord ? GRAHA_NAME[d.lord][lang] : SHORT[d.lord][lang]}</Text>
            ))}
          </View>
          <Text style={st.note}>{t('jyAntar')}: {GRAHA_NAME[running.antar.lord][lang]} · {t('jyUntil')} {dateText(lang, running.antar.end)}</Text>
        </>
      )}

      <Pressable style={st.link} onPress={() => setShowTable(!showTable)} accessibilityRole="button" accessibilityState={{ expanded: showTable }}>
        <Text style={st.linkText}>{t('positions')} {showTable ? '−' : '+'}</Text>
      </Pressable>
      {showTable && (
      <View style={[st.table, { marginTop: 2 }]}>
        {GRAHAS.map((g) => {
          const p = chart.placements[g];
          return (
            <View key={g} style={st.tr}>
              <Text style={[st.td, { flex: 1.1, color: c.text }]}>{GRAHA_NAME[g][lang]}</Text>
              <Text style={[st.td, { flex: 1.6 }]}>
                {SIGNS[p.sign][lang]} {num(lang, Math.floor(p.degree))}°{p.retro && g !== 'rahu' && g !== 'ketu' ? ` · ${t('jyRetro')}` : ''}
              </Text>
              <Text style={[st.td, { flex: 1.2, textAlign: 'right' }]}>{houseName(lang, p.house)}</Text>
            </View>
          );
        })}
      </View>
      )}

      {jyotish.chat && (
        <Pressable style={st.ask} onPress={onChat} accessibilityRole="button">
          <View style={{ flex: 1 }}>
            <Text style={st.askTitle}>{t('jyAsk')}</Text>
            <Text style={st.askSub}>{t('jyAskSub')}</Text>
          </View>
          <Text style={st.askArrow}>›</Text>
        </Pressable>
      )}

      <View style={st.tabs} accessibilityRole="tablist">
        {(['career', 'relationship'] as Topic[]).map((x) => (
          <Pressable key={x} style={[st.tab, topic === x && st.tabOn]} onPress={() => setTopic(x)} accessibilityRole="tab" accessibilityState={{ selected: topic === x }}>
            <Text style={[st.tabText, topic === x && st.tabTextOn]}>{x === 'career' ? t('jyCareer') : t('jyRelation')}</Text>
          </Pressable>
        ))}
      </View>

      {readings.length === 0 && <Text style={pg.empty}>{t('jyNothing')}</Text>}
      {readings.map(({ group, rules }) => (
        <View key={group.id}>
          <Text style={pg.section}>{group.title[lang].toUpperCase()}</Text>
          {rules.map((r) => {
            const v = r.verse ? verseOf(r.verse.book, r.verse.ref) : undefined;
            return (
              <View key={r.id} style={st.card}>
                <Text style={st.label}>{t('jyInChart').toUpperCase()}</Text>
                <Text style={st.body}>{factOf(r.when, chart, lang)}</Text>
                {locked ? (
                  <Text style={[st.body, { color: c.muted, marginTop: 12 }]}>{t('jyLocked')}</Text>
                ) : (
                  <>
                    <Text style={st.label}>{t('jySays').toUpperCase()}</Text>
                    <Text style={st.body}>{r.says[lang]}</Text>
                    <Text style={st.label}>{t('jyDo').toUpperCase()}</Text>
                    <Text style={st.body}>{r.do[lang]}</Text>
                    <Text style={st.label}>{t('jyAvoid').toUpperCase()}</Text>
                    <Text style={st.body}>{r.avoid[lang]}</Text>
                    {r.verse && v && (
                      <View style={st.verse}>
                        <Text style={st.label}>{t('jyVerse').toUpperCase()}</Text>
                        <Text style={st.verseRef}>
                          {bookOf(v.book).title[lang]} · {num(lang, v.ref)}
                        </Text>
                        {v.sloka.map((line, i) => (
                          <Text key={i} style={st.sloka}>{line}</Text>
                        ))}
                        <Text style={[st.body, { marginTop: 8 }]}>{r.verse.why[lang]}</Text>
                      </View>
                    )}
                    <Text style={st.source}>
                      {t('jySource')}: {group.source[lang]}
                      {!r.reviewed ? ` · ${t('jyUnreviewed')}` : ''}
                    </Text>
                  </>
                )}
              </View>
            );
          })}
        </View>
      ))}

      {locked && readings.length > 0 && (
        <View style={{ marginTop: 8 }}>
          {msg && <Text style={st.bad}>{t(msg)}</Text>}
          <Btn label={t('subscribe')} onPress={subscribe} />
        </View>
      )}
      <Text style={st.disclaimer}>{t('jyNote')}</Text>
    </View>
  );
}

export function JyotishScreen({ onChat }: { onChat: () => void }) {
  const { birth, setBirth, t } = useStore();
  const [editing, setEditing] = useState(!birth);
  const chart = useMemo(() => (birth ? makeChart(birth) : null), [birth]);
  return (
    <Page title={t('jyotish')} onBack={editing && birth ? () => setEditing(false) : undefined} backLabel={t('back')} tab>
      {editing || !chart ? (
        <BirthForm
          initial={birth}
          onDone={(b) => {
            setBirth(b);
            setEditing(false);
          }}
        />
      ) : (
        <ChartView chart={chart} onEdit={() => setEditing(true)} onChat={onChat} />
      )}
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  intro: { fontFamily: f.regular, fontSize: 17, lineHeight: 27, color: c.soft, marginBottom: 4 },
  boxes: { flexDirection: 'row', gap: 10 },
  box: { flexGrow: 1, flexBasis: 0, minWidth: 0, width: 0, textAlign: 'center', minHeight: 54 },
  hit: { minHeight: 52, justifyContent: 'center', paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: c.line },
  hitText: { fontFamily: f.medium, fontSize: 16, color: c.text },
  hitSub: { fontFamily: f.regular, fontSize: 13, color: c.muted },
  bad: { fontFamily: f.regular, fontSize: 15, color: c.danger, marginTop: 14 },
  private: { fontFamily: f.regular, fontSize: 13, color: c.muted, textAlign: 'center', marginTop: 14 },
  birthLine: { fontFamily: f.regular, fontSize: 16, lineHeight: 24, color: c.soft },
  link: { height: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  hero: { fontFamily: f.display, fontSize: 34, lineHeight: 46, color: c.text },
  stats: { flexDirection: 'row', gap: 10, marginTop: 14 },
  stat: { flex: 1, backgroundColor: c.panel, borderRadius: 18, paddingVertical: 14, paddingHorizontal: 16 },
  statLabel: { fontFamily: f.medium, fontSize: 11.5, letterSpacing: 1, color: c.muted },
  statValue: { fontFamily: f.semi, fontSize: 21, lineHeight: 30, color: c.text, marginTop: 2 },
  timeline: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden', marginTop: 10 },
  timelineNames: { flexDirection: 'row', marginTop: 6 },
  timelineName: { fontFamily: f.regular, fontSize: 10.5, color: c.muted, marginRight: 2 },
  ask: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.accent, borderRadius: 24, padding: 20, marginTop: 18 },
  askTitle: { fontFamily: f.display, fontSize: 24, lineHeight: 34, color: c.ink },
  askSub: { fontFamily: f.regular, fontSize: 14.5, lineHeight: 21, color: c.inkSoft, marginTop: 2 },
  askArrow: { fontFamily: f.regular, fontSize: 30, color: c.ink },
  fact: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.line },
  factLabel: { fontFamily: f.regular, fontSize: 15, color: c.muted },
  factValue: { fontFamily: f.medium, fontSize: 16, color: c.text, flexShrink: 1, textAlign: 'right' },
  note: { fontFamily: f.regular, fontSize: 14, lineHeight: 21, color: c.muted, marginTop: 10 },
  table: { marginTop: 22, borderWidth: 1, borderColor: c.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 6 },
  tr: { flexDirection: 'row', gap: 8, paddingVertical: 9 },
  td: { fontFamily: f.regular, fontSize: 14.5, color: c.soft },
  tabs: { flexDirection: 'row', gap: 10, marginTop: 28 },
  tab: { flex: 1, height: 48, borderRadius: 24, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: c.text, borderColor: c.text },
  tabText: { fontFamily: f.medium, fontSize: 16, color: c.soft },
  tabTextOn: { color: c.ink },
  card: { borderWidth: 1, borderColor: c.border, borderRadius: 18, padding: 20, marginBottom: 14, backgroundColor: c.panel },
  label: { fontFamily: f.medium, fontSize: 12.5, letterSpacing: 1, color: c.accent, marginTop: 16, marginBottom: 6 },
  body: { fontFamily: f.regular, fontSize: 17, lineHeight: 27, color: c.text },
  verse: { marginTop: 6, borderLeftWidth: 2, borderLeftColor: c.accent, paddingLeft: 14 },
  verseRef: { fontFamily: f.regular, fontSize: 14, color: c.muted, marginBottom: 6 },
  sloka: { fontFamily: f.sanskrit, fontSize: 17, lineHeight: 30, color: c.soft },
  source: { fontFamily: f.regular, fontSize: 13, lineHeight: 19, color: c.muted, marginTop: 16 },
  disclaimer: { fontFamily: f.regular, fontSize: 14, lineHeight: 22, color: c.muted, marginTop: 22 },
}));
