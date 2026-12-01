import { Part } from "./part";

/** Halalan's story, in the same side-labelled layout as the rest of the project page. */
export function HalalanCaseStudy() {
  return (
    <Part id="halalan-story-title" title="The story">
      <p className="text-[15px] leading-7 text-muted">
        Our student council used to vote through Google Forms and then tally the results by hand. We had a computer
        lab, so as a council officer I built a voting system we could run there instead: each student is checked
        against the voter list, then gets a digital ballot.
      </p>
      <p className="mt-3 text-[15px] leading-7 text-muted">
        One of the hardest parts was compiling the names of more than 800 students into the system. On election day I
        monitored it live as they voted, and we finished the election with no system errors or crashes.
      </p>
    </Part>
  );
}
