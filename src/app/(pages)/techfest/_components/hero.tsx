import type { CSSProperties } from "react";
import { H1, Paragraph } from "@/components/ui/typography";
import { TECHFEST_HERO } from "../assets/techfest";
import { TechfestTypography } from "./techfest-text";

const line = "color-mix(in srgb, var(--foreground) 10%, transparent)";

const gridStyle: CSSProperties = {
  backgroundImage: `
    linear-gradient(to right, ${line} 1px, transparent 1px),
    linear-gradient(to bottom, ${line} 1px, transparent 1px)
  `,
  backgroundSize: "48px 48px",
  backgroundPosition: "center top",
};

const fadeMask = [
  "linear-gradient(to right, transparent, #000 15%, #000 85%, transparent)",
  "linear-gradient(to bottom, transparent, #000 20%, #000 80%, transparent)",
].join(", ");

const fadeStyle: CSSProperties = {
  maskImage: fadeMask,
  WebkitMaskImage: fadeMask,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};
const glowStyle: CSSProperties = {
  background:
    "radial-gradient(ellipse 60% 60% at 50% 40%, color-mix(in srgb, var(--primary) 8%, transparent), transparent 100%)",
};

const Hero = () => {
  return (
    <section
      id="techfest-hero"
      className="relative isolate flex w-full flex-col items-center gap-6 py-20 text-center md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2"
      >
        <div className="absolute inset-0" style={{ ...gridStyle, ...fadeStyle }} />
        <div className="absolute inset-0" style={{ ...glowStyle, ...fadeStyle }} />
      </div>

      <H1 className="px-6 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-900 motion-safe:fill-mode-both">
        <TechfestTypography
          title={TECHFEST_HERO.title}
          className="h-auto w-72 max-w-full text-foreground sm:w-96 md:w-[36rem] xl:w-[48rem]"
        />
      </H1>

      <Paragraph className="max-w-3xl px-6 text-base text-muted-foreground sm:text-md md:text-lg xl:text-xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both [animation-delay:250ms]">
        {TECHFEST_HERO.subtitle}
      </Paragraph>
    </section>
  );
};

export { Hero };