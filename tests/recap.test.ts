import { describe, it, expect } from 'vitest';
import { morningRecap } from '../app/src/core/recap';
import { newWord, Rung } from '../app/src/core/ladder';

describe('morning recap', () => {
  const fresh = newWord('maa', Rung.Heard, 0);
  const shaky = (l: string, due: number) => ({ ...newWord(l, Rung.Heard, 0), totalSuccesses: 1, misses: 1, due });
  const solid = { ...newWord('bab', Rung.Heard, 0), rung: Rung.Heard + 1 as Rung, targetRung: Rung.Heard + 1 as Rung, totalSuccesses: 4, stability: 9 };
  it('counts states and lists only due shaky words', () => {
    const r = morningRecap([fresh, shaky('khubz', 5), shaky('shay', 99), solid], 10);
    expect(r.counts).toEqual({ new: 1, shaky: 2, established: 1 });
    expect(r.lookAgain).toEqual(['khubz']);
    expect(r.newToday).toEqual(['maa']);
    expect(r.empty).toBe(false);
  });
  it('caps the lists and never shows a score', () => {
    const many = ['a', 'b', 'c', 'd'].map(l => shaky(l, 0));
    const r = morningRecap(many, 10, 2);
    expect(r.lookAgain).toEqual(['a', 'b']);
    expect(Object.keys(r).sort()).toEqual(['counts', 'empty', 'lookAgain', 'newToday']);
  });
  it('is empty for no words', () => {
    expect(morningRecap([], 0).empty).toBe(true);
  });
});
