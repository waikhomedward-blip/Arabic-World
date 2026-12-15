// Morning recap (issue #10): a quiet summary of where the words stand at the start of a morning. Pure data;
// no XP, no streaks, no score, no comparison with earlier days. Lateness is never penalised.
import type { WordState } from './ladder';
import { wordStatus, statusCounts, type WordStatus } from './wordstate';
import { dueLemmas } from './notebook';

export interface Recap {
  counts: Record<WordStatus, number>;
  /** Shaky words due for a gentle look now (at most `limit`), by lemma. */
  lookAgain: string[];
  /** Words met for the first time and not yet answered, by lemma. */
  newToday: string[];
  /** True when there is nothing to show (a player who has met no words yet). */
  empty: boolean;
}

export function morningRecap(words: WordState[], now: number, limit = 5): Recap {
  const due = new Set(dueLemmas(words, now));
  const shaky = words.filter(w => wordStatus(w) === 'shaky' && due.has(w.lemma)).map(w => w.lemma).sort();
  const fresh = words.filter(w => wordStatus(w) === 'new').map(w => w.lemma).sort();
  return {
    counts: statusCounts(words),
    lookAgain: shaky.slice(0, Math.max(0, limit)),
    newToday: fresh.slice(0, Math.max(0, limit)),
    empty: words.length === 0,
  };
}
