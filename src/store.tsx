import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from './config';
import { api, online } from './api';
import { bookOf, books } from './data/books';
import { Bi, BookId, FeedItem, Flag, FlagReason, Lang, LangMode, MedConfig, MedPlan, Override, Overrides, PaywallConfig, PaywallItem, ReadMode, SettingKey, StopConfig, StopItem, WelcomeConfig } from './types';
import { defaultMeditation, defaultOpening, defaultStops } from './data/meditation';
import { defaultWelcome } from './data/welcome';
import { defaultJyotish, fillJyotish, JyotishConfig } from './jyotish';
import { Birth } from './jyotish/astro';
import { StringKey, tr } from './strings';
import { applyTheme, DEFAULT_THEME, palettes, ThemeName } from './theme';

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
  stops: StopConfig;
  plan: MedPlan | null;
  sittings: number; // completed sittings, ever
  translit: boolean | null; // English-letter line under the verse; null = follow the language
  book: BookId; // the text being read
  scenes: boolean; // story scenes under the verses
  sound: boolean; // background drone
  welcome: WelcomeConfig; // the first-time questions
  intent: string | null; // the answer the reader chose there
  defaultMode: ReadMode; // just read, or read and meditate
  modes: Partial<Record<BookId, ReadMode>>; // the same choice, per text
  stopAt: Partial<Record<BookId, number>>; // the next stop comes after this many verses
  pushes: Partial<Record<BookId, number>>; // times in a row the stop was pushed back
  place: Partial<Record<BookId, string>>; // the card the reader was last on
  medSeconds: number; // all the time sat, ever
  jyotish: JyotishConfig; // the Jyotish section: on or off, paid or free, and the editor's corrections
  birth: Birth | null; // the reader's birth details; they stay on this phone
  theme: ThemeName; // the colour theme the reader chose
  chatUntil: number; // when the running Jyotish chat session ends (ms), 0 when none
  chatReady: { id: string; minutes: number }[]; // paid sessions not started yet
  chatLog: ChatLine[]; // the conversation, kept on this phone only
};
export type ChatLine = { role: 'user' | 'assistant'; text: string; at: number; local?: boolean };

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
  stops: defaultStops,
  plan: null,
  sittings: 0,
  translit: null,
  book: 'katha',
  scenes: true,
  sound: true,
  welcome: defaultWelcome,
  intent: null,
  defaultMode: 'read',
  modes: {},
  stopAt: {},
  pushes: {},
  place: {},
  medSeconds: 0,
  jyotish: defaultJyotish,
  birth: null,
  theme: DEFAULT_THEME,
  chatUntil: 0,
  chatReady: [],
  chatLog: [],
};

type Store = Persisted & {
  ready: boolean;
  t: (key: StringKey) => string;
  items: FeedItem[]; // every card of the text being read, with edits applied
  allItems: FeedItem[]; // the same for every text (Saved uses this)
  setBook: (b: BookId) => void;
  setScenes: (on: boolean) => void;
  setSound: (on: boolean) => void;
  setBirth: (b: Birth | null) => void;
  setTheme: (name: ThemeName) => void;
  setChat: (p: Partial<Pick<Persisted, 'chatUntil' | 'chatReady'>>) => void;
  addChatLine: (line: ChatLine) => void;
  clearChat: () => void;
  progressOf: (b: BookId) => number; // 0..1, how far the reader is in a text
  completeWelcome: (intent: string | null, book: BookId, mode: ReadMode) => void;
  askAgain: () => void;
  feed: (FeedItem | PaywallItem | StopItem)[]; // what this reader sees
  readMode: ReadMode; // for the text being read
  modeOf: (b: BookId) => ReadMode;
  setReadMode: (b: BookId, m: ReadMode) => void;
  setPlace: (itemId: string) => void;
  pushStop: () => void;
  skipStop: () => void;
  canPush: boolean;
  versesRead: number; // how far the reader is in this text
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
  recordSitting: (seconds: number) => void;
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
      if (!palettes[loaded.theme]) loaded.theme = DEFAULT_THEME;
      loaded.jyotish = fillJyotish(loaded.jyotish);
      applyTheme(loaded.theme);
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
            stops: boot.settings?.stops || s.stops,
            opening: boot.settings?.opening || s.opening,
            welcome: boot.settings?.welcome || s.welcome,
            jyotish: boot.settings?.jyotish ? fillJyotish(boot.settings.jyotish) : s.jyotish,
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

  // Where the reader is, counted in verses (question cards belong to the verse before them).
  const ordinals = useMemo(() => {
    const map: Record<string, number> = {};
    let n = 0;
    for (const it of items) {
      if (it.type === 'verse') n += 1;
      map[it.id] = n;
    }
    return map;
  }, [items]);
  const readMode: ReadMode = state.modes[state.book] || state.defaultMode;
  const versesRead = ordinals[state.place[state.book] || ''] || 0;
  const every = Math.max(1, state.stops.every);
  const stopAt = state.stopAt[state.book] ?? every;
  const pushed = state.pushes[state.book] || 0;

  // What the reader sees. The short practice cards are gone: in "read and meditate" a stop
  // to sit comes after every few verses instead. Then the paywall. Editor mode sees everything.
  const feed = useMemo<(FeedItem | PaywallItem | StopItem)[]>(() => {
    if (editor) return items;
    const cards = items.filter((i) => i.type !== 'practice');
    let list: (FeedItem | PaywallItem | StopItem)[] = cards;
    if (readMode === 'meditate') {
      const cut = cards.findIndex((i) => ordinals[i.id] > stopAt);
      const upto = cut === -1 ? cards : cards.slice(0, cut);
      if (upto.some((i) => i.type === 'verse')) list = [...upto, { id: 'stop', type: 'stop' }];
    }
    const p = state.paywall;
    const free = Math.max(1, p.freeCards);
    if (p.enabled && !state.subscriber && free < list.length) list = [...cards.slice(0, free), { id: 'paywall', type: 'paywall' }];
    return list;
  }, [items, ordinals, readMode, stopAt, state.paywall, state.subscriber, editor]);

  const store: Store = {
    ...state,
    ready,
    items,
    allItems,
    feed,
    setBook: (book) => patch({ book }),
    setScenes: (scenes) => patch({ scenes }),
    readMode,
    versesRead,
    canPush: pushed < Math.max(0, state.stops.maxPushes),
    modeOf: (b) => state.modes[b] || state.defaultMode,
    // Turning "read and meditate" on puts the first stop a few verses ahead of where the reader is.
    setReadMode: (b, m) =>
      setState((s) => {
        const at = b === s.book ? versesRead : 0;
        return { ...s, modes: { ...s.modes, [b]: m }, stopAt: { ...s.stopAt, [b]: at + every }, pushes: { ...s.pushes, [b]: 0 } };
      }),
    setPlace: (itemId) => setState((s) => (s.place[s.book] === itemId ? s : { ...s, place: { ...s.place, [s.book]: itemId } })),
    // "One more verse": this stop, and so every stop after it, moves one verse later.
    pushStop: () => setState((s) => ({ ...s, stopAt: { ...s.stopAt, [s.book]: stopAt + 1 }, pushes: { ...s.pushes, [s.book]: pushed + 1 } })),
    // "Not today": read on; the next stop comes after the usual number of verses.
    skipStop: () => setState((s) => ({ ...s, stopAt: { ...s.stopAt, [s.book]: stopAt + every }, pushes: { ...s.pushes, [s.book]: 0 } })),
    setSound: (sound) => patch({ sound }),
    setBirth: (birth) => patch({ birth }),
    setChat: (p) => patch(p),
    addChatLine: (line) => setState((s) => ({ ...s, chatLog: [...s.chatLog, line].slice(-60) })),
    clearChat: () => patch({ chatLog: [] }),
    progressOf: (b) => {
      const bk = bookOf(b);
      let n = 0;
      const id = state.place[b];
      if (!id) return 0;
      for (const it of bk.items) {
        if (it.type === 'verse') n += 1;
        if (it.id === id) return n / bk.total;
      }
      return 0;
    },
    setTheme: (theme) => {
      applyTheme(theme);
      patch({ theme });
    },
    completeWelcome: (intent, book, m) =>
      setState((s) => ({ ...s, opened: true, intent, book, defaultMode: m, modes: { ...s.modes, [book]: m } })),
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
    // Every sitting adds to the total time. A sitting of a minute or more also counts as
    // "sat": the next stop moves a few verses past where the reader is now.
    recordSitting: (seconds) =>
      setState((s) => {
        const sat = Math.max(0, Math.round(seconds));
        if (sat < 60) return { ...s, medSeconds: s.medSeconds + sat };
        return {
          ...s,
          medSeconds: s.medSeconds + sat,
          sittings: s.sittings + 1,
          stopAt: { ...s.stopAt, [s.book]: versesRead + every },
          pushes: { ...s.pushes, [s.book]: 0 },
          plan: s.plan ? { ...s.plan, sessions: [...s.plan.sessions, Date.now()] } : s.plan,
        };
      }),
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
