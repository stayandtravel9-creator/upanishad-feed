import { Lang } from '../types';
import { Chart, GRAHAS, runningDasha } from './astro';
import { factOf, GRAHA_NAME, houseName, NAKSHATRAS, readingsFor, RuleEdit, SIGNS, Topic } from './index';

// Two things for "Ask a question":
//   contextFor  - the facts of the chart and the rules that apply to it, as plain text. This
//                 is all the AI on the server is allowed to use.
//   localAnswer - an answer built straight from the same rules, with no AI. Used when no
//                 server or AI is connected, so the feature can be tried and tested.

export function contextFor(chart: Chart, edits: Record<string, RuleEdit>, now: number): string {
  const lines: string[] = [];
  const run = runningDasha(chart, now);
  lines.push('CHART');
  lines.push(chart.houseFrom === 'lagna' ? `Lagna: ${SIGNS[chart.lagnaSign].en}` : `Birth time unknown; houses counted from the Moon sign ${SIGNS[chart.moonSign].en}`);
  lines.push(`Moon sign: ${SIGNS[chart.moonSign].en}; nakshatra: ${NAKSHATRAS[chart.nakshatra].en}`);
  if (run) lines.push(`Mahadasha: ${GRAHA_NAME[run.maha.lord].en}; antardasha: ${GRAHA_NAME[run.antar.lord].en}`);
  GRAHAS.forEach((g) => lines.push(`${GRAHA_NAME[g].en}: ${SIGNS[chart.placements[g].sign].en}, ${houseName('en', chart.placements[g].house)}`));
  (['career', 'relationship'] as Topic[]).forEach((topic) => {
    lines.push('', `RULES THAT APPLY: ${topic.toUpperCase()}`);
    readingsFor(chart, topic, edits, now).forEach(({ group, rules }) =>
      rules.forEach((r) => {
        lines.push(`- Fact: ${factOf(r.when, chart, 'en')}`);
        lines.push(`  Tradition (${group.source.en}): ${r.says.en}`);
        lines.push(`  Do: ${r.do.en}  Avoid: ${r.avoid.en}`);
        if (r.verse) lines.push(`  Verse on the same theme: ${r.verse.book === 'gita' ? 'Bhagavad Gita' : 'Katha Upanishad'} ${r.verse.ref}: ${r.verse.why.en}`);
      }),
    );
  });
  return lines.join('\n');
}

const CAREER = /job|career|work|business|office|boss|promotion|salary|profession|नौकरी|काम|करियर|व्यापार|धंधा|पद|तरक्की/i;
const RELATION = /marri|love|wife|husband|partner|relationship|girlfriend|boyfriend|divorce|separat|spouse|शादी|विवाह|प्रेम|प्यार|पति|पत्नी|संबंध|रिश्त|तलाक/i;
const NEEDS_A_PERSON = /health|\bill\b|illness|sick|hospital|recover|medicine|pregnan|disease|cancer|surgery|die|death|suicid|kill|court|legal|lawsuit|loan|debt|invest|बीमार|रोग|अस्पताल|दवा|गर्भ|मृत्यु|मौत|आत्महत्या|मुक़दमा|कोर्ट|क़र्ज़|कर्ज|निवेश/i;

export function localAnswer(question: string, chart: Chart, edits: Record<string, RuleEdit>, now: number, lang: Lang): string {
  if (NEEDS_A_PERSON.test(question)) {
    return lang === 'hi'
      ? 'इस प्रश्न के लिए ऐसे व्यक्ति की ज़रूरत है जो तुम्हारी स्थिति जानता हो: डॉक्टर, वकील, या कोई भरोसेमंद अपना। अगर मन बहुत भारी है, तो अभी किसी अपने से बात करो। यह ऐप इस पर पाठ नहीं देता।'
      : 'This question needs someone who knows your situation: a doctor, a lawyer, or a person you trust. If things feel very heavy, talk to someone close to you now. This app does not give a reading on it.';
  }
  const topics: Topic[] = CAREER.test(question) ? ['career'] : RELATION.test(question) ? ['relationship'] : ['career', 'relationship'];
  const picked = topics.flatMap((tp) => readingsFor(chart, tp, edits, now).flatMap((x) => x.rules).slice(0, topics.length === 1 ? 2 : 1));
  if (picked.length === 0) {
    return lang === 'hi' ? 'इस प्रश्न पर मेरे पास कोई नियम लागू नहीं होता। काम या संबंध के बारे में पूछकर देखो।' : 'No rule I have applies to this question. Try asking about work or relationships.';
  }
  const L = lang === 'hi' ? { says: 'परंपरा', d: 'यह करो', a: 'इससे बचो', v: 'इसी विषय पर' } : { says: 'The tradition', d: 'Do', a: 'Avoid', v: 'On the same theme' };
  return picked
    .map((r) => {
      const verse = r.verse ? `\n${L.v}: ${r.verse.book === 'gita' ? (lang === 'hi' ? 'भगवद्गीता' : 'Bhagavad Gita') : lang === 'hi' ? 'कठ उपनिषद्' : 'Katha Upanishad'} ${r.verse.ref}. ${r.verse.why[lang]}` : '';
      return `${factOf(r.when, chart, lang)}\n\n${L.says}: ${r.says[lang]}\n${L.d}: ${r.do[lang]}\n${L.a}: ${r.avoid[lang]}${verse}`;
    })
    .join('\n\n');
}
