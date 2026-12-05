import { describe, expect, it } from 'vitest';
import { gazeShift, listenerNod, speakerBeat } from '../app/src/world/gesture';

const span = (f: (t: number) => number, T = 120, dt = 1 / 60) => {
  const v: number[] = [];
  for (let t = 0; t < T; t += dt) v.push(f(t));
  return v;
};
const maxJump = (v: number[]) => Math.max(...v.slice(1).map((x, i) => Math.abs(x - v[i])));

describe('conversation gestures', () => {
  it('speaker beats are smooth, bounded and irregular', () => {
    for (const seed of [0.3, 2.7, 8.1]) {
      const r = span((t) => speakerBeat(t, seed).right), l = span((t) => speakerBeat(t, seed).left), n = span((t) => speakerBeat(t, seed).nod);
      for (const v of [r, l, n]) { expect(Math.max(...v)).toBeLessThanOrEqual(1); expect(Math.min(...v)).toBeGreaterThanOrEqual(0); expect(maxJump(v)).toBeLessThan(0.12); }
      const active = r.filter((x) => x > 0.05).length / r.length;
      expect(active).toBeGreaterThan(0.15); expect(active).toBeLessThan(0.7); // gestures, not constant waving
      expect(l.filter((x) => x > 0.05).length).toBeLessThan(r.filter((x) => x > 0.05).length); // right hand leads
    }
  });
  it('two speakers never beat in step', () => {
    const a = span((t) => speakerBeat(t, 1.1).right), b = span((t) => speakerBeat(t, 4.6).right);
    const same = a.filter((x, i) => Math.abs(x - b[i]) < 0.02).length / a.length;
    expect(same).toBeLessThan(0.75);
  });
  it('listener nods are occasional and smooth', () => {
    const v = span((t) => listenerNod(t, 2.2));
    expect(maxJump(v)).toBeLessThan(0.1);
    const on = v.filter((x) => x > 0.05).length / v.length;
    expect(on).toBeGreaterThan(0.05); expect(on).toBeLessThan(0.35);
  });
  it('gaze shifts stay in range', () => {
    const v = span((t) => gazeShift(t, 3.3, 0.2));
    expect(Math.max(...v.map(Math.abs))).toBeLessThanOrEqual(0.2);
    expect(new Set(v.map((x) => x.toFixed(4))).size).toBeGreaterThan(10);
  });
});
