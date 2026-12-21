import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StatusDot } from "@/components/ui/status-dot";
import type { Project } from "@/content/types";
import { getProjects } from "@/lib/content";
import type { ShelfItem } from "@/components/home/app-shelf";
import { Poster } from "@/components/home/poster";
import { homeCards, standouts } from "@/content/standouts";
import { PAGE_FRAME } from "@/components/ui/page-frame";
import { BackButton } from "@/components/ui/back-button";
import { Morph } from "@/components/ui/morph";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects by Bryan Jhade: web apps, team builds and experiments, with honest notes on what is shipped.",
  alternates: { canonical: "/projects" },
};

const count = (n: number) => String(n).padStart(2, "0");
const isLive = (p: Project) => p.status === "Live" || p.status === "Live beta";
const LINK = "transition-colors duration-150 hover:text-fg";
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
// A different lean for each poster, so the page looks pinned up by hand.
const LEAN = [-4, 3, -2.5, 3.5, -3, 2.5, -2, 3];

/** Detail pages stay in the site; everything else opens the live project in a new tab. */
function ProjectLink({ project, className, children }: { project: Project; className: string; children: React.ReactNode }) {
  if (project.hasDetail) {
    return (
      <Link href={`/projects/${project.slug}`} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={project.href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Status({ project }: { project: Project }) {
  return (
    <span className="inline-flex flex-none items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
      {isLive(project) && <StatusDot />}
      {project.status}
    </span>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-t border-border">
      <ProjectLink project={project} className="group -mx-3 flex items-center gap-4 rounded-[12px] px-3 py-4 transition-colors duration-150 hover:bg-hover/50">
        {/* the app's own screenshot: black and white at rest, colour on hover, like the rest of the site */}
        <Morph name={`project-${project.slug}`}>
          <span className="relative h-12 w-[76px] flex-none overflow-hidden rounded-nav border border-border bg-panel">
            <Image loading="eager" src={project.image} alt={project.imageAlt} fill sizes="76px" className={`object-cover object-top brightness-[.85] grayscale transition-[filter,scale] duration-700 ${ease} group-hover:scale-105 group-hover:brightness-100 group-hover:grayscale-0 motion-reduce:transition-none`} />
          </span>
        </Morph>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className={`inline-block text-base font-medium text-fg/80 transition-[color,translate] duration-500 ${ease} group-hover:translate-x-1 group-hover:text-fg`}>{project.title}</span>
            {project.kind !== "Personal" && <span className="mono-label text-faint">{project.kind}</span>}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-faint">{project.tagline}</span>
        </span>
        <span className="hidden sm:inline-flex">
          <Status project={project} />
        </span>
      </ProjectLink>
    </li>
  );
}

/** A dark banner with the project's poster pinned at the left, poking out over the top edge. On hover the poster straightens, its logo takes colour, the faint black-and-white screenshot behind the text brightens, and a soft light runs once around the border, leaving it lit behind it, and the app's colour glows softly from behind the poster. */
function PosterBanner({ item, n }: { item: ShelfItem; n: number }) {
  const { project, poster } = item;
  const side = poster.kind === "side";
  const web = item.actions.find((a) => a.kind === "web");
  const kase = item.actions.find((a) => a.kind === "case");
  return (
    <div className={`lit group relative isolate mt-8 grid sm:mt-[52px] gap-4 rounded-card border border-border bg-card p-5 sm:min-h-[200px] sm:gap-7 sm:p-6 sm:pl-7 ${side ? "grid-cols-[124px_1fr] sm:grid-cols-[224px_1fr]" : "grid-cols-[100px_1fr] sm:grid-cols-[188px_1fr]"}`}
      style={{ "--glow": `rgb(${item.rgb.join(" ")})` } as React.CSSProperties}
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-card">
        {/* inset from the border, so the edge shine always runs over dark card, not a bright screenshot */}
        <span className="absolute bottom-1.5 right-1.5 top-1.5 w-[58%] overflow-hidden in-data-[theme=light]:w-[40%] rounded-[7px]">
          <Image src={project.image} alt="" fill sizes="420px" className={`object-cover [mask-image:linear-gradient(90deg,transparent,#000_65%)] object-left-top opacity-90 brightness-[.42] grayscale transition-[opacity,filter,scale] duration-1000 ${ease} scale-[1.04] group-hover:scale-100 group-hover:opacity-100 group-hover:brightness-[.7] group-hover:grayscale-[.15] motion-reduce:transition-none in-data-[theme=light]:opacity-20! sm:in-data-[theme=light]:opacity-85! in-data-[theme=light]:brightness-100!`} />
        </span>
        {/* light mode: a stronger wash, so the screenshot fades into the white card instead of showing through the words */}
        <span className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-card)_30%,color-mix(in_oklab,var(--color-card)_75%,transparent)_60%,color-mix(in_oklab,var(--color-card)_35%,transparent))] in-data-[theme=light]:bg-[linear-gradient(90deg,var(--color-card)_56%,color-mix(in_oklab,var(--color-card)_30%,transparent)_76%,transparent)]" />
        {/* the app's own colour, muted toward dark grey, pooling softly up from under the card on hover (as on Home's folder) */}
        <span className="absolute -bottom-16 -left-10 h-[300px] w-[85%] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,color-mix(in_oklab,var(--glow)_45%,#161616)_35%,transparent),transparent_70%)] opacity-0 blur-2xl transition-opacity delay-150 duration-1000 group-hover:opacity-100 motion-reduce:transition-none" />
        {/* grain over the dark fade and glow (smooths their banding, like Home's posters), faded out before the screenshot */}
        <span className="absolute inset-0 opacity-(--grain-panel) [background-image:var(--noise)] [background-size:220px_220px] [mask-image:linear-gradient(90deg,#000_40%,transparent_58%)]" />
      </span>
      <span aria-hidden="true" className="edge-sweep" />
      {/* The whole banner opens the project page; the badges sit above it and open their own links. */}
      <Link href={`/projects/${project.slug}`} aria-label={`${project.title}: project details`} className="absolute inset-0 rounded-card focus-visible:outline-offset-[-3px]" />
      <span aria-hidden="true" className="pointer-events-none relative">
        <span
          style={{ background: poster.tone, rotate: `${LEAN[n % LEAN.length]}deg` }}
          className={`absolute left-0 top-0 overflow-hidden rounded-[10px] shadow-[0_22px_34px_-18px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(255,255,255,0.08)] transition-[rotate,translate,box-shadow] duration-1000 ${ease} group-hover:!rotate-0 group-hover:-translate-y-2 group-hover:shadow-[0_40px_50px_-22px_#000] motion-reduce:transition-none -top-[34px] origin-top-left sm:-top-[52px] sm:scale-100 ${side ? "h-[156px] w-[224px] scale-[0.55] sm:-left-1" : "h-[224px] w-[168px] scale-[0.6]"} ${poster.dark ? "text-[#f1f1f1]" : "text-[#151515]"}`}
        >
          <Poster poster={poster} logo={item.logo} n={n + 1} />
        </span>
      </span>
      <div className="flex flex-col">
        <p className="mono-label flex items-center gap-1.5 text-faint">
          {isLive(project) && <StatusDot />}
          {item.meta}
        </p>
        <h3 className="mt-2 text-[21px] sm:mt-2.5 sm:text-[26px] font-semibold leading-tight tracking-[-0.035em] text-fg">{project.title}</h3>
        <p className="mt-2 max-w-[360px] text-sm leading-6 text-muted">{item.blurb}</p>
        {/* the same mono text links as Home's Selected work; above the banner's own link */}
        <p className="relative z-10 mt-auto flex gap-5 pt-5 mono-label text-fg/80">
          {web && (
            <a href={web.href} target="_blank" rel="noreferrer" className={LINK}>
              Open ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {kase && (
            <Link href={kase.href} className={LINK}>
              {web ? "Case study →" : "Read →"}
            </Link>
          )}
        </p>
      </div>
    </div>
  );
}

/** A titled section: poster banners first, then rows for the projects without a banner. */
function Group({ id, label, start, cards = [], items = [] }: { id: string; label: string; start: number; cards?: ShelfItem[]; items?: Project[] }) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 id={id} className="mono-label text-faint">
          {label}
        </h2>
        <span className="mono-label text-faint">{count(cards.length + items.length)}</span>
      </div>
      {cards.map((item, i) => (
        <PosterBanner key={item.project.slug} item={item} n={start + i} />
      ))}
      {items.length > 0 && (
        <ul className="list-none border-b border-border p-0">
          {items.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default function ProjectsPage() {
  const carded = new Set(homeCards.map((c) => c.project.slug));
  const rest = getProjects().filter((p) => !carded.has(p.slug));
  const teamCards = homeCards.filter((c) => c.project.team);
  const teamRest = rest.filter((p) => p.team);
  return (
    <div className={PAGE_FRAME}>
      <BackButton />
      <h1 className="text-3xl font-medium leading-tight tracking-tight text-fg">
        Things I&apos;ve built
      </h1>
      <p className="mt-3 text-sm text-muted">Apps I build on my own, and the ones I built with a team.</p>

      <Group id="projects-standouts" label="Standouts" start={0} cards={standouts} />
      <Group id="projects-team" label="Team builds" start={standouts.length} cards={teamCards} items={teamRest} />
      <Group id="projects-personal" label="Solo builds" start={standouts.length + teamCards.length + teamRest.length} items={rest.filter((p) => !p.team)} />
    </div>
  );
}
