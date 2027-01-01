/**
 * Single tuning surface for the riotters-style interaction prototype.
 * Change values here; the runtime reads this object and does not hard-code feel.
 */

export const cursorShapes = [
  "ring",
  "dot",
  "square",
  "diamond",
  "cross",
  "hex",
  "brackets",
] as const;

export type CursorShape = (typeof cursorShapes)[number];

export const interactionsConfig = {
  smoothScroll: {
    /** Lenis duration in seconds. Higher = heavier inertia. Riotters uses 1. */
    duration: 1.05,
    /** Wheel distance multiplier. Riotters uses 0.65. */
    wheelMultiplier: 0.78,
    touchMultiplier: 1.4,
    /** Exponential ease, same family as riotters. */
    easing: (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t)),
  },

  cursor: {
    /** 0–1, higher = snappier follow. Applied as exponential lerp per frame. */
    lerp: 0.18,
    trailLerp: 0.08,
    color: "#A378FF",
    trailColor: "#A378FF",
    defaultShape: "ring" as CursorShape,
    hoverShape: "ring" as CursorShape,
    sizes: {
      default: 18,
      hover: 30,
      tile: 46,
    },
    lineWidth: 1.5,
    trailOpacity: 0.28,
    zIndex: 10000,
  },

  /**
   * Default shapes stamped onto existing tiles when a node has no
   * data-cursor-shape of its own. Per-tile attributes always win.
   */
  tileShapes: {
    ".stat-tile": "square",
    ".cap-card": "diamond",
    ".pf-card": "hex",
    ".case-file": "brackets",
    ".doc-tile": "cross",
    ".glass-panel": "ring",
    ".glass-panel-static": "square",
  } as Record<string, CursorShape>,

  sound: {
    volume: 0.16,
    /** Minimum gap between ticks at high speed. */
    minIntervalMs: 36,
    /** Gap between ticks as scrolling dies out. */
    maxIntervalMs: 170,
    /** Scroll velocity (px/ms) that maps to the fastest tick rate. */
    velocityForMaxRate: 2.6,
    /** How long leftover ticks keep firing after scroll input stops. */
    rampOutMs: 480,
    /** Distance fallback so slow scrolls still tick. */
    distanceStepPx: 48,
    tickDurationMs: 28,
    tickFrequencyHz: 1850,
  },
} as const;

export function isCursorShape(value: string | null | undefined): value is CursorShape {
  return !!value && (cursorShapes as readonly string[]).includes(value);
}
