import { FeedItem, Verse } from '../types';
import { kathaOrder, kathaText, kathaTranslit } from './kathaText';
import { kathaMeanings } from './kathaMeanings';
import { kathaPauses } from './kathaPauses';
import { kathaWords } from './kathaWords';
import { kathaSceneFor } from '../scenes/kathaScenes';

// The feed in reading order: all 119 verses, with pause cards placed between them.
//   Sanskrit            -> kathaText.ts      (generated from the source text)
//   Hindi and English   -> kathaMeanings.ts
//   Word-by-word layer  -> kathaWords.ts     (only some verses have it so far)
//   Pause cards         -> kathaPauses.ts
export const katha: FeedItem[] = kathaOrder.flatMap((ref, i) => {
  const m = kathaMeanings[ref];
  const verse: Verse = {
    id: 'k-' + ref.replace(/\./g, '-'),
    type: 'verse',
    book: 'katha',
    ref,
    index: i + 1,
    speaker: m.speaker,
    scene: kathaSceneFor(ref),
    sloka: kathaText[ref],
    translit: kathaTranslit[ref],
    hi: m.hi,
    en: m.en,
    words: kathaWords[ref],
  };
  const pauses = kathaPauses.filter((p) => p.afterVerse === ref).map((p) => p.card);
  return [verse, ...pauses];
});
