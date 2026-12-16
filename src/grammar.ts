import { Lang } from './types';

// Turns a short grammar code into words a reader can follow.
//   n1s  = noun, 1st case, singular     (n noun, a describing word, p pronoun, pt participle)
//   v-pres-3s = verb, present, he/she/it, singular
//   ind  = a word that never changes form;  abs = a "having done" form
const kind = {
  n: { hi: 'संज्ञा', en: 'noun' },
  a: { hi: 'विशेषण', en: 'describing word' },
  p: { hi: 'सर्वनाम', en: 'pronoun' },
  pt: { hi: 'कृदंत (क्रिया से बना विशेषण)', en: 'participle (a describing word made from a verb)' },
} as const;
const caseName: Record<string, { hi: string; en: string }> = {
  '1': { hi: 'प्रथमा: करने वाला', en: '1st case: the doer' },
  '2': { hi: 'द्वितीया: जिस पर क्रिया हो', en: '2nd case: the object' },
  '3': { hi: 'तृतीया: से, द्वारा', en: '3rd case: by, with' },
  '4': { hi: 'चतुर्थी: को, के लिए', en: '4th case: to, for' },
  '5': { hi: 'पंचमी: से (अलग)', en: '5th case: from' },
  '6': { hi: 'षष्ठी: का, की, के', en: '6th case: of' },
  '7': { hi: 'सप्तमी: में, पर', en: '7th case: in, on' },
  '8': { hi: 'संबोधन: पुकार', en: 'calling someone' },
};
const numberName: Record<string, { hi: string; en: string }> = {
  s: { hi: 'एकवचन', en: 'singular' },
  d: { hi: 'द्विवचन (दो)', en: 'dual (two)' },
  p: { hi: 'बहुवचन', en: 'plural' },
};
const tense: Record<string, { hi: string; en: string }> = {
  pres: { hi: 'वर्तमान', en: 'present' },
  past: { hi: 'भूतकाल', en: 'past' },
  fut: { hi: 'भविष्य', en: 'future' },
  imp: { hi: 'आज्ञा', en: 'command' },
  opt: { hi: 'इच्छा या संभावना', en: 'wish or possibility' },
};
const person: Record<string, { hi: string; en: string }> = {
  '1': { hi: 'मैं / हम', en: 'I / we' },
  '2': { hi: 'तुम / आप', en: 'you' },
  '3': { hi: 'वह / वे', en: 'he, she, it / they' },
};

export function grammar(lang: Lang, code: string): string {
  if (code === 'ind') return lang === 'hi' ? 'अव्यय: रूप कभी नहीं बदलता' : 'never changes form';
  if (code === 'abs') return lang === 'hi' ? '"करके" वाला रूप' : 'a "having done" form';
  const v = /^v-(\w+)-([123])([sdp])$/.exec(code);
  if (v && tense[v[1]]) {
    const head = lang === 'hi' ? 'क्रिया' : 'verb';
    return [head, tense[v[1]][lang], person[v[2]][lang], numberName[v[3]][lang]].join(' · ');
  }
  const n = /^(pt|n|a|p)([1-8])([sdp])$/.exec(code);
  if (n) return [kind[n[1] as keyof typeof kind][lang], caseName[n[2]][lang], numberName[n[3]][lang]].join(' · ');
  return code; // an unknown code is shown as typed, so nothing is hidden
}
