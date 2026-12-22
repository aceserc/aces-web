"use client";

import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "-80px" } as const;

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

const SectionHeader = ({ eyebrow, title, description }: SectionHeaderProps) => {
  const reduce = useReducedMotion();

  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col items-center gap-3 text-center"
    >
      <span className="font-mono text-sm font-medium uppercase tracking-widest text-muted-foreground">
        {eyebrow}
      </span>
      <h2 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </m.div>
  );
};

type RevealProps = { children: ReactNode; className?: string; delay?: number };

const Reveal = ({ children, className, delay = 0 }: RevealProps) => {
  const reduce = useReducedMotion();

  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, ease: EASE, delay }}
      className={className}
    >
      {children}
    </m.div>
  );
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

type StaggerProps = { children: ReactNode; className?: string };

/** Parent for a staggered reveal; wrap each child in <StaggerItem>. */
const Stagger = ({ children, className }: StaggerProps) => {
  const reduce = useReducedMotion();

  return (
    <m.div
      variants={container}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={VIEWPORT}
      className={className}
    >
      {children}
    </m.div>
  );
};

const StaggerItem = ({ children, className }: StaggerProps) => (
  <m.div variants={item} className={className}>
    {children}
  </m.div>
);

export { Reveal, SectionHeader, Stagger, StaggerItem };