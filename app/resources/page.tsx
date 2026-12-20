import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeader } from "@/components/ui/section-header";
import { academy, resources } from "@/content/resources";
import type { ListItem } from "@/content/types";
import { isEmpty } from "@/lib/content";
import { PAGE_FRAME } from "@/components/ui/page-frame";
import { BackButton } from "@/components/ui/back-button";

export const metadata: Metadata = {
  title: "Resources",
  description: "Courses, videos, documentation and agent skills connected to Bryan Jhade's learning and development workflow.",
  alternates: { canonical: "/resources" },
};

/** "https://www.youtube.com/@Fireship" -> "youtube.com" */
function host(href: string) {
  return new URL(href).hostname.replace(/^www\./, "");
}

function ResourceRow({ item }: { item: ListItem }) {
  // "Completed — AI fluency…" -> tag "Completed", note "AI fluency…"
  const [tag, note] = item.note?.includes(" — ") ? item.note.split(" — ", 2) : [undefined, item.note];
  return (
    <li className="border-t border-border">
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className="group -mx-3 flex items-start gap-4 rounded-[12px] px-3 py-3.5 transition-colors duration-150 hover:bg-hover/50"
      >
        <span className="min-w-0 flex-1">
          <span className="mono-label block text-faint transition-colors duration-150 group-hover:text-muted">
            {tag && <>{tag} · </>}
            {host(item.href!)}
          </span>
          <span className="mt-1.5 block text-sm font-semibold tracking-[-0.01em] text-fg">{item.name}</span>
          {note && <span className="mt-0.5 block text-[13px] leading-5 text-muted">{note.charAt(0).toUpperCase() + note.slice(1)}</span>}
        </span>
        <ArrowUpRight
          size={16}
          strokeWidth={1.6}
          aria-hidden="true"
          className="mt-0.5 flex-none text-faint transition-[translate,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg motion-reduce:transition-none"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </li>
  );
}

/** SanX Academy, still in its polish phase: a coming-soon card at the end, linking to the preview. */
function AcademyCard() {
  return (
    <section aria-labelledby="resources-academy" className="mt-12">
      <SectionHeader id="resources-academy" title="Coming soon" count={1} />
      <a
        href={academy.href}
        target="_blank"
        rel="noreferrer"
        style={{ "--glow": "var(--color-status)" } as React.CSSProperties}
        className="lit group relative isolate flex flex-wrap items-end justify-between gap-5 rounded-card border border-border bg-card p-5 transition-[border-color,translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:border-border-hover motion-reduce:transition-none sm:px-6"
      >
        {/* grain, and a muted green glow that rises from the corner on hover; the same light as the Projects banners draws the border */}
        <span aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-card">
          <span className="absolute -bottom-20 -left-12 h-[240px] w-[70%] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--color-status)_14%,transparent),transparent_70%)] opacity-40 blur-2xl transition-opacity duration-1000 group-hover:opacity-100" />
          <span className="absolute inset-0 opacity-(--grain-panel) [background-image:var(--noise)] [background-size:220px_220px]" />
        </span>
        <span aria-hidden="true" className="edge-sweep" />
        <span className="min-w-0">
          <span className="mono-label flex items-center gap-2 text-faint">
            <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-status opacity-60 motion-reduce:hidden" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-status" />
            </span>
            In polish · {academy.facts}
          </span>
          <span className="mt-2.5 block text-[22px] font-semibold leading-tight tracking-[-0.03em] text-fg">{academy.name}</span>
          <span className="mt-1.5 block max-w-[440px] text-sm leading-6 text-muted">{academy.line}</span>
        </span>
        <span className="mono-label inline-flex flex-none items-center gap-2 rounded-pill border border-border-hover bg-fg/[0.04] px-4 py-2.5 text-fg transition-colors duration-200 group-hover:border-fg/40 group-hover:bg-fg/[0.08]">
          Preview the site ↗
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </section>
  );
}

export default function ResourcesPage() {
  const groups = [...new Set(resources.map((r) => r.category))];
  return (
    <div className={PAGE_FRAME}>
      <BackButton />
      <h1 className="text-3xl font-medium leading-tight tracking-tight text-fg">My Learning Shelf</h1>
      <p className="mt-3 text-sm text-muted">
        Courses from my learning path, tools in my workflow, and useful resources to explore next.
      </p>

      {isEmpty(resources) ? (
        <div className="mt-10">
          <EmptyState title="Resources coming soon" body="Useful links and learning resources will be collected here." />
        </div>
      ) : (
        groups.map((group) => {
          const items = resources.filter((r) => r.category === group);
          const id = `resources-${group.toLowerCase().replace(/\s+/g, "-")}`;
          return (
            <section key={group} aria-labelledby={id} className="mt-12">
              <SectionHeader id={id} title={group} count={items.length} />
              <ul className="m-0 list-none border-b border-border p-0">
                {items.map((item) => (
                  <ResourceRow key={item.name} item={item} />
                ))}
              </ul>
            </section>
          );
        })
      )}

      <AcademyCard />
    </div>
  );
}
