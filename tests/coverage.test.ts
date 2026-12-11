import { describe, it, expect } from 'vitest';
import { coverage } from '../tools/coverage';

const s = (id: string, place: string, clock: string, cast: string[]) => ({ id, place, clock, cast });
describe('scenario coverage', () => {
  it('counts distinct axes and cells', () => {
    const c = coverage([s('a', 'home', '08:30', ['x']), s('b', 'souq', '09:45', ['y', 'x']), s('c', 'home', '09:45', ['x'])]);
    expect(c.distinct.place).toBe(2);
    expect(c.placeClock).toBe(3);
    expect(c.placeClockPossible).toBe(4);
    expect(c.triple).toBe(3);
  });
  it('flags axes no scene encodes', () => {
    expect(coverage([s('a', 'home', '08:30', ['x'])]).unsetAxes).toEqual(['weather', 'complication']);
  });
  it('treats cast order as irrelevant', () => {
    expect(coverage([s('a', 'home', '08:30', ['x', 'y']), s('b', 'home', '08:30', ['y', 'x'])]).triple).toBe(1);
  });
});
