// Conversation body language layered on top of the animation clips (movement cycles, Dec).
// Pure functions of time and a per-person seed, so nobody moves in step with anyone else and tests can check them.
// Research basis (logged in docs/SOURCES.md): speakers make small "beat" gestures on stressed words, mostly one hand,
// with irregular timing, and nod on emphasis; listeners nod slowly in small bursts and shift their gaze now and then.

/** Deterministic 0..1 hash of an integer slot and a seed. */
export const rand = (k: number, seed: number) => {
  const x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/** Smooth bump 0→1→0 over u in [0,1]; zero value and slope at both ends (no pops at slot boundaries). */
const bump = (u: number) => (u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u) ** 2);
/** Beat stroke: a swift rise to the apex at 35% of the slot, then a slower settle (beats are quick strokes that stop). */
const stroke = (u: number) => (u <= 0 || u >= 1 ? 0 : u < 0.35 ? Math.sin((Math.PI / 2) * (u / 0.35)) ** 2 : Math.cos((Math.PI / 2) * ((u - 0.35) / 0.65)) ** 2);

export type Beat = { right: number; left: number; nod: number };
/** Speaker: beat gestures. Time is cut into uneven slots (0.7–1.3 s); about 60% carry a beat, mostly the right hand,
 *  sometimes both; amplitude varies 0.4–1. A small head nod lands with each beat. Values are 0..1 weights. */
export function speakerBeat(t: number, seed: number): Beat {
  // uneven slot lengths: the slot index advances with a wobbling clock (monotonic: rate stays between 0.6 and 1.4)
  const clock = t / 0.95 + 0.2 * Math.sin(t * 0.7 + seed) / 0.7;
  const k = Math.floor(clock), u = clock - k;
  const r = rand(k, seed);
  if (r < 0.4) return { right: 0, left: 0, nod: 0 };
  const a = 0.4 + 0.6 * rand(k + 1000, seed), h = stroke(u) * a;
  const hand = rand(k + 2000, seed);
  return { right: hand < 0.75 ? h : 0, left: hand >= 0.6 ? h : 0, nod: bump(Math.min(1, u * 1.6)) * a };
}

/** Listener: every 4 s, about half the time, a slow double nod over 1.6 s (1.25 Hz: slow listener nods are
 *  below 1.5 Hz, Falk et al. 2023). 0..1. */
export function listenerNod(t: number, seed: number): number {
  const slot = 4, k = Math.floor((t + seed * 3) / slot), u = ((t + seed * 3) - k * slot) / 1.6;
  if (rand(k, seed) < 0.5 || u >= 1) return 0;
  return Math.sin(2 * Math.PI * u) ** 2 * (0.6 + 0.4 * rand(k + 7, seed));
}

/** Gaze target (radians of head yaw) that changes every 2.5–5 s; the caller springs toward it. */
export function gazeShift(t: number, seed: number, range: number): number {
  const clock = t / 3.6 + 0.3 * Math.sin(t * 0.37 + seed);
  return (rand(Math.floor(clock), seed + 5) * 2 - 1) * range;
}
