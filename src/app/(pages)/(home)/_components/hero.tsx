import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Mail,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { H1, Paragraph } from "@/components/ui/typography";
import { getCollection } from "@/db";
import type { Committee } from "@/db/types";
import { cn } from "@/lib/utils";
import {
  arrow,
  cell,
  type CommitteeWithAvatar,
  CommitteeLink,
  ctaButton,
  GithubIcon,
  Offering,
  type OfferingItem,
  type QuickLink,
  QuickLinkCard,
  Stat,
  type StatItem,
} from "./hero-static";
import { HeroVisual } from "./hero-visual";

const REGISTER_URL =
  "https://www.facebook.com/photo?fbid=1170921231880471&set=a.399023259070276";
const TECHFEST_URL = "https://techfest-aces.vercel.app/";
const GITHUB_URL = "https://github.com/aceserc";
const EMAIL_URL = "mailto:aces@ioepc.edu.np";

const FULL_NAME = "Association of Computer Engineering Students";

const STATS: readonly StatItem[] = [
  { label: "Members", value: 800 },
  { label: "Events / year", value: 30 },
  { label: "Partners", value: 40 },
];

const OFFERINGS: readonly OfferingItem[] = [
  {
    icon: Trophy,
    title: "Tech fests",
    text: "Competitions, demos and showcases for students.",
  },
  {
    icon: GraduationCap,
    title: "Workshops",
    text: "Hands-on sessions to learn real skills.",
  },
];

const QUICK_LINKS: readonly QuickLink[] = [
  // Logo file: put techfest-logo.png in your /public folder
  {
    image: "/techfest-logo.png",
    label: "Techfest",
    href: TECHFEST_URL,
    external: true,
  },
  { icon: GithubIcon, label: "GitHub", href: GITHUB_URL, external: true },
  { icon: Mail, label: "Email", href: EMAIL_URL },
];

const getCommittee = (): CommitteeWithAvatar[] =>
  ((getCollection("committee") as Committee[] | undefined) ?? [])
    .filter((member): member is CommitteeWithAvatar => Boolean(member.avatar))
    .sort(
      (a, b) =>
        (Number(b.committee) || 0) - (Number(a.committee) || 0) ||
        (Number(a.weight) || 0) - (Number(b.weight) || 0),
    )
    .slice(0, 4);


const Hero = () => {
  const committee = getCommittee();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <div className="container py-3 lg:py-4">
        <div className="grid grid-cols-12 gap-2">
          {/* Main card */}
          <div
            className={cn(
              cell,
              "relative order-1 col-span-12 flex min-h-[420px] flex-col justify-between gap-10 overflow-hidden p-5 sm:min-h-[460px] sm:p-8 lg:order-none lg:col-span-8 lg:min-h-[max(440px,calc(100svh-19rem))] lg:p-10",
            )}
          >
            <HeroVisual />
            <Paragraph className="relative z-10 max-w-[38%] text-balance text-sm font-medium leading-snug tracking-tight sm:max-w-[46%] sm:text-base">
              {FULL_NAME}
            </Paragraph>

            {/* font-body keeps the current look; remove it to use Unbounded (font-heading) */}
            <H1
              id="hero-heading"
              className="relative z-10 max-w-4xl text-balance font-body text-[clamp(2.25rem,6vw+0.5rem,4.75rem)] font-extrabold leading-[0.95] tracking-tighter"
            >
              Transform Your Tech Journey with{" "}
              <span className="text-primary">ACES</span>
            </H1>
          </div>

          {/* Right column */}
          <div className="order-4 col-span-12 flex flex-col gap-2 lg:order-none lg:col-span-4">
            <nav aria-label="Quick links" className="grid grid-cols-3 gap-2">
              {QUICK_LINKS.map((item) => (
                <QuickLinkCard key={item.label} {...item} />
              ))}
            </nav>

            <div
              className={cn(
                cell,
                "flex flex-1 flex-col justify-between gap-6 p-5 sm:gap-8 sm:p-6",
              )}
            >
              {committee.length > 0 ? (
                <CommitteeLink members={committee} />
              ) : (
                <span />
              )}

              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-3.5">
                  {OFFERINGS.map((offering) => (
                    <Offering key={offering.title} {...offering} />
                  ))}
                </ul>

                <hr className="border-t border-border" />

                <Paragraph className="text-balance text-lg leading-snug tracking-tight sm:text-xl">
                  Bridging the gap between{" "}
                  <strong className="font-medium text-foreground">
                    academic learning
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-foreground">
                    professional excellence
                  </strong>
                  .
                </Paragraph>
              </div>
            </div>
          </div>

          {/* Stats */}
          <dl
            className={cn(
              cell,
              "order-3 col-span-12 flex items-center divide-x divide-border py-3 lg:order-none lg:col-span-8 lg:h-12 lg:py-0",
            )}
          >
            {STATS.map((stat) => (
              <Stat key={stat.label} {...stat} />
            ))}
          </dl>

          {/* CTAs */}
          <Link
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              ctaButton,
              "bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30",
            )}
          >
            Register now
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                arrow,
                "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
              )}
            />
          </Link>
          <Link
            href="/about"
            className={cn(
              ctaButton,
              "border border-border bg-card text-foreground hover:border-primary/50 hover:bg-muted",
            )}
          >
            Find out more
            <ArrowRight
              aria-hidden="true"
              className={cn(arrow, "group-hover:translate-x-0.5")}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export { Hero };