import Image from "next/image";

const HeroVisual = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute top-2 right-1 z-0 isolate w-[66%] max-w-[360px] sm:top-3 sm:right-6 sm:w-[56%] sm:max-w-[400px] lg:max-w-[430px]"
  >
    <div className="absolute -inset-[10%] -z-10 bg-primary/10 [mask-image:radial-gradient(closest-side,black,transparent)] sm:-inset-[15%] sm:bg-primary/15 dark:bg-primary/20 dark:sm:bg-primary/25" />

    <div className="motion-safe:animate-[hero-float_8s_ease-in-out_infinite]">
      <Image
        src="/hero-image.png"
        alt=""
        width={600}
        height={600}
        priority
        sizes="(min-width: 1024px) 430px, 66vw"
        className="h-auto w-full object-contain drop-shadow-lg sm:[mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
      />
    </div>
  </div>
);

export { HeroVisual };