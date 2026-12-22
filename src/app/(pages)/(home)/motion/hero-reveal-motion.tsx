/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
"use client";

import {
  AnimatePresence,
  animate,
  m,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { type ComponentType, useEffect, useState } from "react";
import { FILL, HOLD, SLIDE } from "./reveal";

const sans = Space_Grotesk({ subsets: ["latin"], weight: "700" });

let played = false;

const withSkip = <P extends { initial?: unknown }>(Base: ComponentType<P>) =>
  function Skippable(props: P) {
    const [skip] = useState(() => played);
    return <Base {...props} initial={skip ? false : props.initial} />;
  };

const MotionDiv = withSkip(m.div);
const MotionDl = withSkip(m.dl);
const MotionLink = withSkip(m.create(Link));

const LOGO = "/logo.png";
const SIZE = "w-[min(48vw,16rem)]"; // logo width on screen

// Drawing area (viewBox units)
const W = 860;
const H = 763;
const TOTAL = H + 170; // logo + ACES text

// Water wave
const AMP = 14; // wave height
const LENGTH = 320; // distance between crests
const STEP = 16; // path sampling step
const WAVES = 3; // how far the waves drift sideways during the fill
const FLOOR = TOTAL + 100; // bottom edge of the water shape

const TEXT = {
  x: W / 2,
  y: H + 125,
  textAnchor: "middle",
  fontSize: 130,
  letterSpacing: 36,
  className: sans.className,
} as const;

const waterPath = (level: number, phase: number) => {
  const points: string[] = [];
  for (let x = 0; x <= W + STEP; x += STEP) {
    const y = level + AMP * Math.sin((x / LENGTH) * Math.PI * 2 + phase);
    points.push(`${x} ${y.toFixed(1)}`);
  }
  return `M${points.join(" L")} L${W + STEP} ${FLOOR} L0 ${FLOOR} Z`;
};

// Gray (idle) or full colour (inside the water)
const Brand = ({ colored = false }: { colored?: boolean }) => (
  <>
    <image
      href={LOGO}
      width={W}
      height={H}
      opacity={colored ? 1 : 0.5}
      style={colored ? undefined : { filter: "grayscale(1)" }}
    />
    <text {...TEXT} fill="currentColor" opacity={colored ? 1 : 0.2}>
      ACES
    </text>
  </>
);

const HomeReveal = () => {
  const [show, setShow] = useState(() => !played);
  const reduce = useReducedMotion();
  const progress = useMotionValue(0); // 0 -> 1

  const d = useTransform(progress, (p) =>
    waterPath(TOTAL + AMP - p * (TOTAL + AMP * 2), p * Math.PI * 2 * WAVES),
  );

  useEffect(() => {
    if (played) return;

    if (reduce) {
      played = true;
      setShow(false);
      return;
    }

    let cancelled = false;
    let timer: number;
    let controls: ReturnType<typeof animate> | undefined;

    const start = () => {
      if (cancelled) return;
      controls = animate(progress, 1, {
        duration: FILL,
        ease: [0.65, 0, 0.35, 1],
      });
      controls.then(() => {
        if (cancelled) return;
        played = true;
        timer = window.setTimeout(() => setShow(false), HOLD * 1000);
      });
    };

    const img = new window.Image();
    img.onload = start;
    img.onerror = start;
    img.src = LOGO;

    return () => {
      cancelled = true;
      controls?.stop();
      window.clearTimeout(timer);
    };
  }, [progress, reduce]);

  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <m.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-background/70 backdrop-blur-3xl backdrop-saturate-150 dark:bg-black/75"
          exit={{ y: "-100%" }}
          transition={{ duration: SLIDE, ease: [0.76, 0, 0.24, 1] }}
        >
          <svg
            viewBox={`0 0 ${W} ${TOTAL}`}
            className={`${SIZE} select-none text-foreground`}
          >
            <defs>
              <clipPath id="aces-water">
                <m.path d={d} />
              </clipPath>
            </defs>

            <Brand />
            <g clipPath="url(#aces-water)">
              <Brand colored />
            </g>
          </svg>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export { HomeReveal, MotionDiv, MotionDl, MotionLink };