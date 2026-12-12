import { describe, it, expect } from 'vitest';
import { nextHint, hintText, isHinted, MAX_HINT } from '../app/src/core/hints';

describe('hint ladder', () => {
  it('climbs one step and stops at the answer', () => {
    expect(nextHint(0)).toBe(1);
    expect(nextHint(MAX_HINT)).toBe(MAX_HINT);
  });
  it('shows gloss, first letter, half, then the answer', () => {
    const a = 'مَاءٌ';
    expect(hintText(a, 'water', 0)).toBe('');
    expect(hintText(a, 'water', 1)).toBe('water');
    expect(hintText(a, 'water', 2)).toBe('م··');
    expect(hintText(a, 'water', 3)).toBe('ما·');
    expect(hintText(a, 'water', 4)).toBe(a);
  });
  it('only spelling hints count as hinted', () => {
    expect(isHinted(1)).toBe(false);
    expect(isHinted(2)).toBe(true);
  });
});
