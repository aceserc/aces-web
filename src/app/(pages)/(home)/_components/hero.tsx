import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Mail,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";
import { CountUp } from "@/components/motion/count-up";
import { Avatar } from "@/components/ui/avatar";
import { getCollection } from "@/db";
import type { Committee } from "@/db/types";
import { HeroVisual } from "./hero-visual";

const REGISTER_URL =
  "https://www.facebook.com/photo?fbid=1170921231880471&set=a.399023259070276";

const FULL_NAME = "Association of Computer Engineering Students";

const STATS = [
  { label: "Members", value: 800 },
  { label: "Events / year", value: 30 },
  { label: "Partners", value: 40 },
] as const;

const TECHFEST_URL = "https://techfest-aces.vercel.app/";
const GITHUB_URL = "https://github.com/aceserc";
const EMAIL_URL = "mailto:aces@ioepc.edu.np";

const GithubIcon = ({
  className,
}: {
  className?: string;
  strokeWidth?: number;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

type QuickLink = {
  label: string;
  href: string;
  /** Opens in a new tab (web links only, not mailto) */
  external?: boolean;
} & (
  | { icon: ComponentType<{ className?: string; strokeWidth?: number }> }
  | { image: string }
);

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

const OFFERINGS = [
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
] as const;

type CommitteeWithAvatar = Committee & { avatar: string };

const getCommittee = (): CommitteeWithAvatar[] =>
  ((getCollection("committee") as Committee[] | undefined) ?? [])
    .filter((member): member is CommitteeWithAvatar => Boolean(member.avatar))
    .sort(
      (a, b) =>
        (Number(b.committee) || 0) - (Number(a.committee) || 0) ||
        (Number(a.weight) || 0) - (Number(b.weight) || 0),
    )
    .slice(0, 4);

const cell = "rounded-xl border border-border bg-card";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const button = `group order-2 col-span-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-200 ${focusRing} active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none lg:order-none lg:col-span-2`;

const arrow =
  "size-4 transition-transform duration-200 motion-reduce:transform-none motion-reduce:transition-none";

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
            className={`${cell} relative order-1 col-span-12 flex min-h-[460px] flex-col justify-between gap-10 overflow-hidden p-6 sm:p-8 lg:order-none lg:col-span-8 lg:min-h-[max(440px,calc(100svh-19rem))] lg:p-10`}
          >
            <HeroVisual />
            <p className="relative z-10 max-w-[38%] text-balance text-sm font-medium leading-snug tracking-tight text-muted-foreground sm:max-w-[46%] sm:text-base">
              {FULL_NAME}
            </p>

            <h1
              id="hero-heading"
              className="relative z-10 max-w-4xl text-balance font-body text-[clamp(2.5rem,6vw+0.5rem,4.75rem)] font-extrabold leading-[0.95] tracking-tighter"
            >
              Transform Your Tech Journey with{" "}
              <span className="text-primary">ACES</span>
            </h1>
          </div>

          {/* Right column */}
          <div className="order-4 col-span-12 flex flex-col gap-2 lg:order-none lg:col-span-4">
            <nav aria-label="Quick links" className="grid grid-cols-3 gap-2">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`${cell} group flex h-14 items-center justify-center gap-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/50 hover:bg-muted ${focusRing}`}
                >
                  {"image" in item ? (
                    <span
                      aria-hidden="true"
                      className="block size-7 shrink-0 bg-foreground transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none"
                      style={{
                        maskImage: `url(${item.image})`,
                        WebkitMaskImage: `url(${item.image})`,
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                        maskPosition: "center",
                        WebkitMaskPosition: "center",
                      }}
                    />
                  ) : (
                    <item.icon
                      className="size-[18px] shrink-0 text-foreground transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none"
                      strokeWidth={1.75}
                    />
                  )}
                  {item.label}
                  {item.external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </Link>
              ))}
            </nav>

            <div
              className={`${cell} flex flex-1 flex-col justify-between gap-8 p-5 sm:p-6`}
            >
              {committee.length > 0 ? (
                <Link
                  href="/committee"
                  className={`group flex items-center gap-3 self-start rounded-md text-base font-medium text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                >
                  <span className="flex" aria-hidden="true">
                    {committee.map((member) => (
                      <Avatar
                        key={member.id}
                        src={member.avatar}
                        alt=""
                        size="sm"
                        className="-ml-2 size-9 shrink-0 border-2 border-card first:ml-0"
                      />
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    Meet the committee
                    <ArrowRight
                      aria-hidden="true"
                      className={`${arrow} group-hover:translate-x-0.5`}
                    />
                  </span>
                </Link>
              ) : (
                <span />
              )}

              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-3.5">
                  {OFFERINGS.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex items-center gap-3.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border text-primary">
                        <Icon
                          className="size-[18px]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="flex flex-col text-sm leading-snug text-muted-foreground">
                        <span className="font-medium text-foreground">
                          {title}
                        </span>
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>

                <hr className="border-t border-border" />

                <p className="text-balance text-lg leading-snug tracking-tight text-muted-foreground sm:text-xl">
                  Bridging the gap between{" "}
                  <strong className="font-medium text-foreground">
                    academic learning
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-foreground">
                    professional excellence
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <dl
            className={`${cell} order-3 col-span-12 flex items-center divide-x divide-border py-3 lg:order-none lg:col-span-8 lg:h-12 lg:py-0`}
          >
            {STATS.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-1 flex-row-reverse items-baseline justify-center gap-1.5 px-2"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {label}
                </dt>
                <dd className="font-body text-lg font-bold tabular-nums leading-none">
                  <CountUp to={value} suffix="+" delay={0.55} />
                </dd>
              </div>
            ))}
          </dl>

          {/* CTAs */}
          <Link
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30`}
          >
            Register now
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight
              aria-hidden="true"
              className={`${arrow} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
            />
          </Link>
          <Link
            href="/about"
            className={`${button} border border-border bg-card text-foreground hover:border-primary/50 hover:bg-muted`}
          >
            Find out more
            <ArrowRight
              aria-hidden="true"
              className={`${arrow} group-hover:translate-x-0.5`}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export { Hero };