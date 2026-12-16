// Scene preview (issue #10): which words a scene will bring, using tint rules. Pure; no XP, no streaks, no score.
import type { WordState } from './ladder';
import type { Scene } from './content';
import { tintFor, type Tint } from './tint';

/** Every lemma used in a scene, in order of first use (lines, prompts, asks, options). */
export function sceneLemmas(scene: Scene): string[] {
  const seen: string[] = [];
  const add = (xs?: string[]) => { for (const l of xs ?? []) if (!seen.includes(l)) seen.push(l); };
  for (const s of scene.steps) {
    if (s.type === 'line') add(s.lemmas);
    else { add(s.ask.lemmas); add(s.lemmas); for (const o of s.options) add(o.lemmas); }
  }
  return seen;
}

/** Lemmas of a scene with their tint; established words are left out. Capped so the preview stays calm. */
export function scenePreview(scene: Scene, words: WordState[], max = 6): { lemma: string; tint: Tint }[] {
  return sceneLemmas(scene)
    .map(lemma => ({ lemma, tint: tintFor(lemma, words) }))
    .filter(t => t.tint !== 'none')
    .slice(0, Math.max(0, max));
}
