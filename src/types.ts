export type Lang = 'hi' | 'en';
export type LangMode = 'hi' | 'en' | 'switch';

export type Verse = {
  id: string;
  type: 'verse';
  ref: string; // "1.3.3" = adhyaya.valli.verse
  index: number; // position among all 119 verses
  speaker: 'yama' | 'nachiketa';
  sloka: string[]; // one entry per line
  hi: string;
  en: string;
};
export type Question = { id: string; type: 'question'; after: string; hi: string; en: string };
export type Practice = { id: string; type: 'practice'; seconds: number; hi: string; en: string };
export type FeedItem = Verse | Question | Practice;
export type PaywallItem = { id: 'paywall'; type: 'paywall' };

export type Override = { sloka?: string; hi?: string; en?: string };
export type Overrides = Record<string, Override>;

export type FlagReason = 'sloka' | 'hi' | 'en' | 'other';
export type Flag = { id: string; itemId: string; ref: string; reason: FlagReason; note: string; at: number; resolved?: boolean };

export type PaywallConfig = { enabled: boolean; freeCards: number; priceLabel: string };
