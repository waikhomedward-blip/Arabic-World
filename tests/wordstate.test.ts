import { describe, it, expect } from 'vitest';
import { newWord, recordAttempt, Rung } from '../app/src/core/ladder';
import { wordStatus, statusCounts } from '../app/src/core/wordstate';

const ok = (w: ReturnType<typeof newWord>, session: string, rungUsed = Rung.Recognised) =>
  recordAttempt(w, { rungUsed, correct: true, firstTry: true, hinted: false, session, now: 0 });

describe('word states', () => {
  it('a fresh word is new', () => expect(wordStatus(newWord('maa', Rung.Recognised))).toBe('new'));
  it('one success makes it shaky', () => expect(wordStatus(ok(newWord('maa', Rung.Recognised), 's1'))).toBe('shaky'));
  it('a miss makes it shaky again', () => {
    const w = recordAttempt(newWord('maa', Rung.Recognised), { rungUsed: Rung.Recognised, correct: false, firstTry: true, hinted: false, session: 's1', now: 0 });
    expect(wordStatus(w)).toBe('shaky');
  });
  it('target rung + stable memory is established', () => {
    let w = newWord('maa', Rung.Recognised);
    for (const s of ['s1', 's1', 's2', 's2']) w = ok(w, s);
    expect(w.rung).toBe(Rung.Recognised);
    expect(wordStatus(w)).toBe('established');
  });
  it('counts add up', () => {
    const a = newWord('a', Rung.Recognised), b = ok(newWord('b', Rung.Recognised), 's1');
    expect(statusCounts([a, b])).toEqual({ new: 1, shaky: 1, established: 0 });
  });
});
