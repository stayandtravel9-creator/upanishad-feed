import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from './config';
import { api, online } from './api';
import { bookOf, books } from './data/books';
import { Bi, BookId, FeedItem, Flag, FlagReason, GateConfig, GateItem, Lang, LangMode, MedConfig, MedPlan, Override, Overrides, PaywallConfig, PaywallItem, SettingKey, WelcomeConfig } from './types';
import { defaultGate, defaultMeditation, defaultOpening } from './data/meditation';
import { defaultWelcome } from './data/welcome';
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
  opened: boolean; // has answered (or passed) the opening question
  opening: Bi;
  meditation: MedConfig;
  gate: GateConfig;
  plan: MedPlan | null;
  sittings: number; // completed sittings, ever
  translit: boolean | null; // English-letter line under the verse; null = follow the language
  book: BookId; // the text being read
  scenes: boolean; // story scenes under the verses
  sound: boolean; // background drone
  welcome: WelcomeConfig; // the first-time questions
  intent: string | null; // the answer the reader chose there
};

const KEY = 'upanishad.state.v1';
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

const initial: Persisted = {
  mode: 'switch',
  lang: 'en',
  saved: [],
  notes: {},
  overrides: {},
  flags: [],
  paywall: config.paywall,
  subscriber: false,
  editorKey: null,
  deviceId: '',
  opened: false,
  opening: defaultOpening,
  meditation: defaultMeditation,
  gate: defaultGate,
  plan: null,
  sittings: 0,
  translit: null,
  book: 'katha',
  scenes: true,
  sound: true,
  welcome: defaultWelcome,
  intent: null,
};

type Store = Persisted & {
  ready: boolean;
  t: (key: StringKey) => string;
  items: FeedItem[]; // every card of the text being read, with edits applied
  allItems: FeedItem[]; // the same for every text (Saved uses this)
  setBook: (b: BookId) => void;
  setScenes: (on: boolean) => void;
  setSound: (on: boolean) => void;
  completeWelcome: (intent: string | null, book: BookId) => void;
  askAgain: () => void;
  feed: (FeedItem | PaywallItem | GateItem)[]; // what this reader sees
  editor: boolean;
  showTranslit: boolean;
  setTranslit: (on: boolean) => void;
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
  setSetting: <K extends SettingKey>(name: K, value: Persisted[K]) => Promise<void>;
  completeOpening: (answer: string) => void;
  startPlan: (reasonId: string, levelId: string, times: string[]) => void;
  setPlanTimes: (times: string[]) => void;
  clearPlan: () => void;
  recordSitting: () => void;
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
    if (next.type === 'verse' && typeof o.translit === 'string' && o.translit.trim()) {
      next.translit = o.translit.split('\n').map((l) => l.trim()).filter(Boolean);
    }
    if (next.type === 'verse' && typeof o.words === 'string' && o.words) {
      try {
        const layer = JSON.parse(o.words);
        if (layer && Array.isArray(layer.words)) next.words = layer;
      } catch {}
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
      if (!books.some((b) => b.id === loaded.book)) loaded.book = 'katha';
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
            paywall: boot.settings?.paywall || s.paywall,
            meditation: boot.settings?.meditation || s.meditation,
            gate: boot.settings?.gate || s.gate,
            opening: boot.settings?.opening || s.opening,
            welcome: boot.settings?.welcome || s.welcome,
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

  const items = useMemo(() => applyOverrides(bookOf(state.book).items, state.overrides), [state.book, state.overrides]);
  const allItems = useMemo(() => applyOverrides(books.flatMap((b) => b.items), state.overrides), [state.overrides]);
  const editor = !!state.editorKey;

  // What the reader sees: first the practice gate (verses open as you sit),
  // then the paywall. Editor mode always sees everything.
  const feed = useMemo<(FeedItem | PaywallItem | GateItem)[]>(() => {
    if (editor) return items;
    let list: (FeedItem | PaywallItem | GateItem)[] = items;
    const g = state.gate;
    const open = Math.max(1, g.initialCards + state.sittings * g.cardsPerSitting);
    if (g.enabled && open < items.length) list = [...items.slice(0, open), { id: 'gate', type: 'gate' }];
    const p = state.paywall;
    const free = Math.max(1, p.freeCards);
    if (p.enabled && !state.subscriber && free < list.length) list = [...items.slice(0, free), { id: 'paywall', type: 'paywall' }];
    return list;
  }, [items, state.paywall, state.gate, state.sittings, state.subscriber, editor]);

  const store: Store = {
    ...state,
    ready,
    items,
    allItems,
    feed,
    setBook: (book) => patch({ book }),
    setScenes: (scenes) => patch({ scenes }),
    setSound: (sound) => patch({ sound }),
    completeWelcome: (intent, book) => patch({ opened: true, intent, book }),
    askAgain: () => patch({ opened: false }),
    editor,
    t: (key) => tr(state.lang, key),
    showTranslit: state.translit === null ? state.lang === 'en' : state.translit,
    setTranslit: (on) => patch({ translit: on }),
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
    setPaywall: async (paywall) => store.setSetting('paywall', paywall),
    setSetting: async (name, value) => {
      if (online && state.editorKey) {
        try {
          await api.saveSetting(state.editorKey, name, value);
        } catch {}
      }
      patch({ [name]: value } as Partial<Persisted>);
    },
    completeOpening: (answer) =>
      setState((s) => ({ ...s, opened: true, notes: answer.trim() ? { ...s.notes, opening: answer.trim() } : s.notes })),
    startPlan: (reasonId, levelId, times) => patch({ plan: { reasonId, levelId, times, startedAt: Date.now(), sessions: [] } }),
    setPlanTimes: (times) => setState((s) => (s.plan ? { ...s, plan: { ...s.plan, times } } : s)),
    clearPlan: () => patch({ plan: null }),
    recordSitting: () =>
      setState((s) => ({
        ...s,
        sittings: s.sittings + 1,
        plan: s.plan ? { ...s.plan, sessions: [...s.plan.sessions, Date.now()] } : s.plan,
      })),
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
