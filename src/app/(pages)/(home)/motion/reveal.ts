export const WRITE = 2.2;
export const HOLD = 0.25;
export const SLIDE = 0.9;

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const START = WRITE + HOLD + 0.15;
const STAGGER = 0.12;

export const reveal = (index = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE_OUT, delay: START + index * STAGGER },
});