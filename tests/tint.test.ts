import { describe, it, expect } from 'vitest';
import { tintFor, tintLine, tintLineCapped } from '../app/src/core/tint';
import { newWord, Rung } from '../app/src/core/ladder';

describe('tint', () => {
  const shaky = { ...newWord('khubz', Rung.Heard, 0), totalSuccesses: 1, misses: 1 };
  const solid = { ...newWord('bab', Rung.Heard, 0), rung: (Rung.Heard + 1) as Rung, targetRung: (Rung.Heard + 1) as Rung, totalSuccesses: 4, stability: 9 };
  const words = [shaky, solid, newWord('maa', Rung.Heard, 0)];
  it('tints new and shaky, leaves established plain', () => {
    expect(tintFor('maa', words)).toBe('new');
    expect(tintFor('khubz', words)).toBe('shaky');
    expect(tintFor('bab', words)).toBe('none');
  });
  it('treats an unmet lemma as new', () => {
    expect(tintFor('bayt', words)).toBe('new');
  });
  it('keeps order and repeats', () => {
    expect(tintLine(['bab', 'maa', 'maa'], words).map(t => t.tint)).toEqual(['none', 'new', 'new']);
  });
  it('caps new tints per line, never shaky', () => {
    expect(tintLineCapped(['a', 'b', 'c', 'khubz'], words, 2).map(t => t.tint)).toEqual(['new', 'new', 'none', 'shaky']);
  });
});
