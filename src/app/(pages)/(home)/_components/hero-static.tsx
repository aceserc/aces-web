import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentType, CSSProperties } from "react";
import { CountUp } from "@/components/motion/count-up";
import { Avatar } from "@/components/ui/avatar";
import { H3, Paragraph } from "@/components/ui/typography";
import type { Committee } from "@/db/types";
import { cn } from "@/lib/utils";

export type CommitteeWithAvatar = Committee & { avatar: string };

export type StatItem = { label: string; value: number };

export type OfferingItem = { icon: LucideIcon; title: string; text: string };

export type QuickLink = {
  label: string;
  href: string;
  external?: boolean;
} & (
  | { icon: ComponentType<{ className?: string; strokeWidth?: number }> }
  | { image: string }
);


export const cell = "rounded-xl border border-border bg-card";

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const reduceMotion =
  "motion-reduce:transform-none motion-reduce:transition-none";

export const arrow = cn("size-4 transition-transform duration-200", reduceMotion);

export const ctaButton = cn(
  "group order-2 col-span-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.98] lg:order-none lg:col-span-2",
  focusRing,
  reduceMotion,
);

const maskStyle = (src: string): CSSProperties => ({
  maskImage: `url(${src})`,
  WebkitMaskImage: `url(${src})`,
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
});


export const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const QuickLinkCard = (item: QuickLink) => {
  const iconMotion = cn(
    "shrink-0 transition-transform duration-200 group-hover:scale-110",
    reduceMotion,
  );

  return (
    <Link
      href={item.href}
      {...(item.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cn(
        cell,
        focusRing,
        "group flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-foreground transition-colors duration-200 hover:border-primary/50 hover:bg-muted active:bg-muted sm:h-14 sm:flex-row sm:gap-2 sm:text-sm",
      )}
    >
      {"image" in item ? (
        <span
          aria-hidden="true"
          className={cn("block size-6 bg-foreground sm:size-7", iconMotion)}
          style={maskStyle(item.image)}
        />
      ) : (
        <item.icon
          className={cn("size-5 text-foreground sm:size-[18px]", iconMotion)}
          strokeWidth={1.75}
        />
      )}
      {item.label}
      {item.external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  );
};

export const CommitteeLink = ({
  members,
}: {
  members: CommitteeWithAvatar[];
}) => (
  <Link
    href="/committee"
    className={cn(
      "group flex items-center gap-3 self-start rounded-md text-base font-medium text-muted-foreground transition-colors hover:text-foreground",
      focusRing,
    )}
  >
    <span className="flex" aria-hidden="true">
      {members.map((member) => (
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
        className={cn(arrow, "group-hover:translate-x-0.5")}
      />
    </span>
  </Link>
);

export const Offering = ({ icon: Icon, title, text }: OfferingItem) => (
  <li className="flex items-center gap-3.5">
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border text-primary">
      <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
    </span>
    <div className="flex min-w-0 flex-col">
      {/* font-body keeps small titles from rendering in wide Unbounded */}
      <H3 className="font-body text-sm font-medium leading-snug tracking-normal text-foreground">
        {title}
      </H3>
      <Paragraph className="text-sm leading-snug">{text}</Paragraph>
    </div>
  </li>
);

export const Stat = ({ label, value }: StatItem) => (
  // phone: number above label, tablet+: number and label side by side
  <div className="flex flex-1 flex-col-reverse items-center gap-0.5 px-2 sm:flex-row-reverse sm:items-baseline sm:justify-center sm:gap-1.5">
    <dt className="text-balance text-center text-xs font-medium leading-tight tracking-wider text-muted-foreground sm:text-base sm:leading-none">
      {label}
    </dt>
    <dd className="font-body text-lg font-bold tabular-nums leading-none">
      <CountUp to={value} suffix="+" delay={0.55} />
    </dd>
  </div>
);