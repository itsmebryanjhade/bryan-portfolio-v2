/** Roles shown on the home page, newest first. */
export type Experience = {
  role: string;
  org: string;
  period: string;
  /** Shown when the row is opened. */
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Frontend Developer / UI Designer",
    org: "SanX",
    period: "Aug 2026 – Now",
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
    points: [
      "As a student council officer, designed and built the web voting system for my school's student election, replacing a Google Forms vote and manual tally.",
      "The system handled the whole flow: student voter verification first, then the digital ballot.",
      "Monitored it live on election day as more than 800 students voted in the school computer lab, with no system errors or crashes.",
    ],
  },
];
