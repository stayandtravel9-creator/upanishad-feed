import { Lang } from './types';
import { num, tr } from './strings';

// "3 h 20 min", "45 min", "0 min".
export function sat(lang: Lang, seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${num(lang, h)} ${tr(lang, 'hoursShort')} ${num(lang, m)} ${tr(lang, 'minShort')}` : `${num(lang, m)} ${tr(lang, 'minShort')}`;
}

// "1 sitting", "14 sittings".
export const sittingsLabel = (lang: Lang, n: number): string => `${num(lang, n)} ${tr(lang, n === 1 ? 'sittingWord' : 'sittingsWord')}`;
