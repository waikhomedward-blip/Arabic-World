// Hint ladder (issue #10): a gentle sequence of help for a typed answer. Pure, no score, no XP, no streaks.
// Every step keeps the answer learnable: first the meaning, then the first letter, then the word with some letters hidden, then the word itself.
import { HARAKAT_RE } from './arabic';

export type HintLevel = 0 | 1 | 2 | 3 | 4;   // 0 = none, 4 = the full answer
export const MAX_HINT: HintLevel = 4;

/** Next hint level after the player asks for help (never above the answer). */
export function nextHint(level: HintLevel): HintLevel {
  return (level >= MAX_HINT ? MAX_HINT : level + 1) as HintLevel;
}

/** Text shown at a level. 1 = English gloss, 2 = first letter, 3 = half the letters, 4 = the whole word. */
export function hintText(answer: string, gloss: string, level: HintLevel): string {
  if (level === 0) return '';
  if (level === 1) return gloss;
  const letters = [...answer.replace(HARAKAT_RE, '')];
  if (level >= 4) return answer;
  const shown = level === 2 ? 1 : Math.ceil(letters.length / 2);
  return letters.map((c, i) => (c === ' ' || i < shown ? c : '·')).join('');
}

/** A hinted success counts as hinted for the ladder (weaker success) from level 2 up; a gloss alone is not a spelling hint. */
export function isHinted(level: HintLevel): boolean {
  return level >= 2;
}
