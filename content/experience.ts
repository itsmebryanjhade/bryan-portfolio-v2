/** Roles shown on the home page, newest first. */
export type Experience = {
  role: string;
  org: string;
  period: string;
  /** A role still going on: marked with a small live dot by its date. */
  now?: boolean;
  /** e.g. "Remote", shown after the org. */
  place?: string;
  /** The org's own page; the org name links to it. */
  orgHref?: string;
  /** A case study that backs the role, linked at the end of its opened points. */
  caseStudy?: string;
  /** Shown when the row is opened. */
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Engineering Intern",
    org: "FlyRank AI",
    orgHref: "https://www.linkedin.com/company/flyrank/posts/?feedView=all",
    period: "Dec 2026 – Now",
    now: true,
    place: "Remote",
    points: ["Joined the AI engineering team as an intern, learning to build backend AI systems."],
  },
  {
    role: "Frontend Engineer / UI/UX Designer",
    org: "SanX",
    orgHref: "https://www.sanx.dev",
    period: "Aug 2026 – Now",
    now: true,
    points: [
      "Design user interfaces and build responsive front ends for client projects: business websites, internal management systems and mobile apps.",
      "Turn client goals into clean, usable screens, with a focus on clear structure and a good user experience.",
      "Work in a three-person, family-led team in Isabela, alongside a full-stack lead and a principal-engineer mentor.",
      "Use AI-assisted development workflows to deliver faster without trading away quality.",
    ],
  },
  {
    role: "Solo builder, first hackathon",
    org: "Build-Off Hackathon, Business Edition",
    period: "2026",
    caseStudy: "/projects/pondopath",
    points: [
      "Joined my first hackathon as a first-year student, to learn how these events work from the inside.",
      "Built my submission, PondoPath, on my own while most competitors worked in teams.",
      "PondoPath turns unpaid invoices, payment promises and upcoming expenses into one 30-day cash plan for small Philippine B2B teams.",
      "Presented and demoed it in the final round to business owners and fellow builders, followed by a five-minute Q&A.",
    ],
  },
  {
    role: "Council officer, election system",
    org: "OSC Halalan",
    period: "2025",
    caseStudy: "/projects/osc-halalan-2026",
    points: [
      "As a student council officer, designed and built the web voting system for my school's student election, replacing a Google Forms vote and manual tally.",
      "The system handled the whole flow: student voter verification first, then the digital ballot.",
      "Monitored it live on election day as more than 800 students voted in the school computer lab, with no system errors or crashes.",
    ],
  },
];
