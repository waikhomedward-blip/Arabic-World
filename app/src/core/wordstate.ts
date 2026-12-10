// Word states (issue #10): new / shaky / established, derived from the ladder state. Pure, no XP, no streaks.
import { Rung, type WordState } from './ladder';

export type WordStatus = 'new' | 'shaky' | 'established';

export const STATUS = {
  establishedStability: 7,   // days of memory stability needed to count as established
  shakyStability: 2,         // below this a word is shaky even at its target rung
};

/** new: no successful answer yet. established: target rung reached, stable, never recently missed. Otherwise shaky. */
export function wordStatus(w: WordState): WordStatus {
  if (w.totalSuccesses === 0 && w.misses === 0) return 'new';
  const atTarget = w.rung >= w.targetRung && w.rung > Rung.Heard;
  if (atTarget && w.stability >= STATUS.establishedStability) return 'established';
  return 'shaky';
}

/** Counts for the quiet morning recap (a plain summary, never a score). */
export function statusCounts(words: WordState[]): Record<WordStatus, number> {
  const c: Record<WordStatus, number> = { new: 0, shaky: 0, established: 0 };
  for (const w of words) c[wordStatus(w)]++;
  return c;
}
