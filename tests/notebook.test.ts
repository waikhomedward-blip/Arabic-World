import { describe, it, expect } from 'vitest';
import { notebook, dueLemmas } from '../app/src/core/notebook';
import { newWord, Rung } from '../app/src/core/ladder';

describe('notebook', () => {
  const fresh = newWord('maa', Rung.Heard, 0);
  const shaky = { ...newWord('khubz', Rung.Heard, 0), totalSuccesses: 1, misses: 1 };
  const solid = { ...newWord('bab', Rung.Heard, 0), rung: Rung.Heard + 1 as Rung, targetRung: Rung.Heard + 1 as Rung, totalSuccesses: 4, stability: 9 };
  it('lists shaky first, then new, then established', () => {
    expect(notebook([solid, fresh, shaky]).map(e => e.status)).toEqual(['shaky', 'new', 'established']);
  });
  it('sorts ties by lemma and counts sessions', () => {
    const a = { ...newWord('b', Rung.Heard, 0), sessionsSeen: ['s1', 's2'] };
    const r = notebook([a, newWord('a', Rung.Heard, 0)]);
    expect(r.map(e => e.lemma)).toEqual(['a', 'b']);
    expect(r[1].seenSessions).toBe(2);
  });
  it('finds due words', () => {
    expect(dueLemmas([{ ...fresh, due: 5 }, { ...shaky, due: 50 }], 10)).toEqual(['maa']);
  });
});
