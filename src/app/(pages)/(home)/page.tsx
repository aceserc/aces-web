import { Testimonials } from "@/components/common/testimonails";
import { About } from "./_components/about";
import { Hero } from "./_components/hero";
import { Sponsors } from "./_components/sponsors";
import { HomeReveal } from "./motion/hero-reveal-motion";

const Home = () => {
  return (
    <div className="flex flex-col">
      <HomeReveal />
      <div className="flex flex-col gap-10 xl:gap-14">
        <Hero />
        <Sponsors />
      </div>

      <div className="flex flex-col lg:px-15 xl:px-20">
        <About />
        <Testimonials />
      </div>
    </div>
  );
};

export default Home;
