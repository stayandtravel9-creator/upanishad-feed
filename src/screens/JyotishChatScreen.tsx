import React, { useEffect, useMemo, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { api, online } from '../api';
import { useStore } from '../store';
import { num, StringKey } from '../strings';
import { c, f, themed } from '../theme';
import { makeChart } from '../jyotish/astro';
import { contextFor, localAnswer } from '../jyotish/answer';
import { Btn, sheetStyles as ss } from '../components/Sheet';
import { Page, pg } from './Page';

const two = (n: number) => String(n).padStart(2, '0');

// "Ask a question": a chat about the reader's chart, sold by time. The reader buys a
// session (the editor sets minutes and price), starts it, and asks until the clock runs
// out. Answers come from the server's AI, which may use only the chart and the rules that
// apply to it. With no server or AI connected, the answer is built from the rules directly.
export function JyotishChatScreen({ onBack }: { onBack: () => void }) {
  const { t, lang, birth, jyotish, editor, editorKey, deviceId, chatUntil, chatReady, chatLog, setChat, addChatLine, clearChat } = useStore();
  const [now, setNow] = useState(Date.now());
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<StringKey | null>(null);
  const chart = useMemo(() => (birth ? makeChart(birth) : null), [birth]);
  const left = Math.max(0, chatUntil - now);
  const active = left > 0;

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  // What the server knows about this phone's sessions.
  const refresh = async () => {
    if (!online) return setMsg('payNotReady');
    setBusy(true);
    setMsg(null);
    try {
      const s = await api.jySessions(deviceId);
      setChat({ chatUntil: s.until, chatReady: s.ready });
      if (!s.until && s.ready.length === 0) setMsg('payNotFound');
    } catch {
      setMsg('payFailed');
    }
    setBusy(false);
  };
  useEffect(() => {
    if (online) api.jySessions(deviceId).then((s) => setChat({ chatUntil: s.until, chatReady: s.ready })).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const buy = async (packId: string) => {
    if (!online) return setMsg('payNotReady');
    setBusy(true);
    setMsg(null);
    try {
      const { url } = await api.jyBuy(deviceId, packId);
      await Linking.openURL(url);
    } catch {
      setMsg('payFailed');
    }
    setBusy(false);
  };
  const start = async (sessionId: string) => {
    setBusy(true);
    try {
      const s = await api.jyStart(deviceId, sessionId);
      setChat({ chatUntil: s.until, chatReady: s.ready });
    } catch {
      setMsg('payFailed');
    }
    setBusy(false);
  };

  const send = async () => {
    const question = text.trim();
    if (!question || !chart || busy) return;
    setText('');
    addChatLine({ role: 'user', text: question, at: Date.now() });
    setBusy(true);
    let answer = '';
    let local = false;
    if (online) {
      try {
        const r = await api.jyChat(
          { deviceId, question, lang, context: contextFor(chart, jyotish.edits, Date.now()), history: chatLog.slice(-6).map((m) => ({ role: m.role, text: m.text })) },
          editorKey || undefined,
        );
        answer = r.answer;
      } catch {}
    }
    if (!answer) {
      answer = localAnswer(question, chart, jyotish.edits, Date.now(), lang);
      local = true;
    }
    addChatLine({ role: 'assistant', text: answer, at: Date.now(), local });
    setBusy(false);
  };

  const packs = jyotish.packs.filter((p) => p.on);
  const clock = `${num(lang, two(Math.floor(left / 60000)))}:${num(lang, two(Math.floor((left % 60000) / 1000)))}`;

  return (
    <Page title={t('jyAsk')} onBack={onBack} backLabel={t('back')}>
      {active ? (
        <View style={st.clockRow}>
          <Text style={st.clockLabel}>{t('jyLeft').toUpperCase()}</Text>
          <Text style={st.clock} accessibilityRole="timer">{clock}</Text>
        </View>
      ) : (
        <>
          {chatUntil > 0 && <Text style={st.ended}>{t('jyEnded')}</Text>}
          {chatReady.map((r) => (
            <View key={r.id} style={{ marginBottom: 12 }}>
              <Btn label={`${t('jyStart')} · ${num(lang, r.minutes)} ${t('jyMinutes')}`} onPress={() => start(r.id)} disabled={busy} />
            </View>
          ))}
          {chatReady.length > 0 && <Text style={st.note}>{t('jyClock')}</Text>}

          <Text style={pg.section}>{t('jyChoose').toUpperCase()}</Text>
          {packs.map((p) => (
            <View key={p.id} style={st.pack}>
              <View style={{ flex: 1 }}>
                <Text style={st.packName}>{p[lang]}</Text>
                <Text style={st.packSub}>{num(lang, p.minutes)} {t('jyMinutes')}</Text>
              </View>
              <Text style={st.price}>₹{num(lang, p.price)}</Text>
              <Pressable style={[st.buy, busy && { opacity: 0.6 }]} onPress={() => buy(p.id)} disabled={busy} accessibilityRole="button" accessibilityLabel={`${t('jyBuy')} ${p.en}`}>
                <Text style={st.buyText}>{t('jyBuy')}</Text>
              </Pressable>
            </View>
          ))}
          {msg && <Text style={st.msg}>{t(msg)}</Text>}
          <Pressable style={st.link} onPress={refresh} disabled={busy} accessibilityRole="button">
            <Text style={st.linkText}>{t('jyPaid')}</Text>
          </Pressable>
          {editor && (
            <Pressable style={st.link} onPress={() => setChat({ chatUntil: Date.now() + 10 * 60000 })} accessibilityRole="button">
              <Text style={st.linkText}>{t('jyTest')}</Text>
            </Pressable>
          )}
        </>
      )}

      {chatLog.length > 0 && <View style={{ height: 8 }} />}
      {chatLog.map((m, i) => (
        <View key={i} style={[st.bubble, m.role === 'user' ? st.mine : st.theirs]}>
          <Text style={[st.bubbleText, m.role === 'user' && { color: c.ink }]}>{m.text}</Text>
          {m.local && <Text style={st.localNote}>{t('jyLocalNote')}</Text>}
        </View>
      ))}
      {busy && active && <Text style={st.note}>{t('jyThinking')}</Text>}

      {active && (
        <View style={{ marginTop: 14 }}>
          <TextInput style={[ss.input, { minHeight: 70 }]} multiline value={text} onChangeText={setText} placeholder={t('jyType')} placeholderTextColor={c.muted} maxLength={600} accessibilityLabel={t('jyType')} />
          <View style={{ height: 12 }} />
          <Btn label={t('jySend')} onPress={send} disabled={busy || !text.trim()} />
        </View>
      )}
      {chatLog.length > 0 && (
        <Pressable style={st.link} onPress={clearChat} accessibilityRole="button">
          <Text style={st.linkText}>{t('jyClear')}</Text>
        </Pressable>
      )}
      <Text style={st.disclaimer}>{t('jyChatNote')}</Text>
    </Page>
  );
}

const st = themed(() => StyleSheet.create({
  clockRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 },
  clockLabel: { fontFamily: f.medium, fontSize: 12.5, letterSpacing: 1.2, color: c.accent },
  clock: { fontFamily: f.display, fontSize: 56, lineHeight: 70, color: c.text },
  ended: { fontFamily: f.regular, fontSize: 16, color: c.soft, marginBottom: 12 },
  note: { fontFamily: f.regular, fontSize: 14, lineHeight: 21, color: c.muted, marginTop: 6 },
  pack: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.panel, borderRadius: 20, padding: 18, marginBottom: 12 },
  packName: { fontFamily: f.semi, fontSize: 19, color: c.text },
  packSub: { fontFamily: f.regular, fontSize: 14, color: c.muted, marginTop: 2 },
  price: { fontFamily: f.display, fontSize: 26, color: c.text },
  buy: { height: 46, paddingHorizontal: 20, borderRadius: 23, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  buyText: { fontFamily: f.semi, fontSize: 16, color: c.ink },
  msg: { fontFamily: f.regular, fontSize: 15, color: c.danger, marginTop: 4 },
  link: { height: 46, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { fontFamily: f.medium, fontSize: 15, color: c.accent },
  bubble: { borderRadius: 20, paddingVertical: 14, paddingHorizontal: 16, marginBottom: 10, maxWidth: '92%' },
  mine: { backgroundColor: c.accent, alignSelf: 'flex-end', borderBottomRightRadius: 6 },
  theirs: { backgroundColor: c.panel, alignSelf: 'flex-start', borderBottomLeftRadius: 6 },
  bubbleText: { fontFamily: f.regular, fontSize: 16.5, lineHeight: 26, color: c.text },
  localNote: { fontFamily: f.regular, fontSize: 12.5, color: c.muted, marginTop: 8 },
  disclaimer: { fontFamily: f.regular, fontSize: 13.5, lineHeight: 21, color: c.muted, marginTop: 18 },
}));
