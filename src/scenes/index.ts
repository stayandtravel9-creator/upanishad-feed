import { Verse } from '../types';
import { SceneSpec } from './Stage';
import { gitaScenes } from './gitaScenes';
import { kathaScenes } from './kathaScenes';

// Every book's scenes, by book. A verse names its scene; a book without scenes shows the rings.
const all: Record<string, Record<string, SceneSpec>> = { gita: gitaScenes, katha: kathaScenes };
// The picture that stands for a whole text, on its cover and behind the stop card.
const covers: Record<string, string> = { katha: 'gift', gita: 'between' };
export const coverOf = (book: string): SceneSpec | undefined => all[book]?.[covers[book]];
export const sceneOf = (v: Verse): SceneSpec | undefined => (v.scene ? all[v.book]?.[v.scene] : undefined);
