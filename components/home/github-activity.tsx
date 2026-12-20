import { fetchContributions } from "@/lib/github";

const GITHUB = "https://github.com/itsmebryanjhade";
/** Coding in earnest began with college; the odd days before it are left off the home page. */
const SINCE = "2026-07-01";
// Level 0 uses the visible `hover` token; levels 1-4 scale `fg` opacity.
const LEVEL_FILL = ["fill-hover", "fill-fg/20", "fill-fg/40", "fill-fg/65", "fill-fg/95"];

// One day: a 7-unit rounded square, 3 units apart (about the old 3px gap on a laptop-width card).
const SIZE = 7;
const GAP = 3;
const STEP = SIZE + GAP;
const R = 1.6;
const SIDE = SIZE - 2 * R;
function cell(x: number, y: number) {
  return `M${x + R} ${y}h${SIDE}a${R} ${R} 0 0 1 ${R} ${R}v${SIDE}a${R} ${R} 0 0 1 -${R} ${R}h-${SIDE}a${R} ${R} 0 0 1 -${R} -${R}v-${SIDE}a${R} ${R} 0 0 1 ${R} -${R}z`;
}

export async function GithubActivity() {
  const data = await fetchContributions();

  if (!data) {
    return (
      <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-block rounded-card border border-border bg-card px-4 py-3 text-sm text-muted transition-colors duration-150 hover:border-border-hover hover:text-fg">
        View activity on GitHub<span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  // Rows are weekdays (Sunday first); pad so the first day lands on its weekday row.
  const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();
  const all = data.days;
  const lead = all[0] ? weekday(all[0].date) : 0;
  const allWeeks = Math.ceil((lead + all.length) / 7);
  // Start at the week of the first contribution since SINCE (or the first at all, if none since).
  const sinceActive = all.findIndex((d) => d.level > 0 && d.date >= SINCE);
  const firstActive = sinceActive >= 0 ? sinceActive : all.findIndex((d) => d.level > 0);
  const days = firstActive > 0 ? all.slice(Math.max(0, Math.floor((lead + firstActive) / 7) * 7 - lead)) : all;
  const first = days[0] ? weekday(days[0].date) : 0;
  // The year is drawn as one SVG with a single shape per level (each day a small rounded square in it),
  // not 365 boxes: far less for a phone to build and lay out when the home page opens.
  const shapes: string[] = ["", "", "", "", ""];
  days.forEach((d, i) => {
    const slot = first + i;
    shapes[d.level] += cell(Math.floor(slot / 7) * STEP, (slot % 7) * STEP);
  });
  // The rest of the year stays on the grid as empty outlined slots: days still to come.
  let future = "";
  for (let slot = first + days.length; slot < allWeeks * 7; slot++) future += cell(Math.floor(slot / 7) * STEP, (slot % 7) * STEP);
  // Since college: a humble caption. Otherwise, the month the grid starts.
  const caption =
    sinceActive >= 0
      ? "Learning as I go"
      : days[0]
        ? `Since ${new Date(`${days[0].date}T00:00:00Z`).toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}`
        : "";
  const width = allWeeks * STEP - GAP;
  const height = 7 * STEP - GAP;

  const total = `${data.total.toLocaleString("en-US")} ${data.total === 1 ? "contribution" : "contributions"} in the last year`;

  return (
    <div className="min-w-0 rounded-card border border-border bg-card p-4">
        <p className="sr-only">{total}</p>

        <div aria-hidden="true">
          <svg data-testid="contrib-grid" viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full">
            {shapes.map((d, level) =>
              d ? <path key={level} data-level={level} d={d} className={LEVEL_FILL[level]} /> : null,
            )}
            {future && <path data-future="" d={future} className="fill-none stroke-fg/15" strokeWidth={0.6} />}
          </svg>
      </div>
        <div className="mt-3 flex justify-between gap-4 mono-label text-faint">
          <span>{caption}</span>
          {future && <span>Still building →</span>}
        </div>
    </div>
  );
}
