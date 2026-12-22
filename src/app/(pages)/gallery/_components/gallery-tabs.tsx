import { cn } from "@/lib/utils";
import {
  CalendarDays,
  GraduationCap,
  ImageIcon,
  type LucideIcon,
  Presentation,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react";
import { memo } from "react";

const ICON_RULES: [string[], LucideIcon][] = [
  [["apparel", "corporate"], Shirt],
  [["family", "personal"], Users],
  [["school"], GraduationCap],
  [["fashion"], Sparkles],
  [["workshop"], Presentation],
  [["event"], CalendarDays],
];

const getCategoryIcon = (category: string): LucideIcon => {
  const c = category.toLowerCase();
  return (
    ICON_RULES.find(([keys]) => keys.some((k) => c.includes(k)))?.[1] ??
    ImageIcon
  );
};

type TabProps = {
  label: string;
  active: boolean;
  onSelect: (label: string) => void;
};

const Tab = memo(({ label, active, onSelect }: TabProps) => {
  const Icon = getCategoryIcon(label);
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onSelect(label)}
      className={cn(
        "group relative flex shrink-0 cursor-pointer items-center gap-2.5 px-1 pb-4 pt-2 font-body text-sm font-semibold uppercase tracking-wider transition-colors duration-300",
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Icon
        className={cn(
          "size-[18px] transition-all duration-300 group-hover:-translate-y-0.5",
          active
            ? "text-primary"
            : "text-muted-foreground group-hover:text-primary",
        )}
      />
      {label}
      <span
        className={cn(
          "absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-primary transition-transform duration-300 ease-out",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </button>
  );
});
Tab.displayName = "Tab";

type Props = {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
};

const GalleryTabs = ({ categories, activeCategory, onSelect }: Props) => (
  <div className="mb-8 border-b border-border">
    <div className="mx-auto flex w-fit max-w-full gap-6 overflow-x-auto overflow-y-hidden [scrollbar-width:none] md:gap-12 [&::-webkit-scrollbar]:hidden">
      {categories.map((cat) => (
        <Tab
          key={cat}
          label={cat}
          active={activeCategory === cat}
          onSelect={onSelect}
        />
      ))}
    </div>
  </div>
);

export { GalleryTabs };