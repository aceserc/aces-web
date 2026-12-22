import { Image } from "@/components/ui/image";
import { H2, H3, H4, Paragraph } from "@/components/ui/typography";
import {
  MAIN_EVENTS,
  PRE_EVENTS,
  type TechfestEvent,
} from "../assets/techfest";

const EventRow = ({
  event,
  index,
}: {
  event: TechfestEvent;
  index: number;
}) => (
  <li className="group grid grid-cols-1 items-start gap-4 border-t border-border py-6 first:border-t-0 md:grid-cols-[14rem_1fr] md:gap-6 md:py-8 lg:grid-cols-[10rem_16rem_1fr] lg:gap-8 [contain-intrinsic-size:auto_420px] [content-visibility:auto]">
    <div className="flex items-baseline gap-3 md:col-span-2 lg:col-span-1 lg:flex-col lg:items-start lg:gap-2">
      <span
        aria-hidden="true"
        className="font-heading text-2xl font-semibold transition-colors duration-300 group-hover:text-primary md:text-3xl"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <ul className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {event.tags.map((tag) => (
          <li key={tag}>• {tag}</li>
        ))}
      </ul>
    </div>

    <div className="overflow-hidden rounded-md">
      <Image
        src={event.image}
        alt={event.title}
        width={640}
        height={480}
        sizes="(min-width: 1024px) 256px, (min-width: 768px) 224px, 100vw"
        loading="lazy"
        decoding="async"
        className="aspect-video w-full object-cover transition-transform duration-500 md:aspect-[4/3] motion-safe:group-hover:scale-105"
      />
    </div>

    <div className="flex min-w-0 flex-col gap-2 md:gap-3">
      <H4 className="text-balance text-xl transition-colors duration-300 group-hover:text-primary md:text-2xl">
        {event.title}
      </H4>
      <Paragraph className="text-pretty text-sm md:text-base">
        {event.description}
      </Paragraph>
    </div>
  </li>
);

const EventGroup = ({
  id,
  heading,
  events,
}: {
  id: string;
  heading: string;
  events: TechfestEvent[];
}) => (
  <div id={id} className="flex scroll-mt-20 flex-col gap-2">
    <H3 className="border-b border-foreground pb-4 text-2xl md:text-3xl">
      {heading}
    </H3>
    <ol className="flex flex-col">
      {events.map((event, i) => (
        <EventRow key={event.id} event={event} index={i} />
      ))}
    </ol>
  </div>
);

const Events = () => (
  <section
    id="events"
    className="flex scroll-mt-20 flex-col gap-10 py-10 md:gap-12 md:py-16"
  >
    <div className="flex flex-col items-center gap-3 text-center">
      <H2 className="text-balance text-3xl md:text-4xl">Events</H2>
      <Paragraph className="max-w-xl text-pretty">
        From warm-ups to showdowns, there's an event for every kind of tech enthusiast.
      </Paragraph>
    </div>

    <EventGroup id="pre-events" heading="Pre Events" events={PRE_EVENTS} />
    <EventGroup id="main-events" heading="Main Events" events={MAIN_EVENTS} />
  </section>
);

export { Events };