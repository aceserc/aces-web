export const EVENTS = {
  aiArt: "/techfest/events/ai-art.png",
  arBugHunt: "/techfest/events/ar-bug-hunt.png",
  datathon: "/techfest/events/datathon.png",
  gameFest: "/techfest/events/gamefest.png",
  googleMaestro: "/techfest/events/googlemaestro.png",
  hackAMeme: "/techfest/events/hack-a-meme.png",
  hackathon: "/techfest/events/hackathon.png",
  internFest: "/techfest/events/internfest.png",
  learningChallenge: "/techfest/events/learning-challenge.png",
  uiuxCompetition: "/techfest/events/uiux-competition.png",
  webinars: "/techfest/events/webinars.png",
  workshop: "/techfest/events/workshop.png",
  brainStorming: "/techfest/events/brainstorming.png",
  ctf: "/techfest/events/capture-the-flag.png",
} as const;

export type EventName = keyof typeof EVENTS;