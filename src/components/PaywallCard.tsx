import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../store';
import { online } from '../api';
import { StringKey } from '../strings';
import { c, f, themed } from '../theme';

// Shown as the last card when the paywall is on and the reader is not a member.
export function PaywallCard({ top, bottom }: { top: number; bottom: number }) {
  const { paywall, startSubscription, refreshEntitlement, t } = useStore();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<StringKey | null>(null);

  const subscribe = async () => {
    if (!online) return setMsg('payNotReady');
    setBusy(true);
    setMsg(null);
    try {
      const url = await startSubscription();
      if (url) await Linking.openURL(url);
      else setMsg('payFailed');
    } catch {
      setMsg('payFailed');
    }
    setBusy(false);
  };

  const check = async () => {
    if (!online) return setMsg('payNotReady');
    setBusy(true);
    setMsg(null);
    try {
      const active = await refreshEntitlement();
      if (!active) setMsg('payNotFound');
    } catch {
      setMsg('payFailed');
    }
    setBusy(false);
  };

  return (
    <View style={[st.card, { paddingTop: top, paddingBottom: bottom }]}>
      <View />
      <View>
        <View style={st.rule} />
        <Text style={st.title}>{t('payTitle')}</Text>
        <Text style={st.body}>{t('payBody')}</Text>
        <Text style={st.price}>{paywall.priceLabel}</Text>
        {msg && <Text style={st.msg}>{t(msg)}</Text>}
      </View>
      <View style={{ gap: 12 }}>
        <Pressable style={[st.solid, busy && { opacity: 0.6 }]} onPress={subscribe} disabled={busy} accessibilityRole="button">
          <Text style={st.solidText}>{t('subscribe')}</Text>
        </Pressable>
        <Pressable style={st.ghost} onPress={check} disabled={busy} accessibilityRole="button">
          <Text style={st.ghostText}>{t('alreadyPaid')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const st = themed(() => StyleSheet.create({
  card: { flex: 1, backgroundColor: c.ground, paddingHorizontal: 28, justifyContent: 'space-between' },
  rule: { width: 48, height: 2, backgroundColor: c.accent, marginBottom: 24 },
  title: { fontFamily: f.display, fontSize: 32, lineHeight: 44, color: c.text },
  body: { fontFamily: f.regular, fontSize: 18, lineHeight: 28, color: c.soft, marginTop: 12 },
  price: { fontFamily: f.semi, fontSize: 24, color: c.accent, marginTop: 24 },
  msg: { fontFamily: f.regular, fontSize: 15, color: c.muted, marginTop: 16 },
  solid: { height: 54, borderRadius: 27, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' },
  solidText: { fontFamily: f.semi, fontSize: 17, color: c.ink },
  ghost: { height: 50, borderRadius: 25, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' },
  ghostText: { fontFamily: f.regular, fontSize: 15, color: c.soft },
}));
