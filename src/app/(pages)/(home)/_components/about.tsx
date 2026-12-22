import { SectionHeader, Stagger, StaggerItem } from "@/components/common/section";
import { WHAT_WE_DO } from "@/constants/about";

const About = () => {
  return (
    <section
      id="about"
      className="container flex flex-col items-center justify-center gap-3 py-16 sm:py-24"
    >
      <SectionHeader
        eyebrow="About"
        title="What we do"
        description="At ACES, IOE Purwanchal Campus, Dharan, we provide training, organize competitions, host podcasts, and conduct an annual Techfest to support the development of Computer Engineering students."
      />

      <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {WHAT_WE_DO.map((entry) => (
          <StaggerItem key={entry.title} className="h-full">
            <div className="group flex h-full flex-col items-start rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40">
              <span className="mb-5 grid size-10 place-items-center rounded-lg border border-border text-primary transition-colors duration-300 group-hover:border-primary/40">
                <entry.icon
                  className="size-[18px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mb-2 text-base font-semibold">{entry.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {entry.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
};

export { About };