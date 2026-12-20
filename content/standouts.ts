import type { ShelfItem } from "@/components/home/app-shelf";
import { getProject } from "@/lib/content";

/** The three standout projects, shown as posters on the home page and the Projects page. */
export const standouts: ShelfItem[] = [
  {
    project: getProject("omnave")!,
    meta: "Live · AI study app",
    blurb: "Turns your notes and PDFs into flashcards and quizzes, then keeps you reviewing until it sticks.",
    rgb: [138, 85, 214],
    poster: { kind: "serif", text: "Omnave", note: "AI study app, live.", tone: "#d8d8d8" },
    logo: "/images/logos/omnave.png",
    actions: [{ kind: "web", href: getProject("omnave")!.href! }, { kind: "case", href: "/projects/omnave" }],
  },
  {
    project: getProject("pondopath")!,
    meta: "Live · Hackathon final round",
    blurb: "A 30-day cash plan for small Philippine B2B teams.",
    rgb: [47, 160, 110],
    poster: { kind: "number", text: "30", note: "days to a cash plan.", tone: "#bdbdbd" },
    logo: "/images/logos/pondopath-mark.png",
    actions: [{ kind: "web", href: getProject("pondopath")!.href! }, { kind: "case", href: "/projects/pondopath" }],
  },
  {
    project: getProject("osc-halalan-2026")!,
    meta: "Case study · 800+ voters",
    blurb: "The voting system I built for my school council's election, used by 800+ students.",
    rgb: [70, 100, 220],
    poster: { kind: "number", text: "800+", note: "voters. one school election.", tone: "#8f8f8f" },
    logo: "halalan",
    actions: [{ kind: "case", href: "/projects/osc-halalan-2026" }],
  },
];

const tapik: ShelfItem = {
  project: getProject("tapik")!,
  meta: "Live · Team hackathon",
  blurb: "A daily check-in for people who live alone. One tap a day; if you go quiet, the people nearest you find out.",
  rgb: [20, 170, 175],
  poster: { kind: "side", text: "Tapik", note: "one tap a day.", tone: "#454545", dark: true },
  logo: "/images/logos/tapik.png",
  actions: [{ kind: "web", href: getProject("tapik")!.href! }, { kind: "case", href: "/projects/tapik" }],
};

/** Home page deck: the standouts plus Tapik, whose card the Projects page shows under Team builds instead. */
export const homeCards: ShelfItem[] = [standouts[0], standouts[1], tapik, standouts[2]];
