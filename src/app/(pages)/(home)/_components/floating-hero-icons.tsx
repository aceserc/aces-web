"use client";

import { Icon } from "@iconify/react/dist/offline";
import type { CSSProperties } from "react";
import { ICONS } from "@/assets/icons/icons";

const POSITIONS: { name: keyof typeof ICONS; style: CSSProperties }[] = [
  { name: "python",     style: { top: "5%", left: "33%" } },
  { name: "react",      style: { top: "-2%", left: "57%" } },
  { name: "nextjs",     style: { top: "32%", right: "2%" } },
  { name: "typescript", style: { bottom: "12%", right: "1%" } },
  { name: "java",       style: { bottom: "5%", left: "30%" } },
  { name: "figma",      style: { top: "40%", left: "15%" } },
  { name: "ubuntu",     style: { top: "1%", right: "10%" } }
];

export const FloatingHeroIcons = () => (
  <>
    {POSITIONS.map(({ name, style }) => (
      <Icon
        key={name}
        icon={ICONS[name]}
        width={40}
        height={40}
        style={style}
        className="absolute animate-in delay-300 animate-fade-in zoom-in"
      />
    ))}
  </>
);