/*
 * Geometry for the hero illustration: twelve strands of spaghetti that exist
 * in two states, a tangle and a stack of lasagna sheets, and everything in
 * between. Pure functions, no DOM, so the same numbers render on the server
 * and drive the animation in the browser.
 */

export type Point = readonly [x: number, y: number];

const POINTS = 41;
const STRANDS = 12;
const STRANDS_PER_SHEET = 3;

const SLAB = { left: 92, right: 628 };
const SHEET_CENTERS = [166, 262, 358, 454];
const STRAND_PITCH = 13;
const WAVE = 8;

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const mix = (from: number, to: number, t: number) =>
  from + (to - from) * t;

export const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Progress of a step that happens between `from` and `to` of the whole. */
export const step = (t: number, from: number, to: number) =>
  ease(clamp((t - from) / (to - from)));

const round = (value: number) => Math.round(value * 10) / 10;

/** Smooth path through all points (Catmull-Rom, converted to Béziers). */
export function smoothPath(points: readonly Point[]) {
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    d += `C${round(p1[0] + (p2[0] - p0[0]) / 6)} ${round(p1[1] + (p2[1] - p0[1]) / 6)} ${round(p2[0] - (p3[0] - p1[0]) / 6)} ${round(p2[1] - (p3[1] - p1[1]) / 6)} ${round(p2[0])} ${round(p2[1])}`;
  }
  return d;
}

/*
 * One row per strand: how many times it goes round, how it wobbles, and which
 * part of the mound it runs through. Tuned by eye, back to front.
 */
const TANGLE = [
  { turns: 2.2, wobble: 3.1, phase: 0.2, x: 0, y: 0.5, rx: 1.0, ry: 0.52 },
  { turns: 2.6, wobble: 2.3, phase: 2.4, x: 0.05, y: 0.42, rx: 1.02, ry: 0.42 },
  { turns: 3.1, wobble: 3.6, phase: 4.1, x: -0.42, y: 0.42, rx: 0.58, ry: 0.4 },
  { turns: 3.0, wobble: 2.9, phase: 1.1, x: 0.44, y: 0.44, rx: 0.56, ry: 0.42 },
  { turns: 2.4, wobble: 3.4, phase: 5.2, x: 0, y: 0.6, rx: 0.8, ry: 0.42 },
  { turns: 3.2, wobble: 2.2, phase: 3.3, x: -0.52, y: 0.28, rx: 0.5, ry: 0.28 },
  { turns: 3.0, wobble: 3.1, phase: 0.8, x: 0.56, y: 0.26, rx: 0.46, ry: 0.26 },
  { turns: 2.3, wobble: 2.8, phase: 2.9, x: 0.04, y: 0.72, rx: 0.62, ry: 0.32 },
  { turns: 2.7, wobble: 3.5, phase: 4.7, x: -0.12, y: 0.4, rx: 0.5, ry: 0.34 },
  { turns: 1.7, wobble: 2.5, phase: 1.7, x: 0.18, y: 0.16, rx: 0.88, ry: 0.17 },
  { turns: 1.6, wobble: 3.0, phase: 3.8, x: -0.2, y: 0.14, rx: 0.86, ry: 0.16 },
  { turns: 2.6, wobble: 2.7, phase: 5.8, x: 0.1, y: 0.8, rx: 0.46, ry: 0.24 },
];

const MOUND = { x: 360, base: 488, width: 262, height: 340 };

/** Squeezes any value into -1..1 without a hard corner at the edge. */
const softClamp = (value: number) =>
  value / Math.pow(1 + Math.pow(Math.abs(value), 5), 1 / 5);

function tanglePoint(strand: number, index: number): Point {
  const s = TANGLE[strand];
  const u = index / (POINTS - 1);
  const angle = s.phase + u * s.turns * Math.PI * 2;
  const wobble = s.phase * 2 + u * s.wobble * Math.PI * 2;
  const across =
    s.x + s.rx * (0.86 * Math.cos(angle) + 0.18 * Math.sin(wobble));
  const up = s.y + s.ry * (0.86 * Math.sin(angle) + 0.2 * Math.cos(wobble));
  const x = 1.08 * softClamp(across);
  const y = softClamp(up * 2 - 1) / 2 + 0.5;
  const dome = Math.sqrt(1 - (x / 1.24) ** 2);
  return [MOUND.x + x * MOUND.width, MOUND.base - y * dome * MOUND.height];
}

function sheetPoint(strand: number, index: number): Point {
  // Neighbours in the tangle end up in different sheets.
  const sheet = strand % SHEET_CENTERS.length;
  const row = Math.floor(strand / SHEET_CENTERS.length);
  const u = index / (POINTS - 1);
  return [
    mix(SLAB.left, SLAB.right, u),
    SHEET_CENTERS[sheet] +
      (row - (STRANDS_PER_SHEET - 1) / 2) * STRAND_PITCH +
      WAVE * Math.sin(((index + 0.5) * Math.PI) / 2),
  ];
}

const tangle = Array.from({ length: STRANDS }, (_, s) =>
  Array.from({ length: POINTS }, (_, i) => tanglePoint(s, i)),
);
const sheets = Array.from({ length: STRANDS }, (_, s) =>
  Array.from({ length: POINTS }, (_, i) => sheetPoint(s, i)),
);

/** The path of one strand, from 0 (tangled) to 1 (a flat sheet). */
export function strandPath(strand: number, t: number) {
  if (t <= 0) return smoothPath(tangle[strand]);
  if (t >= 1) return smoothPath(sheets[strand]);
  const start = (strand % 4) * 0.05 + Math.floor(strand / 4) * 0.03;
  return smoothPath(
    tangle[strand].map((from, i) => {
      const lag = start + (i / (POINTS - 1)) * 0.22;
      const k = step(t, lag, lag + 0.5);
      const to = sheets[strand][i];
      return [mix(from[0], to[0], k), mix(from[1], to[1], k)] as const;
    }),
  );
}

export const strandIndexes = Array.from({ length: STRANDS }, (_, i) => i);
