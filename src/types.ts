export type Lang = 'hi' | 'en';
export type LangMode = 'hi' | 'en' | 'switch';

export type BookId = 'katha' | 'gita';
export type Speaker = 'yama' | 'nachiketa' | 'narrator' | 'dhritarashtra' | 'sanjaya' | 'duryodhana' | 'arjuna' | 'krishna';

export type Verse = {
  id: string;
  type: 'verse';
  book: BookId;
  ref: string; // "1.3.3" = adhyaya.valli.verse (Katha), "2.47" = chapter.verse (Gita)
  index: number; // position among all the verses of the book
  speaker: Speaker;
  scene?: string; // the story scene drawn under this verse, when the book has scenes
  sloka: string[]; // one entry per line
  translit: string[]; // the same lines in plain English letters
  hi: string;
  en: string;
  words?: WordLayer; // word-by-word layer, when this verse has one
};

// One separated word: s = Sanskrit, g = grammar code (see grammar.ts).
export type Word = { s: string; hi: string; en: string; g: string };
// anvaya = the verse rearranged into plain sentence order.
export type WordLayer = { words: Word[]; anvaya: string; note: { hi: string; en: string } };

export type Question = { id: string; type: 'question'; after: string; hi: string; en: string };
export type Practice = { id: string; type: 'practice'; seconds: number; hi: string; en: string };
export type FeedItem = Verse | Question | Practice;
export type PaywallItem = { id: 'paywall'; type: 'paywall' };

export type Override = { sloka?: string; translit?: string; hi?: string; en?: string; words?: string }; // words = a WordLayer as JSON
export type Overrides = Record<string, Override>;

export type FlagReason = 'sloka' | 'hi' | 'en' | 'other';
export type Flag = { id: string; itemId: string; ref: string; reason: FlagReason; note: string; at: number; resolved?: boolean };

export type PaywallConfig = { enabled: boolean; freeCards: number; priceLabel: string };

// ---- Meditation, progress gate and opening question (all editable in Editor) ----
export type Bi = { hi: string; en: string };
export type MedReason = { id: string; hi: string; en: string; days: Bi[] }; // days = instruction for day 1, 2, ... (the last one repeats)
export type MedLevel = { id: string; hi: string; en: string; minutes: number; timesPerDay: number; days: number };
export type MedConfig = { intro: Bi; reasons: MedReason[]; levels: MedLevel[] };
// Read and meditate: a stop to sit comes after every `every` verses; the reader may push it
// one verse later `maxPushes` times in a row.
export type ReadMode = 'read' | 'meditate';
export type StopConfig = { every: number; maxPushes: number };
export type MedPlan = { reasonId: string; levelId: string; times: string[]; startedAt: number; sessions: number[] };
export type StopItem = { id: 'stop'; type: 'stop' };
// First-time questions: each answer suggests a text and one small daily practice.
export type WelcomeOption = { id: string; hi: string; en: string; book: BookId; daily: Bi };
export type WelcomeConfig = { question: Bi; options: WelcomeOption[] };
export type SettingKey = 'paywall' | 'meditation' | 'stops' | 'opening' | 'welcome' | 'jyotish';
