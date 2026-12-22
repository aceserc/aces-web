import Image from "next/image";

const HeroVisual = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute top-1/2 left-1/2 z-0 isolate w-[60%] max-w-[325px] -translate-x-1/2 -translate-y-1/2 sm:top-3 sm:right-6 sm:left-auto sm:w-[50%] sm:max-w-[360px] sm:translate-x-0 sm:translate-y-0 lg:max-w-[390px]"
  >
    <div className="absolute -inset-[10%] -z-10 bg-primary/10 [mask-image:radial-gradient(closest-side,black,transparent)] sm:-inset-[15%] sm:bg-primary/15 dark:bg-primary/20 dark:sm:bg-primary/25" />

    <div className="motion-safe:animate-[hero-float_8s_ease-in-out_infinite]">
      <Image
        src="/hero-image.png"
        alt=""
        width={600}
        height={600}
        priority
        sizes="(min-width: 1024px) 390px, 60vw"
        className="h-auto w-full object-contain drop-shadow-lg sm:[mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
      />
    </div>
  </div>
);

export { HeroVisual };
