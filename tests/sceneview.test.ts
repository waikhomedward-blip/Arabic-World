import { describe, it, expect } from 'vitest';
import { sceneLemmas, scenePreview } from '../app/src/core/sceneview';
import { newWord, Rung } from '../app/src/core/ladder';
import type { Scene } from '../app/src/core/content';

const scene = {
  id: 's', day: 1, place: 'home', tags: [], kind: 'story', title: { ar: '', en: '' }, cast: [], clock: '08:30',
  steps: [
    { type: 'line', speaker: 'a', ar: '', en: '', lemmas: ['maa', 'bab'], register: 'fusha' },
    { type: 'prompt', id: 'p', speaker: 'a', ask: { en: '', lemmas: ['khubz'] }, options: [{ ar: '', en: '', lemmas: ['maa', 'bayt'], correct: true }],
      accepted: [], tiles: [], recast: { ar: '', en: '' }, lemmas: ['bab'] },
  ],
} as unknown as Scene;

describe('sceneview', () => {
  it('lists lemmas once, in order of first use', () => {
    expect(sceneLemmas(scene)).toEqual(['maa', 'bab', 'khubz', 'bayt']);
  });
  it('previews new/shaky words only, leaves established out, and caps', () => {
    const solid = { ...newWord('bab', Rung.Heard, 0), rung: (Rung.Heard + 1) as Rung, targetRung: (Rung.Heard + 1) as Rung, totalSuccesses: 4, stability: 9 };
    const p = scenePreview(scene, [solid]);
    expect(p.map(x => x.lemma)).toEqual(['maa', 'khubz', 'bayt']);
    expect(scenePreview(scene, [solid], 2)).toHaveLength(2);
  });
});
