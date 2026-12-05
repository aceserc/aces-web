/* No "use client": safe to import from server components. */

export const WRITE = 2.2; // seconds the word takes to "write"
export const HOLD = 0.25; // pause before the panel leaves
export const SLIDE = 0.9; // panel exit duration

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const START = WRITE + HOLD + 0.15; // hero starts while the panel is leaving
const STAGGER = 0.12;

/** Spread onto a motion element: <MotionDiv {...reveal(1)} /> */
export const reveal = (index = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE_OUT, delay: START + index * STAGGER },
});