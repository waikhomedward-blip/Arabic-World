// Passers-by path planner (movement cycles, Dec). Walkers use the strip behind the cast, in front of the back wall.
// That strip is crowded (stalls, fountain, benches, crates, extras), so the path steps out around each thing with a
// smooth curve. Where it would come close to the cast, there are no walkers for that place: someone brushing past
// the person you are talking to looks wrong. Pure functions, unit-tested (tests/walkPath.test.ts).
import { EXTRAS } from './characterSpec';

export interface Disc { x: number; z: number; r: number }
const BACK = -1.6;
export const LANE_Z = -1.3;          // walking line: 0.3 m off the wall
export const BODY_R = 0.2;           // a walker's half-depth, robe and arm swing included
export const STEP = 0.1;             // path sample spacing (m)
export const X0 = -29, X1 = 33;      // ends of the lane

/** Everything standing against the back wall (World.tsx Props + EXTRAS), as discs. */
export function obstacles(): Disc[] {
  const d: Disc[] = [];
  for (const x of [-8.8, 0.4, 22.6]) for (const k of [-0.6, 0, 0.6]) d.push({ x: x + k, z: BACK + 0.65, r: 0.5 }); // stalls 1.9×0.85
  d.push({ x: 5, z: -0.9, r: 0.92 });                                                                       // fountain
  [15.6, 18.4].forEach((x, i) => { const z = BACK + 1.1 + i * 0.2; d.push({ x, z, r: 0.45 }, { x: x - 0.65, z: z + 0.1, r: 0.22 }, { x: x + 0.65, z: z + 0.1, r: 0.22 }); }); // café tables, stools
  for (const k of [-0.6, 0, 0.6]) d.push({ x: -22.5 + k, z: BACK + 0.35, r: 0.32 });                          // stone bench
  for (const x of [-11.0, -10.5]) d.push({ x, z: BACK + 0.3, r: 0.25 });                                    // plant tins
  for (const k of [-0.25, 0.3]) d.push({ x: 25.6 + k, z: BACK + 0.55, r: 0.36 });                           // crates
  for (const e of EXTRAS) {
    if (e.task === 'sit') for (const k of [-0.5, 0, 0.5]) d.push({ x: e.at[0] + k, z: e.at[2] - 0.05, r: 0.3 });
    else d.push({ x: e.at[0], z: e.at[2], r: e.task === 'kneel' || e.task === 'sweep' ? 0.45 : 0.3 });
  }
  return d;
}

/** z of the walking line at each sample from X0 to X1: the wall line, lifted smoothly around obstacles. */
export function lanePath(obs: Disc[] = obstacles()): number[] {
  const n = Math.round((X1 - X0) / STEP) + 1, SLOPE = 1.0;
  let path = new Array<number>(n).fill(LANE_Z);
  // Lift the line in front of anything it would touch: first what has no room behind it, then (repeatedly) whatever
  // the eased line has drifted into. 
  for (let round = 0; round < 6; round++) {
    const need = path.map(() => LANE_Z);
    for (let i = 0; i < n; i++) {
      const x = X0 + i * STEP;
      for (const o of obs) {
        const R = o.r + BODY_R + 0.08, dx = x - o.x;
        if (Math.abs(dx) >= R) continue;
        const h = Math.sqrt(R * R - dx * dx);
        if (Math.max(LANE_Z, path[i]) > o.z - h) need[i] = Math.max(need[i], o.z + h);
      }
    }
    // ease: never steeper than 1 m sideways per metre walked (a person steps aside over a stride or two)
    const next = need.slice();
    for (let i = 1; i < n; i++) next[i] = Math.max(next[i], next[i - 1] - SLOPE * STEP);
    for (let i = n - 2; i >= 0; i--) next[i] = Math.max(next[i], next[i + 1] - SLOPE * STEP);
    if (next.every((z, i) => Math.abs(z - path[i]) < 1e-6)) break;
    path = next.map((z, i) => Math.max(z, round ? path[i] : z));
  }
  return path;
}
export const zAt = (path: number[], x: number) => {
  const f = Math.min(path.length - 1, Math.max(0, (x - X0) / STEP)), i = Math.floor(f), j = Math.min(path.length - 1, i + 1);
  return path[i] + (path[j] - path[i]) * (f - i);
};
/** Closest the path comes to any of the given points (centre to centre, m). */
export function clearance(path: number[], pts: [number, number][]): number {
  let m = Infinity;
  path.forEach((z, i) => { const x = X0 + i * STEP; for (const [px, pz] of pts) m = Math.min(m, Math.hypot(x - px, z - pz)); });
  return m;
}
/** Walkers appear at a place only if they keep at least 0.75 m from every cast member (centre to centre). */
export const CAST_CLEAR = 0.75;
export function walkersAllowed(path: number[], cast: [number, number][]): boolean { return clearance(path, cast) >= CAST_CLEAR; }
