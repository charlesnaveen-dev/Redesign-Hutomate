/**
 * Precision SVG cubic-Bezier circular arc generator.
 * Produces identical `M ... C ... C ...` path topology for every arc so GSAP
 * can smoothly interpolate `attr: { d }` between wide hero-aligned trajectories
 * and centered circular arcs without external morph plugins.
 */

const DEG_TO_RAD = Math.PI / 180;

function fmt(n) {
  return Number(n.toFixed(2));
}

/**
 * Converts a circular arc defined by center (cx, cy), radius r, and start/end angles
 * (in degrees, standard SVG screen coordinates where 0° is 3 o'clock, +90° is 6 o'clock)
 * into a 2-segment cubic Bezier SVG path (`M x0 y0 C ... C ...`).
 * Matches a true circle within < 0.01% for spans up to 150°.
 */
export function arcToCubicPath(cx, cy, r, startDeg, endDeg) {
  const a0 = startDeg * DEG_TO_RAD;
  const a2 = endDeg * DEG_TO_RAD;
  const a1 = (a0 + a2) / 2;

  const seg = (t0, t1) => {
    const dt = t1 - t0;
    const k = (4 / 3) * Math.tan(dt / 4);

    const cos0 = Math.cos(t0);
    const sin0 = Math.sin(t0);
    const cos1 = Math.cos(t1);
    const sin1 = Math.sin(t1);

    const x0 = cx + r * cos0;
    const y0 = cy + r * sin0;
    const x3 = cx + r * cos1;
    const y3 = cy + r * sin1;

    const x1 = x0 - k * r * sin0;
    const y1 = y0 + k * r * cos0;
    const x2 = x3 + k * r * sin1;
    const y2 = y3 - k * r * cos1;

    return { x0, y0, x1, y1, x2, y2, x3, y3 };
  };

  const s1 = seg(a0, a1);
  const s2 = seg(a1, a2);

  return (
    `M ${fmt(s1.x0)} ${fmt(s1.y0)} ` +
    `C ${fmt(s1.x1)} ${fmt(s1.y1)} ${fmt(s1.x2)} ${fmt(s1.y2)} ${fmt(s1.x3)} ${fmt(s1.y3)} ` +
    `C ${fmt(s2.x1)} ${fmt(s2.y1)} ${fmt(s2.x2)} ${fmt(s2.y2)} ${fmt(s2.x3)} ${fmt(s2.y3)}`
  );
}

/**
 * Approximate arc length in SVG viewBox units for dash-draw calculations.
 */
export function arcLength(r, startDeg, endDeg) {
  return Math.abs(endDeg - startDeg) * DEG_TO_RAD * r;
}

/**
 * Settled Hutomate "Beyond Automation" incomplete circular arc composition.
 * Inspired by asymmetrical architectural arcs with varied radii, subtle center offsets,
 * intentional open gaps, and refined overlaps around an unobstructed central core.
 * ViewBox: 0 0 800 800
 */
export const SETTLED_BEYOND_ARCS = [
  {
    id: 'arc-primary-right',
    role: 'primary',
    cx: 400,
    cy: 400,
    r: 322,
    startDeg: -84,
    endDeg: 20,
    strokeWidth: 1.65,
    stroke: '#8B7FC2',
    opacity: 0.78,
    driftDeg: 2.8,
    driftDuration: 22,
  },
  {
    id: 'arc-upper-overlap',
    role: 'secondary',
    cx: 392,
    cy: 408,
    r: 344,
    startDeg: -118,
    endDeg: -24,
    strokeWidth: 1.3,
    stroke: '#A399CA',
    opacity: 0.58,
    driftDeg: -3.2,
    driftDuration: 26,
  },
  {
    id: 'arc-lower-cradle',
    role: 'cradle',
    cx: 404,
    cy: 394,
    r: 316,
    startDeg: 42,
    endDeg: 144,
    strokeWidth: 1.55,
    stroke: '#7A7884',
    opacity: 0.66,
    driftDeg: 2.2,
    driftDuration: 24,
  },
  {
    id: 'arc-left-counter',
    role: 'counter',
    cx: 396,
    cy: 402,
    r: 332,
    startDeg: 164,
    endDeg: 214,
    strokeWidth: 1.45,
    stroke: '#8680A3',
    opacity: 0.68,
    driftDeg: -2.4,
    driftDuration: 20,
  },
  {
    id: 'arc-outer-whisper',
    role: 'whisper',
    cx: 408,
    cy: 404,
    r: 356,
    startDeg: 10,
    endDeg: 66,
    strokeWidth: 1.2,
    stroke: '#8E8C96',
    opacity: 0.48,
    driftDeg: -1.8,
    driftDuration: 28,
  },
].map((arc) => ({
  ...arc,
  d: arcToCubicPath(arc.cx, arc.cy, arc.r, arc.startDeg, arc.endDeg),
  length: Math.ceil(arcLength(arc.r, arc.startDeg, arc.endDeg)) + 8,
}));

/**
 * Wide, open planetary-horizon trajectories for Concept A (Orbital Morph) start state,
 * mapped cleanly in the same 800x800 SVG space and identical `M ... C ... C ...` topology
 * so each arc bends naturally from the hero's upper-right orbital curves into its settled ring.
 */
export const HERO_ORIGIN_ARCS = [
  // Primary hero trajectory sweeping from lower-mid-left upward across the right horizon
  arcToCubicPath(920, 1020, 1060, -142, -104),
  // Upper-right secondary orbital sweep
  arcToCubicPath(980, 960, 1040, -144, -102),
  // Lower horizon orbital curve rising gently into the lower cradle
  arcToCubicPath(880, 1140, 1080, -134, -96),
  // Leftward trailing orbital filament entering from mid-left
  arcToCubicPath(940, 1060, 1120, -146, -124),
  // Outer faint harmonic arc along the upper-right horizon
  arcToCubicPath(1010, 1040, 1110, -130, -96),
];
