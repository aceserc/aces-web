export const FILL = 2;
export const HOLD = 0.35;
export const SLIDE = 0.9;

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

// Page content starts while the curtain is lifting
const START = FILL + HOLD - 0.1;
const STAGGER = 0.1;

export const reveal = (index = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE_OUT, delay: START + index * STAGGER },
});