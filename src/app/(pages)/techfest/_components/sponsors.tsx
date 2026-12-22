import { ExternalLink } from "lucide-react";
import { Image } from "@/components/ui/image";
import { H2, H3, Paragraph } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { SPONSOR_GROUPS, type TechfestSponsor } from "../assets/techfest";

type CardSize = "title" | "default" | "wide";

const CARD_STYLES: Record<
  CardSize,
  { card: string; panel: string; sizes: string }
> = {
  title: {
    card: "w-full max-w-xs sm:w-56",
    panel: "h-24 sm:h-28",
    sizes: "(min-width: 640px) 224px, 100vw",
  },
  default: {
    card: "w-[calc(50%-0.5rem)] sm:w-44",
    panel: "h-20",
    sizes: "(min-width: 640px) 176px, 50vw",
  },
  wide: {
    card: "w-full sm:w-72",
    panel: "h-20",
    sizes: "(min-width: 640px) 288px, 100vw",
  },
};

const getCardSize = (isTitle: boolean, sponsor: TechfestSponsor): CardSize =>
  isTitle ? "title" : sponsor.wide ? "wide" : "default";

const SponsorCard = ({
  sponsor,
  size,
}: {
  sponsor: TechfestSponsor;
  size: CardSize;
}) => {
  const styles = CARD_STYLES[size];
  const hasLink = Boolean(sponsor.url);

  const content = (
    <>
      <div
        className={cn(
          "relative w-full overflow-hidden bg-neutral-200",
          styles.panel,
        )}
      >
        <Image
          src={sponsor.image}
          alt=""
          width={320}
          height={160}
          sizes={styles.sizes}
          loading="lazy"
          decoding="async"
          className={cn(
            "h-full w-full rounded-none bg-transparent object-contain p-3 transition-transform duration-300",
            hasLink && "motion-safe:group-hover:scale-110",
          )}
        />
        {hasLink && (
          <ExternalLink
            aria-hidden
            className="absolute right-2 top-2 size-4 text-neutral-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 px-2 py-3 text-center sm:px-3 sm:py-4">
        <span className="text-balance text-sm font-semibold text-card-foreground">
          {sponsor.name}
        </span>
        <span
          className={cn(
            "text-[0.65rem] uppercase tracking-wider",
            size === "title"
              ? "font-bold text-amber-500"
              : "font-medium text-muted-foreground",
          )}
        >
          {sponsor.type}
        </span>
      </div>
    </>
  );

  return (
    <li
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300",
        hasLink &&
          "hover:border-primary/50 hover:shadow-lg motion-safe:hover:-translate-y-1",
        styles.card,
      )}
    >
      {hasLink ? (
        <a
          href={sponsor.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          {content}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <div className="flex h-full flex-col">{content}</div>
      )}
    </li>
  );
};

const Sponsors = () => (
  <section
    id="sponsors"
    className="flex scroll-mt-20 flex-col gap-8 py-10 sm:gap-10 md:py-16"
  >
    <div className="flex flex-col items-center gap-3 text-center">
      <H2 className="text-balance text-3xl md:text-4xl">Our Sponsors</H2>
      <Paragraph className="max-w-xl text-pretty">
        The organizations and communities that make Techfest possible.
      </Paragraph>
    </div>

    {SPONSOR_GROUPS.map((group) => {
      const headingId = `sponsors-${group.id}`;
      const isTitle = group.id === "title";

      return (
        <section
          key={group.id}
          aria-labelledby={headingId}
          className="flex flex-col items-center gap-5"
        >
          <H3
            id={headingId}
            className="text-lg font-semibold text-primary md:text-xl"
          >
            {group.heading}
          </H3>

          <ul className="flex w-full max-w-4xl flex-wrap justify-center gap-3 sm:gap-4">
            {group.sponsors.map((sponsor) => (
              <SponsorCard
                key={sponsor.name}
                sponsor={sponsor}
                size={getCardSize(isTitle, sponsor)}
              />
            ))}
          </ul>
        </section>
      );
    })}
  </section>
);

export { Sponsors };