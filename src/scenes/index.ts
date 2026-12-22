import { Verse } from '../types';
import { SceneSpec } from './Stage';
import { gitaScenes } from './gitaScenes';
import { kathaScenes } from './kathaScenes';

// Every book's scenes, by book. A verse names its scene; a book without scenes shows the rings.
const all: Record<string, Record<string, SceneSpec>> = { gita: gitaScenes, katha: kathaScenes };
export const sceneOf = (v: Verse): SceneSpec | undefined => (v.scene ? all[v.book]?.[v.scene] : undefined);
