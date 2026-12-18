import type { Streaks } from "@/lib/github";
import { ManilaStatus } from "./manila-status";

const GITHUB = "https://github.com/itsmebryanjhade";

export type Activity = Streaks & { total: number };

/**
 * The hero portrait's [GitHub] tag: Bryan's yearly GitHub contributions, linking to the profile. A streak only
 * shows once it is a week or longer, since a short one reads as weak. Falls back to the Manila clock
 * without data.
 */
export function StreakStatus({ activity }: { activity: Activity | null }) {
  if (!activity) return <ManilaStatus />;
  const streak = activity.current >= 7 ? `${activity.current}-day streak` : null;
  const total = `${activity.total.toLocaleString("en-US")} contributions this year`;
  const shown = streak ? `${streak} · ${activity.total.toLocaleString("en-US")}` : `${activity.total.toLocaleString("en-US")} contributions`;
  return (
    <a
      href={GITHUB}
      target="_blank"
      rel="noreferrer"
      aria-label={`GitHub: ${streak ? `${streak}, ` : ""}${total} (opens in a new tab)`}
      className="inline-flex min-h-4 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-fg/80 transition-colors duration-150 hover:text-fg"
    >
      <span className="italic text-muted">[GitHub]</span>
      <span className="tabular-nums">{shown}</span>
    </a>
  );
}
