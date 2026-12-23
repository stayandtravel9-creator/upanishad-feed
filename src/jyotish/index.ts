import { Bi, Lang } from '../types';
import { Chart, Graha, GRAHAS, runningDasha } from './astro';
import { groups, Rule, rules, Topic, When } from './rules';

// Names, and the matching of rules to a chart. See rules.ts for the library itself.

export type RuleEdit = { says?: Bi; do?: Bi; avoid?: Bi; reviewed?: boolean; hidden?: boolean };
export type JyotishConfig = {
  enabled: boolean; // shown to readers (the editor always sees it)
  paid: boolean; // readings need a subscription; the chart itself stays free
  edits: Record<string, RuleEdit>; // the editor's corrections and review marks, by rule id
  chat: boolean; // "Ask a question": a timed chat about the chart
  packs: Pack[]; // what a chat session costs; the editor sets minutes and price
};
// A chat session the reader can buy: so many minutes for so many rupees.
export type Pack = { id: string; minutes: number; price: number; hi: string; en: string; on: boolean };
export const defaultPacks: Pack[] = [
  { id: 'half', minutes: 30, price: 199, hi: 'आधा घंटा', en: 'Half an hour', on: true },
  { id: 'hour', minutes: 60, price: 349, hi: 'एक घंटा', en: 'One hour', on: true },
];
export const defaultJyotish: JyotishConfig = { enabled: false, paid: true, edits: {}, chat: true, packs: defaultPacks };
// Settings saved by an older version have no packs: fill the gaps.
export const fillJyotish = (j: Partial<JyotishConfig> | undefined): JyotishConfig => ({ ...defaultJyotish, ...(j || {}) });

export const SIGNS: Bi[] = [
  { hi: 'मेष', en: 'Aries' }, { hi: 'वृषभ', en: 'Taurus' }, { hi: 'मिथुन', en: 'Gemini' }, { hi: 'कर्क', en: 'Cancer' },
  { hi: 'सिंह', en: 'Leo' }, { hi: 'कन्या', en: 'Virgo' }, { hi: 'तुला', en: 'Libra' }, { hi: 'वृश्चिक', en: 'Scorpio' },
  { hi: 'धनु', en: 'Sagittarius' }, { hi: 'मकर', en: 'Capricorn' }, { hi: 'कुंभ', en: 'Aquarius' }, { hi: 'मीन', en: 'Pisces' },
];
export const GRAHA_NAME: Record<Graha, Bi> = {
  sun: { hi: 'सूर्य', en: 'Sun' }, moon: { hi: 'चंद्र', en: 'Moon' }, mars: { hi: 'मंगल', en: 'Mars' }, mercury: { hi: 'बुध', en: 'Mercury' },
  jupiter: { hi: 'गुरु', en: 'Jupiter' }, venus: { hi: 'शुक्र', en: 'Venus' }, saturn: { hi: 'शनि', en: 'Saturn' }, rahu: { hi: 'राहु', en: 'Rahu' }, ketu: { hi: 'केतु', en: 'Ketu' },
};
const N = (hi: string, en: string): Bi => ({ hi, en });
export const NAKSHATRAS: Bi[] = [
  N('अश्विनी', 'Ashwini'), N('भरणी', 'Bharani'), N('कृत्तिका', 'Krittika'), N('रोहिणी', 'Rohini'), N('मृगशिरा', 'Mrigashira'), N('आर्द्रा', 'Ardra'),
  N('पुनर्वसु', 'Punarvasu'), N('पुष्य', 'Pushya'), N('आश्लेषा', 'Ashlesha'), N('मघा', 'Magha'), N('पूर्वाफाल्गुनी', 'Purva Phalguni'), N('उत्तराफाल्गुनी', 'Uttara Phalguni'),
  N('हस्त', 'Hasta'), N('चित्रा', 'Chitra'), N('स्वाति', 'Swati'), N('विशाखा', 'Vishakha'), N('अनुराधा', 'Anuradha'), N('ज्येष्ठा', 'Jyeshtha'),
  N('मूल', 'Mula'), N('पूर्वाषाढ़ा', 'Purva Ashadha'), N('उत्तराषाढ़ा', 'Uttara Ashadha'), N('श्रवण', 'Shravana'), N('धनिष्ठा', 'Dhanishtha'), N('शतभिषा', 'Shatabhisha'),
  N('पूर्वाभाद्रपद', 'Purva Bhadrapada'), N('उत्तराभाद्रपद', 'Uttara Bhadrapada'), N('रेवती', 'Revati'),
];
const ORD_EN = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const ORD_HI = ['प्रथम', 'द्वितीय', 'तृतीय', 'चतुर्थ', 'पंचम', 'षष्ठ', 'सप्तम', 'अष्टम', 'नवम', 'दशम', 'एकादश', 'द्वादश'];
export const houseName = (lang: Lang, h: number) => (lang === 'hi' ? `${ORD_HI[h - 1]} भाव` : `${ORD_EN[h - 1]} house`);

// A rule with the editor's corrections applied.
export function withEdit(rule: Rule, edits: Record<string, RuleEdit>): Rule & { reviewed: boolean; hidden: boolean } {
  const e = edits[rule.id] || {};
  return { ...rule, says: e.says || rule.says, do: e.do || rule.do, avoid: e.avoid || rule.avoid, reviewed: !!e.reviewed, hidden: !!e.hidden };
}

function matches(w: When, chart: Chart, now: number): boolean {
  if (w.kind === 'lordIn') return chart.placements[chart.houseLords[w.lordOf - 1]].house === w.house;
  if (w.kind === 'grahaIn') return chart.placements[w.graha].house === w.house;
  return runningDasha(chart, now)?.maha.lord === w.graha;
}

// The fact in this person's chart that brings a rule up, in words.
export function factOf(w: When, chart: Chart, lang: Lang): string {
  if (w.kind === 'lordIn') {
    const lord = chart.houseLords[w.lordOf - 1];
    const sign = SIGNS[chart.placements[lord].sign][lang];
    return lang === 'hi'
      ? `तुम्हारे ${houseName('hi', w.lordOf)} का स्वामी ${GRAHA_NAME[lord].hi} है, जो ${houseName('hi', w.house)} में (${sign}) बैठा है।`
      : `The lord of your ${houseName('en', w.lordOf)} is ${GRAHA_NAME[lord].en}, which sits in the ${houseName('en', w.house)} (${sign}).`;
  }
  if (w.kind === 'grahaIn') {
    const sign = SIGNS[chart.placements[w.graha].sign][lang];
    return lang === 'hi' ? `${GRAHA_NAME[w.graha].hi} तुम्हारे ${houseName('hi', w.house)} में (${sign}) है।` : `${GRAHA_NAME[w.graha].en} is in your ${houseName('en', w.house)} (${sign}).`;
  }
  return lang === 'hi' ? `अभी तुम्हारी ${GRAHA_NAME[w.graha].hi} की महादशा चल रही है।` : `You are now in the mahadasha of ${GRAHA_NAME[w.graha].en}.`;
}

// The readings for one topic, in the order of the groups, with hidden rules left out.
export function readingsFor(chart: Chart, topic: Topic, edits: Record<string, RuleEdit>, now: number) {
  return groups
    .filter((g) => g.topic === topic)
    .map((group) => ({ group, rules: rules.filter((r) => r.group === group.id && matches(r.when, chart, now)).map((r) => withEdit(r, edits)).filter((r) => !r.hidden) }))
    .filter((x) => x.rules.length > 0);
}

export { GRAHAS, groups, rules };
export type { Rule, Topic };
