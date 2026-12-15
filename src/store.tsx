import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from './config';
import { api, online } from './api';
import { katha } from './data/katha';
import { FeedItem, Flag, FlagReason, Lang, LangMode, Override, Overrides, PaywallConfig, PaywallItem } from './types';
import { StringKey, tr } from './strings';

type Persisted = {
  mode: LangMode;
  lang: Lang;
  saved: string[];
  notes: Record<string, string>;
  overrides: Overrides;
  flags: Flag[];
  paywall: PaywallConfig;
  subscriber: boolean;
  editorKey: string | null;
  deviceId: string;
};

const KEY = 'upanishad.state.v1';
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

const initial: Persisted = {
  mode: 'switch',
  lang: 'hi',
  saved: [],
  notes: {},
  overrides: {},
  flags: [],
  paywall: config.paywall,
  subscriber: false,
  editorKey: null,
  deviceId: '',
};

type Store = Persisted & {
  ready: boolean;
  t: (key: StringKey) => string;
  items: FeedItem[]; // every card, with edits applied
  feed: (FeedItem | PaywallItem)[]; // what this reader sees
  editor: boolean;
  setMode: (m: LangMode) => void;
  setLang: (l: Lang) => void;
  toggleSaved: (id: string) => void;
  setNote: (id: string, text: string) => void;
  unlockEditor: (key: string) => Promise<boolean>;
  lockEditor: () => void;
  saveEdit: (id: string, fields: Override) => Promise<boolean>;
  addFlag: (itemId: string, ref: string, reason: FlagReason, note: string) => void;
  loadFlags: () => Promise<Flag[]>;
  resolveFlag: (id: string) => Promise<void>;
  setPaywall: (p: PaywallConfig) => Promise<void>;
  startSubscription: () => Promise<string | null>;
  refreshEntitlement: () => Promise<boolean>;
};

const Ctx = createContext<Store | null>(null);
export const useStore = (): Store => {
  const v = useContext(Ctx);
  if (!v) throw new Error('StoreProvider missing');
  return v;
};

function applyOverrides(list: FeedItem[], overrides: Overrides): FeedItem[] {
  return list.map((item) => {
    const o = overrides[item.id];
    if (!o) return item;
    const next: FeedItem = { ...item };
    if (typeof o.hi === 'string' && o.hi.trim()) next.hi = o.hi;
    if (typeof o.en === 'string' && o.en.trim()) next.en = o.en;
    if (next.type === 'verse' && typeof o.sloka === 'string' && o.sloka.trim()) {
      next.sloka = o.sloka.split('\n').map((l) => l.trim()).filter(Boolean);
    }
    return next;
  });
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Persisted>(initial);
  const [ready, setReady] = useState(false);

  // Load what was saved on this phone, then ask the server (if any) for the latest.
  useEffect(() => {
    let alive = true;
    (async () => {
      let loaded: Persisted = { ...initial };
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) loaded = { ...initial, ...JSON.parse(raw) };
      } catch {}
      if (!loaded.deviceId) loaded.deviceId = newId() + newId();
      if (loaded.mode === 'hi' || loaded.mode === 'en') loaded.lang = loaded.mode;
      if (!alive) return;
      setState(loaded);
      setReady(true);
      if (online) {
        try {
          const boot = await api.bootstrap();
          const ent = await api.entitlement(loaded.deviceId);
          if (!alive) return;
          setState((s) => ({
            ...s,
            overrides: boot.overrides || {},
            paywall: boot.paywall || s.paywall,
            subscriber: !!ent.active,
          }));
        } catch {}
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const patch = useCallback((p: Partial<Persisted>) => setState((s) => ({ ...s, ...p })), []);

  const items = useMemo(() => applyOverrides(katha, state.overrides), [state.overrides]);
  const editor = !!state.editorKey;

  const feed = useMemo<(FeedItem | PaywallItem)[]>(() => {
    const p = state.paywall;
    const locked = p.enabled && !state.subscriber && !editor;
    if (!locked || items.length <= p.freeCards) return items;
    return [...items.slice(0, Math.max(1, p.freeCards)), { id: 'paywall', type: 'paywall' }];
  }, [items, state.paywall, state.subscriber, editor]);

  const store: Store = {
    ...state,
    ready,
    items,
    feed,
    editor,
    t: (key) => tr(state.lang, key),
    setMode: (mode) => patch(mode === 'switch' ? { mode } : { mode, lang: mode }),
    setLang: (lang) => patch({ lang }),
    toggleSaved: (id) =>
      setState((s) => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] })),
    setNote: (id, text) =>
      setState((s) => {
        const notes = { ...s.notes };
        if (text.trim()) notes[id] = text.trim();
        else delete notes[id];
        return { ...s, notes };
      }),
    unlockEditor: async (key) => {
      const k = key.trim();
      if (!k) return false;
      if (online) {
        try {
          const r = await api.verifyAdmin(k);
          if (!r.ok) return false;
        } catch {
          return false;
        }
      } else if (k !== config.localEditorPin) {
        return false;
      }
      patch({ editorKey: k });
      return true;
    },
    lockEditor: () => patch({ editorKey: null }),
    saveEdit: async (id, fields) => {
      if (online && state.editorKey) {
        try {
          await api.saveItem(state.editorKey, id, fields);
        } catch {
          return false;
        }
      }
      setState((s) => ({ ...s, overrides: { ...s.overrides, [id]: { ...s.overrides[id], ...fields } } }));
      return true;
    },
    addFlag: (itemId, ref, reason, note) => {
      const flag: Flag = { id: newId(), itemId, ref, reason, note: note.trim(), at: Date.now() };
      setState((s) => ({ ...s, flags: [flag, ...s.flags].slice(0, 200) }));
      if (online) api.sendFlag(flag, state.deviceId).catch(() => {});
    },
    loadFlags: async () => {
      if (online && state.editorKey) {
        try {
          return (await api.listFlags(state.editorKey)).flags;
        } catch {}
      }
      return state.flags;
    },
    resolveFlag: async (id) => {
      if (online && state.editorKey) {
        try {
          await api.resolveFlag(state.editorKey, id);
        } catch {}
      }
      setState((s) => ({ ...s, flags: s.flags.map((x) => (x.id === id ? { ...x, resolved: true } : x)) }));
    },
    setPaywall: async (paywall) => {
      if (online && state.editorKey) {
        try {
          await api.savePaywall(state.editorKey, paywall);
        } catch {}
      }
      patch({ paywall });
    },
    startSubscription: async () => {
      if (!online) return null;
      const r = await api.createSubscription(state.deviceId);
      return r.url;
    },
    refreshEntitlement: async () => {
      if (!online) return false;
      const r = await api.entitlement(state.deviceId);
      patch({ subscriber: !!r.active });
      return !!r.active;
    },
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
