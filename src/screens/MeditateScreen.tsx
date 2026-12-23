import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../store';
import { num } from '../strings';
import { c, f, themed } from '../theme';
import { MedLevel } from '../types';
import { cancelAlarm, prepareRing, remindersSupported, scheduleEndAlarm, setDailyReminders, startRing, stopRing } from '../notify';
import { Btn } from '../components/Sheet';
import { Page, pg } from './Page';

const R = 104;
const LEN = 2 * Math.PI * R;
const dayKey = (ms: number) => new Date(ms).toDateString();
const WEEK_EN = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEK_HI = ['सो', 'मं', 'बु', 'गु', 'शु', 'श', 'र'];
// The seven days of this week, Monday first.
const weekDays = () => {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i).getTime());
};
const pad = (n: number) => String(n).padStart(2, '0');
const defaultTimes = (n: number) => (n <= 1 ? ['06:30'] : ['06:30', '21:00', '13:00'].slice(0, n).sort());

// Hour and minute steppers, so no extra picker library is needed.
function TimeRow({ value, onChange, lang }: { value: string; onChange: (v: string) => void; lang: 'hi' | 'en' }) {
  const [h, m] = value.split(':').map(Number);
  const set = (nh: number, nm: number) => onChange(`${pad((nh + 24) % 24)}:${pad((nm + 60) % 60)}`);
  const Step = ({ label, onPress, a11y }: { label: string; onPress: () => void; a11y: string }) => (
    <Pressable style={st.step} onPress={onPress} accessibilityRole="button" accessibilityLabel={a11y}>
      <Text style={st.stepText}>{label}</Text>
    </Pressable>
  );
  return (
    <View style={st.timeRow}>
      <Step label="−" onPress={() => set(h - 1, m)} a11y="Hour earlier" />
      <Text style={st.time}>{num(lang, pad(h))}</Text>
      <Step label="+" onPress={() => set(h + 1, m)} a11y="Hour later" />
      <Text style={st.colon}>:</Text>
      <Step label="−" onPress={() => set(h, m - 5)} a11y="Five minutes earlier" />
      <Text style={st.time}>{num(lang, pad(m))}</Text>
      <Step label="+" onPress={() => set(h, m + 5)} a11y="Five minutes later" />
    </View>
  );
}

export function MeditateScreen({ onRunning }: { onRunning: (running: boolean) => void }) {
  const { meditation, plan, lang, startPlan, setPlanTimes, clearPlan, recordSitting, medSeconds, sittings, t } = useStore();
  const insets = useSafeAreaInsets();
  const pick = (b: { hi: string; en: string }) => (lang === 'hi' ? b.hi : b.en);

  // ---- choosing a plan ----
  const [step, setStep] = useState(0);
  const [reasonId, setReasonId] = useState<string | null>(null);
  const [levelId, setLevelId] = useState<string | null>(null);
  const [times, setTimes] = useState<string[]>(['06:30']);
  const [editingTimes, setEditingTimes] = useState(false);

  // ---- a sitting ----
  const [endAt, setEndAt] = useState<number | null>(null);
  const [left, setLeft] = useState(0);
  const [ringing, setRinging] = useState(false);
  const alarmId = useRef<string | null>(null);
  // Tell the app when a sitting is running, so the bottom bar steps away.
  useEffect(() => {
    onRunning(endAt !== null);
    return () => onRunning(false);
  }, [endAt, onRunning]);
  const startedAt = useRef(0);
  const planned = useRef(0);

  const reason = meditation.reasons.find((r) => r.id === plan?.reasonId) || null;
  const level = meditation.levels.find((l) => l.id === plan?.levelId) || null;

  useEffect(() => {
    if (endAt === null) return;
    activateKeepAwakeAsync('sitting').catch(() => {});
    const tick = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) {
        clearInterval(tick);
        setRinging(true);
        startRing();
      }
    }, 500);
    return () => {
      clearInterval(tick);
      deactivateKeepAwake('sitting').catch(() => {});
    };
  }, [endAt]);

  // Leaving the screen stops any ringing.
  useEffect(
    () => () => {
      stopRing();
      cancelAlarm(alarmId.current);
    },
    [],
  );

  const applyReminders = (list: string[]) => setDailyReminders(list, t('remindTitle'), t('remindBody'));

  const begin = async (l: MedLevel) => {
    const seconds = l.minutes * 60;
    prepareRing();
    startedAt.current = Date.now();
    planned.current = seconds;
    setLeft(seconds);
    setRinging(false);
    setEndAt(Date.now() + seconds * 1000);
    alarmId.current = await scheduleEndAlarm(seconds, t('alarmTitle'), t('alarmBody'));
  };
  const endEarly = () => {
    cancelAlarm(alarmId.current);
    alarmId.current = null;
    setEndAt(null);
    // Stopped before the bell: the time sat until now still counts.
    recordSitting(Math.min(planned.current, (Date.now() - startedAt.current) / 1000));
  };
  const stopAlarm = () => {
    stopRing();
    setRinging(false);
    setEndAt(null);
    recordSitting(planned.current);
  };

  // ---------- sitting in progress ----------
  if (endAt !== null && level) {
    const total = level.minutes * 60;
    const offset = LEN * (left / total);
    const clock = `${num(lang, Math.floor(left / 60))}:${num(lang, pad(left % 60))}`;
    return (
      <View style={[st.sit, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 32 }]}>
        <Text style={st.sitHead}>{t('meditate').toUpperCase()}</Text>
        <View style={{ alignItems: 'center' }}>
          <View style={st.ring} accessibilityRole="timer" accessibilityLabel={clock}>
            <Svg width={220} height={220} viewBox="0 0 220 220">
              <Circle cx="110" cy="110" r={R} fill="none" stroke={c.line} strokeWidth={3} />
              <Circle
                cx="110" cy="110" r={R} fill="none" stroke={c.accent} strokeWidth={3} strokeLinecap="round"
                strokeDasharray={`${LEN} ${LEN}`} strokeDashoffset={offset} transform="rotate(-90 110 110)"
              />
            </Svg>
            <Text style={st.clock}>{clock}</Text>
          </View>
          {ringing && <Text style={st.timeUp}>{t('timeUp')}</Text>}
        </View>
        {ringing ? (
          <Pressable style={st.solid} onPress={stopAlarm} accessibilityRole="button">
            <Text style={st.solidText}>{t('stopAlarm')}</Text>
          </Pressable>
        ) : (
          <Pressable style={st.ghost} onPress={endEarly} accessibilityRole="button">
            <Text style={st.ghostText}>{t('endEarly')}</Text>
          </Pressable>
        )}
      </View>
    );
  }

  // ---------- plan chosen: today's practice ----------
  if (plan && reason && level) {
    const days = Array.from(new Set(plan.sessions.map(dayKey)));
    const satToday = plan.sessions.filter((s) => dayKey(s) === dayKey(Date.now())).length;
    const dayNo = Math.max(1, days.includes(dayKey(Date.now())) ? days.length : days.length + 1);
    const finished = dayNo > level.days;
    const instruction = reason.days[Math.min(dayNo, reason.days.length) - 1];
    return (
      <Page title={t('meditate')} tab>
        <Text style={st.heroLabel}>{t('timeSat').toUpperCase()}</Text>
        <View style={st.heroRow}>
          <Text style={st.hero}>{num(lang, Math.floor(medSeconds / 3600))}</Text>
          <Text style={st.unit}>{t('hoursShort')}</Text>
          <Text style={[st.hero, { marginLeft: 14 }]}>{num(lang, Math.floor((medSeconds % 3600) / 60))}</Text>
          <Text style={st.unit}>{t('minShort')}</Text>
        </View>
        <View style={st.stats}>
          <View style={st.stat}>
            <Text style={st.statLabel}>{t('sittingsWord').toUpperCase()}</Text>
            <Text style={st.statValue}>{num(lang, sittings)}</Text>
          </View>
          <View style={st.stat}>
            <Text style={st.statLabel}>{t('todayWord').toUpperCase()}</Text>
            <Text style={st.statValue}>{num(lang, satToday)} <Text style={st.statSmall}>/ {num(lang, level.timesPerDay)} · {num(lang, level.minutes)} {t('minShort')}</Text></Text>
          </View>
          <View style={st.stat}>
            <Text style={st.statLabel}>{t('day').toUpperCase()}</Text>
            <Text style={st.statValue}>{num(lang, Math.min(dayNo, level.days))} <Text style={st.statSmall}>/ {num(lang, level.days)}</Text></Text>
          </View>
        </View>
        <Text style={[st.heroLabel, { color: c.muted, marginTop: 26 }]}>{t('thisWeek').toUpperCase()}</Text>
        <View style={st.week}>
          {weekDays().map((d, i) => {
            const done = days.includes(dayKey(d));
            return (
              <View key={i} style={[st.dayDot, done && st.dayDotOn]}>
                <Text style={[st.dayDotText, done && { color: c.ink }]}>{(lang === 'hi' ? WEEK_HI : WEEK_EN)[i]}</Text>
              </View>
            );
          })}
        </View>
        <Text style={[pg.rowSub, { marginTop: 14 }]}>{pick(reason)}</Text>
        {finished && <Text style={[st.body, { color: c.accent, marginTop: 14 }]}>{t('planDone')}</Text>}

        <Text style={pg.section}>{t('todayInstruction').toUpperCase()}</Text>
        {instruction && <Text style={st.instruction}>{pick(instruction)}</Text>}

        <View style={{ height: 28 }} />
        <Btn label={`${t('sitNow')} · ${num(lang, level.minutes)} ${t('minutes')}`} onPress={() => begin(level)} />

        <Text style={pg.section}>{t('sitTimes').toUpperCase()}</Text>
        {editingTimes ? (
          <>
            {times.map((v, i) => (
              <TimeRow key={i} value={v} lang={lang} onChange={(nv) => setTimes((list) => list.map((x, j) => (j === i ? nv : x)))} />
            ))}
            <View style={{ height: 12 }} />
            <Btn
              label={t('saveBtn')}
              onPress={() => {
                setPlanTimes(times);
                applyReminders(times);
                setEditingTimes(false);
              }}
            />
          </>
        ) : (
          <>
            <Text style={st.body}>{plan.times.map((v) => num(lang, v)).join('   ·   ')}</Text>
            <View style={st.links}>
              <Pressable
                style={st.link}
                accessibilityRole="button"
                onPress={() => {
                  setTimes(plan.times);
                  setEditingTimes(true);
                }}
              >
                <Text style={st.linkText}>{t('changeTimes')}</Text>
              </Pressable>
              <Pressable
                style={st.link}
                accessibilityRole="button"
                onPress={() => {
                  applyReminders([]);
                  clearPlan();
                  setStep(0);
                  setReasonId(null);
                  setLevelId(null);
                }}
              >
                <Text style={st.linkText}>{t('changePlan')}</Text>
              </Pressable>
            </View>
          </>
        )}
      </Page>
    );
  }

  // ---------- no plan yet: reason -> experience -> plan and times ----------
  const chosenLevel = meditation.levels.find((l) => l.id === levelId) || null;
  return (
    <Page title={t('meditate')} onBack={step === 0 ? undefined : () => setStep(step - 1)} backLabel={t('back')} tab>
      {step === 0 && (
        <>
          <Text style={st.intro}>{pick(meditation.intro)}</Text>
          <Text style={pg.section}>{t('whyMeditate').toUpperCase()}</Text>
          <View accessibilityRole="radiogroup">
            {meditation.reasons.map((r) => (
              <Pressable key={r.id} style={[pg.row, reasonId === r.id && pg.rowOn]} onPress={() => setReasonId(r.id)} accessibilityRole="radio" accessibilityState={{ selected: reasonId === r.id }}>
                <View style={[pg.dot, reasonId === r.id && pg.dotOn]} />
                <Text style={[pg.rowTitle, { flex: 1 }]}>{pick(r)}</Text>
              </Pressable>
            ))}
          </View>
          <View style={{ height: 14 }} />
          <Btn label={t('next')} onPress={() => setStep(1)} disabled={!reasonId} />
        </>
      )}
      {step === 1 && (
        <>
          <Text style={[pg.section, { marginTop: 4 }]}>{t('yourExperience').toUpperCase()}</Text>
          <View accessibilityRole="radiogroup">
            {meditation.levels.map((l) => (
              <Pressable key={l.id} style={[pg.row, levelId === l.id && pg.rowOn]} onPress={() => setLevelId(l.id)} accessibilityRole="radio" accessibilityState={{ selected: levelId === l.id }}>
                <View style={[pg.dot, levelId === l.id && pg.dotOn]} />
                <Text style={[pg.rowTitle, { flex: 1 }]}>{pick(l)}</Text>
              </Pressable>
            ))}
          </View>
          <View style={{ height: 14 }} />
          <Btn
            label={t('next')}
            disabled={!levelId}
            onPress={() => {
              const l = meditation.levels.find((x) => x.id === levelId);
              if (l) setTimes(defaultTimes(l.timesPerDay));
              setStep(2);
            }}
          />
        </>
      )}
      {step === 2 && chosenLevel && reasonId && (
        <>
          <Text style={[pg.section, { marginTop: 4 }]}>{t('yourPlan').toUpperCase()}</Text>
          <Text style={st.plan}>
            {num(lang, chosenLevel.minutes)} {t('minutes')}, {chosenLevel.timesPerDay === 1 ? t('onceDay') : `${num(lang, chosenLevel.timesPerDay)} ${t('timesDay')}`}, {num(lang, chosenLevel.days)} {t('forDays')}
          </Text>
          <Text style={pg.section}>{t('sitTimes').toUpperCase()}</Text>
          <Text style={[pg.rowSub, { marginBottom: 8 }]}>{remindersSupported ? t('sitTimesHint') : t('sitTimesWeb')}</Text>
          {times.map((v, i) => (
            <TimeRow key={i} value={v} lang={lang} onChange={(nv) => setTimes((list) => list.map((x, j) => (j === i ? nv : x)))} />
          ))}
          <View style={{ height: 20 }} />
          <Btn
            label={t('begin')}
            onPress={() => {
              startPlan(reasonId, chosenLevel.id, times);
              applyReminders(times);
            }}
          />
        </>
      )}
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  heroLabel: { fontFamily: f.medium, fontSize: 12.5, letterSpacing: 1.2, color: c.accent },
  heroRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 6 },
  hero: { fontFamily: f.display, fontSize: 88, lineHeight: 104, color: c.text },
  unit: { fontFamily: f.regular, fontSize: 20, color: c.muted, marginLeft: 6 },
  stats: { flexDirection: 'row', gap: 10, marginTop: 14 },
  stat: { flex: 1, backgroundColor: c.panel, borderRadius: 18, paddingVertical: 14, paddingHorizontal: 14 },
  statLabel: { fontFamily: f.medium, fontSize: 11.5, letterSpacing: 1, color: c.muted },
  statValue: { fontFamily: f.semi, fontSize: 24, lineHeight: 32, color: c.text, marginTop: 2 },
  statSmall: { fontFamily: f.regular, fontSize: 13, color: c.muted },
  week: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  dayDot: { width: 38, height: 38, borderRadius: 19, borderWidth: 1.5, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  dayDotOn: { backgroundColor: c.accent, borderColor: c.accent },
  dayDotText: { fontFamily: f.medium, fontSize: 12.5, color: c.muted },
  intro: { fontFamily: f.regular, fontSize: 20, lineHeight: 32, color: c.text },
  body: { fontFamily: f.regular, fontSize: 17, lineHeight: 27, color: c.soft },
  plan: { fontFamily: f.semi, fontSize: 24, lineHeight: 36, color: c.text },
  day: { fontFamily: f.display, fontSize: 34, lineHeight: 44, color: c.text },
  dayOf: { fontFamily: f.regular, fontSize: 20, color: c.muted },
  instruction: { fontFamily: f.regular, fontSize: 20, lineHeight: 33, color: c.text },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  time: { fontFamily: f.semi, fontSize: 26, color: c.text, minWidth: 40, textAlign: 'center' },
  colon: { fontFamily: f.semi, fontSize: 26, color: c.muted, marginHorizontal: 2 },
  step: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontFamily: f.semi, fontSize: 22, color: c.text, lineHeight: 26 },
  links: { flexDirection: 'row', gap: 8, marginTop: 8 },
  link: { height: 44, justifyContent: 'center', paddingRight: 16 },
  linkText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  sit: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between', alignItems: 'center' },
  sitHead: { fontFamily: f.medium, fontSize: 14, letterSpacing: 1.1, color: c.accent },
  ring: { width: 220, height: 220, alignItems: 'center', justifyContent: 'center' },
  clock: { position: 'absolute', fontFamily: f.medium, fontSize: 34, color: c.text },
  timeUp: { fontFamily: f.regular, fontSize: 19, color: c.text, marginTop: 28 },
  solid: { alignSelf: 'stretch', height: 56, borderRadius: 28, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  solidText: { fontFamily: f.semi, fontSize: 18, color: c.ink },
  ghost: { height: 48, paddingHorizontal: 24, borderRadius: 24, borderWidth: 1, borderColor: c.border, justifyContent: 'center' },
  ghostText: { fontFamily: f.regular, fontSize: 15, color: c.soft },
}));
