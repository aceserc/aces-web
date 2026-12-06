import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { H2, Paragraph } from "@/components/ui/typography";
import { TECHFEST_URL } from "../assets/techfest";

const Cta = () => {
  return (
    <section
      id="techfest-cta"
      aria-labelledby="techfest-cta-heading"
      className="my-8 flex flex-col items-center gap-3 rounded-2xl border border-border px-5 py-8 text-center shadow-sm sm:gap-4 sm:px-6 md:my-10 md:py-10"
    >
      <H2
        id="techfest-cta-heading"
        className="max-w-3xl text-balance text-2xl font-semibold leading-tight text-foreground md:text-4xl"
      >
        Want to know <span className="text-primary">more</span> about Techfest?
      </H2>

      <Paragraph className="max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">
        Visit the official Techfest website for the full details on every event.
      </Paragraph>

      <Button
        asChild
        size="lg"
        className="group mt-1 h-11 rounded-full px-6 text-sm sm:text-base"
      >
        <Link href={TECHFEST_URL} target="_blank" rel="noopener noreferrer">
          Visit Techfest Website
          <ArrowUpRight
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>
      </Button>
    </section>
  );
};

export { Cta };