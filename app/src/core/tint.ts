// Tinted new words (issue #10): which words of a line get a gentle highlight. Pure; no XP, no streaks, no score.
import type { WordState } from './ladder';
import { wordStatus } from './wordstate';

export type Tint = 'new' | 'shaky' | 'none';

/** Tint for one lemma: a word never met counts as new; established words are left plain. */
export function tintFor(lemma: string, words: WordState[]): Tint {
  const w = words.find(x => x.lemma === lemma);
  if (!w) return 'new';
  const s = wordStatus(w);
  return s === 'established' ? 'none' : s;
}

/** Tints for the lemmas of a line, in order (a repeated lemma keeps the same tint). */
export function tintLine(lemmas: string[], words: WordState[]): { lemma: string; tint: Tint }[] {
  return lemmas.map(lemma => ({ lemma, tint: tintFor(lemma, words) }));
}

/** At most `max` new words are tinted in one line so the page stays calm; extra new words stay plain. */
export function tintLineCapped(lemmas: string[], words: WordState[], max = 2): { lemma: string; tint: Tint }[] {
  let n = 0;
  return tintLine(lemmas, words).map(t => {
    if (t.tint !== 'new') return t;
    return ++n <= max ? t : { ...t, tint: 'none' as Tint };
  });
}
