import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { Reveal } from "@/components/common/section";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { getCollection } from "@/db";
import type { Sponsor } from "@/db/types";

const logoItem =
  "mx-6 flex items-center opacity-60 grayscale transition-all duration-200 md:mx-8";

const Sponsors = () => {
  const sponsors = getCollection("sponsors") as Sponsor[] | undefined;
  if (!sponsors || sponsors.length === 0) return null;

  return (
    <section
      id="trusted-by"
      className="container flex min-h-16 flex-col items-center justify-center gap-4 py-8"
    >
      <Reveal>
        <h2 className="font-mono text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by
        </h2>
      </Reveal>

      <Reveal className="mt-4 w-full" delay={0.1}>
        <TooltipProvider>
          <Marquee
            gradient
            gradientWidth={100}
            autoFill
            gradientColor="var(--background)"
            pauseOnHover
          >
            {sponsors.map((sponsor) => {
              const logo = (
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="aspect-square h-15 w-auto rounded-md object-contain object-center lg:h-18 xl:h-20"
                  loading="lazy"
                  fetchPriority="low"
                  height={100}
                  width={100}
                />
              );

              return (
                <Tooltip key={sponsor.name} delayDuration={0}>
                  <TooltipTrigger asChild>
                    {sponsor.website ? (
                      <Link
                        href={sponsor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${logoItem} hover:opacity-100 hover:grayscale-0`}
                      >
                        {logo}
                      </Link>
                    ) : (
                      <div className={logoItem}>{logo}</div>
                    )}
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{sponsor.name}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </Marquee>
        </TooltipProvider>
      </Reveal>
    </section>
  );
};

export { Sponsors };