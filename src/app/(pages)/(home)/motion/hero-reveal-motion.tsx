"use client";

import {
  AnimatePresence,
  animate,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Great_Vibes } from "next/font/google";
import Link from "next/link";
import { type ComponentProps, useEffect, useState } from "react";
import { HOLD, SLIDE, WRITE } from "./reveal";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });

let played = false;
const useSkip = () => useState(() => played)[0];

const BaseDiv = m.div;
const BaseDl = m.dl;
const BaseLink = m.create(Link);

const MotionDiv = (props: ComponentProps<typeof BaseDiv>) => {
  const skip = useSkip();
  return <BaseDiv {...props} initial={skip ? false : props.initial} />;
};

const MotionDl = (props: ComponentProps<typeof BaseDl>) => {
  const skip = useSkip();
  return <BaseDl {...props} initial={skip ? false : props.initial} />;
};

const MotionLink = (props: ComponentProps<typeof BaseLink>) => {
  const skip = useSkip();
  return <BaseLink {...props} initial={skip ? false : props.initial} />;
};

const HomeReveal = () => {
  const [show, setShow] = useState(() => !played);
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);

  const edge = useTransform(progress, (p) => p * 1.15);
  const fade = useTransform(edge, (e) => e - 14);
  const mask = useMotionTemplate`linear-gradient(90deg, #000 ${fade}%, transparent ${edge}%)`;

  useEffect(() => {
    if (played) return;

    if (reduce) {
      played = true;
      setShow(false);
      return;
    }

    let timer: number;
    const controls = animate(progress, 100, {
      duration: WRITE,
      ease: [0.5, 0, 0.3, 1],
    });
    controls.then(() => {
      played = true;
      timer = window.setTimeout(() => setShow(false), HOLD * 1000);
    });

    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [progress, reduce]);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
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
          <m.span
            style={{ maskImage: mask, WebkitMaskImage: mask }}
            className={`${script.className} select-none px-6 py-4 text-8xl leading-none text-foreground [-webkit-text-stroke:2px_currentColor] sm:text-9xl sm:[-webkit-text-stroke:3px_currentColor] md:text-[11rem] dark:text-white`}
          >
            aces
          </m.span>
        </m.div>
      )}
    </AnimatePresence>
  );
};

export { HomeReveal, MotionDiv, MotionDl, MotionLink };