import { describe, expect, it } from 'vitest';
import { lanePath, obstacles, clearance, walkersAllowed, X0, STEP, BODY_R } from '../app/src/world/walkPath';
import { PLACES_XZ } from '../app/src/world/places';

const path = lanePath();
const castAt = (place: string, n: number): [number, number][] => {
  const [x, z] = PLACES_XZ[place];
  return Array.from({ length: n }, (_, i) => { const off = (i - (n - 1) / 2) * (n >= 3 ? 0.78 : 1.0); return [x - 0.6 + off, z - 0.3 * Math.abs(off)]; });
};
describe('passers-by path', () => {
  it('never walks through a prop or a background man', () => {
    for (const o of obstacles()) {
      let m = Infinity; path.forEach((z, i) => { m = Math.min(m, Math.hypot(X0 + i * STEP - o.x, z - o.z)); });
      expect(m, `obstacle at ${o.x},${o.z}`).toBeGreaterThanOrEqual(o.r + BODY_R);
    }
  });
  it('stays behind the cast line and off the wall', () => {
    for (const z of path) { expect(z).toBeGreaterThanOrEqual(-1.3001); }
  });
  it('turns walkers off where they would brush the cast, and has them in most places', () => {
    let on = 0;
    for (const p of Object.keys(PLACES_XZ)) for (const n of [1, 2, 3]) {
      const ok = walkersAllowed(path, castAt(p, n));
      if (ok) { on++; expect(clearance(path, castAt(p, n))).toBeGreaterThanOrEqual(0.75); }
    }
    expect(on).toBeGreaterThanOrEqual(9); // home, souq and café, any cast size
  });
});
