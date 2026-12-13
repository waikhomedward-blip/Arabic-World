// Notebook (issue #10): a quiet list of the words a player has met, grouped by state. Pure; no XP, no streaks, no score.
import type { WordState } from './ladder';
import { wordStatus, type WordStatus } from './wordstate';

export interface NotebookEntry { lemma: string; status: WordStatus; seenSessions: number }

const ORDER: Record<WordStatus, number> = { shaky: 0, new: 1, established: 2 };

/** Entries for the notebook: shaky words first (they need a look), then new, then established; ties by lemma. */
export function notebook(words: WordState[]): NotebookEntry[] {
  return words
    .map(w => ({ lemma: w.lemma, status: wordStatus(w), seenSessions: w.sessionsSeen.length }))
    .sort((a, b) => ORDER[a.status] - ORDER[b.status] || a.lemma.localeCompare(b.lemma));
}

/** Words due for a gentle look at `now` (never penalised when late). */
export function dueLemmas(words: WordState[], now: number): string[] {
  return words.filter(w => w.due <= now).map(w => w.lemma).sort();
}
