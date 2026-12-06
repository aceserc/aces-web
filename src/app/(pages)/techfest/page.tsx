import type { Metadata } from "next";
import { Cta } from "./_components/cta";
import { Events } from "./_components/events";
import { Hero } from "./_components/hero";
// import { Sponsors } from "./_components/sponsors";

const TechfestPage = () => {
  return (
    <div className="container flex flex-col">
      <Hero />
      {/* <Sponsors /> */}
      <Events />
      <Cta />
    </div>
  );
};

export default TechfestPage;

export const metadata: Metadata = {
  title: "Techfest | ACES",
  description:
    "Where tech enthusiasts compete, create, and connect in events like Hackathons, UI/UX Showdowns, and more.",
};
