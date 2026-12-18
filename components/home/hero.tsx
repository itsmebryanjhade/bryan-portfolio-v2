import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  siClaude,
  siFastapi,
  siGooglegemini,
  siNextdotjs,
  siOpenrouter,
  siPostgresql,
  siPwa,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siV0,
  siVercel,
  siVitest,
  type SimpleIcon,
} from "simple-icons";
import { ResumeButton } from "@/components/ui/resume-button";
import { StreakStatus, type Activity } from "./streak-status";
import { profile } from "@/content/profile";
import { NowStrip } from "./now-strip";
import { StackLogos, type StackGroup } from "./stack-logos";

// Each tool as its logo, or a short wordmark when the icon set has none.
const STACK: { label: string; tools: [SimpleIcon | string, string][] }[] = [
  { label: "Interface", tools: [[siNextdotjs, "Next.js"], [siReact, "React"], [siTypescript, "TypeScript"], [siTailwindcss, "Tailwind CSS"]] },
  { label: "AI models", tools: [[siGooglegemini, "Gemini"], [siClaude, "Claude"], [siOpenrouter, "OpenRouter"]] },
  { label: "Backend", tools: [[siPython, "Python"], [siFastapi, "FastAPI"], [siSupabase, "Supabase"], [siPostgresql, "PostgreSQL"]] },
  { label: "Shipping", tools: [[siVitest, "Vitest"], [siPwa, "PWA"], [siVercel, "Vercel"]] },
  { label: "AI workflow", tools: [["T3", "T3 Code"], [siV0, "v0"]] },
];

const STACK_GROUPS: StackGroup[] = STACK.map((g) => ({
  label: g.label,
  items: g.tools.map(([icon, title]) =>
    typeof icon === "string" ? { slug: title, title, mark: icon } : { slug: icon.slug, title, path: icon.path },
  ),
}));

/**
 * Portrait "stage": a card of grainy light with the black-and-white cut-out figure standing in it.
 * The head breaks out over the top edge; hovering lifts the figure a hair, nothing more.
 */
function Stage({ activity }: { activity: Activity | null }) {
  return (
    <div className="group relative mx-auto h-[300px] w-[250px] sm:mx-0">
      <div className="absolute inset-x-0 bottom-0 top-14 overflow-hidden rounded-[22px] border border-border bg-card">
        {/* The hero's grainy light behind the figure, so the portrait and the right-now waves read as one
            lighting setup. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_38%,color-mix(in_oklab,var(--color-fg)_20%,transparent),transparent_72%)] opacity-80 [mask-image:var(--noise),linear-gradient(rgb(0_0_0/0.65),rgb(0_0_0/0.65))]"
        />
        {/* Light catching the card's top edge, like the lit name. */}
        <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-fg/40 to-transparent" />
        {/* A bare tag like [Role] and [Right now], on a soft scrim so it reads over the sweater. */}
        <span className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-bg/90 via-bg/50 to-transparent px-4 pb-3.5 pt-10">
          <StreakStatus activity={activity} />
        </span>
      </div>
      {/* The figure sits above the card; clip only the sides and bottom so the head can break out. */}
      <div className="absolute inset-0 z-10 [clip-path:inset(-40px_1px_1px_1px_round_0_0_22px_22px)]">
        <Image
          src="/profile-cutout-v2.webp"
          alt="Portrait of Bryan Jhade"
          width={407}
          height={514}
          priority
          // Served as-is: a recompressed, downsized copy looked blurry.
          unoptimized
          className="absolute left-1/2 -top-1 h-[436px] w-auto max-w-none -translate-x-1/2 grayscale brightness-110 contrast-[1.05] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}

/** `activity` is Bryan's GitHub streak and yearly total, fetched by the page; null shows the Manila clock. */
export function Hero({ activity = null }: { activity?: Activity | null }) {
  const given = profile.name.split(" ");
  const surname = given.pop();
  return (
    <section aria-label="Introduction">
      <div className="grid items-center gap-10 sm:grid-cols-[1fr_250px] sm:gap-12">
        <div className="order-2 sm:order-1">
          <h1 className="rise [--d:0] font-sans text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] sm:whitespace-nowrap sm:text-[40px]">
            <span className="name-lit">{given.join(" ")} {surname}</span>
          </h1>
          <p className="rise [--d:1] mt-3 text-[16px] font-medium text-muted">{profile.roleLine}</p>
          {/* A short pitch for first impressions; the full story lives on the About page. */}
          <p className="rise [--d:2] mt-6 max-w-[34rem] text-[15px] leading-7 text-muted">
            {profile.pitch.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <span key={i} className="text-fg">
                  {part.lit}
                </span>
              ),
            )}
          </p>
          <div className="rise [--d:3] mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ResumeButton />
            <Link
              href="/about"
              className="group/more inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-fg"
            >
              More about me
              <ArrowRight
                size={14}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/more:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
        <div className="rise [--d:1] order-1 sm:order-2">
          <Stage activity={activity} />
        </div>
      </div>
      <div className="rise [--d:4]">
        <StackLogos groups={STACK_GROUPS} />
      </div>
      {/* The line opens the right-now card, so the card and its light read as one piece. */}
      <div className="rise [--d:5] mt-8 border-t border-border">
        <NowStrip />
      </div>
    </section>
  );
}
