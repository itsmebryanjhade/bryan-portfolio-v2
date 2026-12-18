import Link from "next/link";
import { StatusDot } from "@/components/ui/status-dot";
import { WaveField } from "./wave-field";

const link = "underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-current";
const SANX = "https://www.sanx.dev";
const FLYRANK = "https://www.linkedin.com/company/flyrank/posts/?feedView=all";

/**
 * What Bryan is doing right now: a short line on the left and his two roles on the right, over soft
 * light that flows in waves, reacts to the pointer and melts into the page. Viewfinder corners frame it
 * and the cursor turns to a crosshair over it, a hint that the light can be moved.
 */
const CORNER = "pointer-events-none absolute h-2.5 w-2.5 border-fg/30";
export function NowStrip() {
  return (
    <nav aria-label="Right now" data-wave-host className="relative isolate cursor-crosshair">
      <span aria-hidden="true" className={`${CORNER} left-0 top-0 border-l border-t`} />
      <span aria-hidden="true" className={`${CORNER} right-0 top-0 border-r border-t`} />
      <span aria-hidden="true" className={`${CORNER} bottom-0 left-0 border-b border-l`} />
      <span aria-hidden="true" className={`${CORNER} bottom-0 right-0 border-b border-r`} />
      {/* The light fills the card top to bottom and runs behind the words too, then drifts a touch past
          the corners and fades out softly, so it never looks boxed in. */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 [mask-image:radial-gradient(ellipse_55%_58%_at_50%_50%,#000_45%,transparent_100%)]"
      >
        {/* The page grain, masked into the light only: specks knock out up to 35% of it, the dark stays clean. */}
        <WaveField className="absolute inset-0 h-full w-full opacity-40 blur-[6px] [mask-image:var(--noise),linear-gradient(rgb(0_0_0/0.65),rgb(0_0_0/0.65))] sm:opacity-75" />
      </div>

      <div className="flex flex-col gap-5 px-5 py-7 sm:min-h-[150px] sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <p className="m-0 text-[20px] leading-[1.2] tracking-[-0.02em] text-fg sm:text-[24px]">
          <span className="mb-2 flex items-center gap-1.5 font-mono text-[10px] italic uppercase tracking-[0.12em] text-muted">
            {/* Breathes with the waves (the WaveField sets --breath), so the dot and the light share one heartbeat. */}
            <span
              className="inline-flex rounded-full"
              style={{ opacity: "calc(0.55 + var(--breath, 1) * 0.45)", boxShadow: "0 0 calc(var(--breath, 0) * 8px) var(--color-status)" }}
            >
              <StatusDot />
            </span>
            [Right now]
          </span>
          Building{" "}
          <a href={SANX} target="_blank" rel="noreferrer" className={`italic ${link}`}>
            SanX Academy<span className="sr-only"> (opens in a new tab)</span>
          </a>
          ,<br />
          <span className="text-muted">
            learning{" "}
            <Link href="/stack" className={`${link} hover:text-fg`}>
              backend AI
            </Link>{" "}
            at{" "}
            <a href={FLYRANK} target="_blank" rel="noreferrer" className={`italic text-fg ${link}`}>
              FlyRank<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </span>
        </p>
        {/* Sits in the opposite corner, so the eye reads the sentence first and crosses the light to the roles. */}
        <p className="m-0 shrink-0 self-start font-mono sm:self-end text-[10px] uppercase leading-relaxed tracking-[0.12em] text-fg/80 sm:text-right">
          <span className="block italic text-muted">[Role]</span>
          <a href={`${SANX}/about`} target="_blank" rel="noreferrer" className="block transition-colors duration-150 hover:text-fg">
            UI/UX · SanX ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={FLYRANK} target="_blank" rel="noreferrer" className="block transition-colors duration-150 hover:text-fg">
            AI Engineering Intern · FlyRank ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </nav>
  );
}
