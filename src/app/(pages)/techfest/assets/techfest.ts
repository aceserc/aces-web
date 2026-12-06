import type { StaticImageData } from "next/image";
import { EVENTS } from "./events";

export const TECHFEST_URL = "https://techfest-aces.vercel.app/";

const SPONSOR_IMAGE = "/techfest/sponsor-placeholder.svg";

export const TECHFEST_HERO = {
  title: "Techfest",
  subtitle:
    "Where tech enthusiasts compete, create, and connect in events like Hackathons, UI/UX Showdowns, and more. Experience the future of innovation!",
  ctaLabel: "Explore More",
};

export type TechfestEvent = {
  id: string;
  title: string;
  tags: string[];
  image: StaticImageData | string;
  description: string;
};

export const PRE_EVENTS: TechfestEvent[] = [
  {
    id: "ai-art-competition",
    title: "AI Art Competition",
    tags: ["Tech", "Art", "AI"],
    image: EVENTS.aiArt,
    description:
      "The AI Art Competition is an exciting event that challenges participants to create stunning artworks using cutting-edge AI tools. This competition merges creativity and technology, encouraging artists to explore innovative methods of expression.",
  },
  {
    id: "brain-storming-quiz",
    title: "Brain Storming Quiz",
    tags: ["Tech", "Quiz"],
    image: EVENTS.brainStorming,
    description:
      "The Brain Storming Quiz is a week-long event designed to challenge participants to brainstorm creative solutions to engaging questions related to tech and engineering. This interactive competition encourages critical thinking and innovation while fostering collaboration among participants.",
  },
  {
    id: "learning-challenge",
    title: "Learning Challenge",
    tags: ["Tech", "Learn", "Grow"],
    image: EVENTS.learningChallenge,
    description:
      "The Learning Challenge is an engaging event where participants tackle new skills and knowledge through a series of interactive tasks and activities. This challenge promotes hands-on learning and encourages participants to step outside their comfort zones.",
  },
  {
    id: "hack-a-meme",
    title: "Hack-a-Meme",
    tags: ["Tech", "Fun", "Online"],
    image: EVENTS.hackAMeme,
    description:
      "The Hack-a-Meme is a lighthearted yet creative online competition organized by EXCESS, inviting participants to showcase their humor, wit, and understanding of technology through memes. No registration is needed — just create, post, and tag to participate!",
  },
  {
    id: "webinars",
    title: "Webinars",
    tags: ["Tech", "Learn", "Grow"],
    image: EVENTS.webinars,
    description:
      "The Webinar is an online session featuring expert discussions and insights on a specific topic. This event aims to enlighten participants with valuable knowledge from industry leaders, fostering a dynamic learning environment.",
  },
  {
    id: "workshop",
    title: "Workshop",
    tags: ["Tech", "Learn", "Grow"],
    image: EVENTS.workshop,
    description:
      "The Workshop is a hands-on experience where participants gain practical skills and knowledge in a specific topic through interactive sessions. This event focuses on learning by doing, giving attendees a chance to deepen their expertise.",
  },
];

export const MAIN_EVENTS: TechfestEvent[] = [
  {
    id: "software-hackathon",
    title: "Software Hackathon",
    tags: ["Code", "Create", "Innovate"],
    image: EVENTS.hackathon,
    description:
      "The Hackathon is an intense event where teams collaborate to develop innovative software solutions within a limited time frame. Participants will brainstorm, design, and build functional prototypes, focusing on creativity, technical expertise, and practical problem-solving.",
  },
  {
    id: "google-maestro",
    title: "Google Maestro",
    tags: ["Search Smarter"],
    image: EVENTS.googleMaestro,
    description:
      "Google Maestro is a fun event where participants compete by using their search skills to solve challenges quickly and accurately. This engaging competition tests research ability, creativity, and speed, making it both entertaining and educational.",
  },
  {
    id: "intern-fest",
    title: "Intern Fest",
    tags: ["Opportunity Awaits You"],
    image: EVENTS.internFest,
    description:
      "Internfest is a dynamic event that connects students with internship and networking opportunities by bringing together companies and industry professionals. Students can explore internships, build professional connections, and develop career skills through direct engagement with employers.",
  },
  {
    id: "ui-ux-competition",
    title: "UI/UX Competition",
    tags: ["Build Better Experiences"],
    image: EVENTS.uiuxCompetition,
    description:
      "The UI/UX Competition is a creative showdown where designers craft intuitive and engaging digital experiences. This competition challenges participants to innovate and design seamless user interfaces that enhance user interaction and satisfaction.",
  },
  {
    id: "datathon",
    title: "Datathon",
    tags: ["Opportunity Awaits You"],
    image: EVENTS.datathon,
    description:
      "The Datathon is a data-driven competition where participants analyze large datasets and train machine learning models to solve real-world problems. This event challenges teams to develop, optimize, and present their models, showcasing their data science and machine learning expertise.",
  },
  {
    id: "capture-the-flag",
    title: "Capture The Flag",
    tags: ["Try", "Catch", "Win"],
    image: EVENTS.ctf,
    description:
      "Capture the Flag is a cybersecurity challenge where participants search for hidden flags to test their hacking skills. This competitive event encourages players to employ various techniques and strategies to uncover vulnerabilities and demonstrate their cybersecurity expertise.",
  },
  {
    id: "ar-bug-hunt",
    title: "AR Bug Hunt",
    tags: ["Code", "Create", "Innovate"],
    image: EVENTS.arBugHunt,
    description:
      "The AR Bug Hunt is an exciting event that takes place around the college, guided by hints. Participants will explore the campus, uncovering hidden bugs through augmented reality for a thrilling and interactive experience!",
  },
  {
    id: "game-fest",
    title: "Game Fest",
    tags: ["Unleash your gaming skills!"],
    image: EVENTS.gameFest,
    description:
      "Game Fest is a series of competitive gaming tournaments featuring various games. Participants will compete against each other, showcasing their skills and strategies in an engaging and lively environment.",
  },
];

export type TechfestSponsor = {
  name: string;
  type: string;
  image: string;
  url?: string;
  wide?: boolean;
};

export const SPONSOR_GROUPS: {
  id: "title" | "event";
  heading: string;
  sponsors: TechfestSponsor[];
}[] = [
  {
    id: "title",
    heading: "Title Sponsor",
    sponsors: [
      {
        name: "Title Sponsor Co.",
        type: "Title Sponsor",
        image: SPONSOR_IMAGE,
        url: "https://example.com",
      },
    ],
  },
  {
    id: "event",
    heading: "Event Sponsors",
    sponsors: [
      {
        name: "Event Sponsor One",
        type: "Event Sponsor",
        image: SPONSOR_IMAGE,
        url: "https://example.com",
      },
      {
        name: "Event Sponsor Two",
        type: "Event Sponsor",
        image: SPONSOR_IMAGE,
        url: "https://example.com",
      },
      {
        name: "Event Sponsor Three",
        type: "Event Sponsor",
        image: SPONSOR_IMAGE,
        // no url: renders as a plain card
      },
      {
        name: "Powered By Partner",
        type: "Powered By",
        image: SPONSOR_IMAGE,
        url: "https://example.com",
      },
      {
        name: "Co-Sponsor One",
        type: "Co-Sponsor",
        image: SPONSOR_IMAGE,
        url: "https://example.com",
      },
      {
        name: "Co-Sponsor With A Much Longer Organization Name",
        type: "Co-Sponsor",
        image: SPONSOR_IMAGE,
        url: "https://example.com",
        wide: true,
      },
    ],
  },
];