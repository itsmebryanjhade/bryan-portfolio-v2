"use client";

import Link from "next/link";
import { useState } from "react";
import type { Experience } from "@/content/experience";

const point =
  "relative pl-5 text-[15px] leading-7 text-muted before:absolute before:left-0 before:top-[13px] before:h-[5px] before:w-[5px] before:rounded-full before:bg-border-hover before:content-['']";

/**
 * Experience: "Role · Org" with the date on the right, the first point always visible,
 * and "+ N more" to open the rest in place. Roles still going on get a small live dot by the date; the org
 * name links to its page, and an opened role can end with a link to the case study behind it.
 */
export function ExperienceList({ items }: { items: Experience[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <ol className="m-0 list-none border-b border-border p-0">
      {items.map((x, i) => {
        const isOpen = open.has(i);
        const [first, ...rest] = x.points;
        const panelId = `experience-${i}`;
        return (
          <li key={x.role} className="group border-t border-border py-5">
            <div className="flex items-baseline gap-4">
              <h3 className="min-w-0 flex-1 text-base font-normal leading-snug">
                {/* hover: the row brightens a step, like the sidebar links */}
                <span className="text-fg/85 transition-colors duration-200 group-hover:text-fg">{x.role}</span>
                <span className="text-faint">
                  {" "}
                  ·{" "}
                  {x.orgHref ? (
                    <a
                      href={x.orgHref}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-fg hover:decoration-current"
                    >
                      {x.org}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    x.org
                  )}
                  {x.place && ` · ${x.place}`}
                </span>
                {x.now && <span className="sr-only"> (current)</span>}
              </h3>
              <span className="flex flex-none items-center gap-1.5 mono-label text-faint transition-colors duration-200 group-hover:text-muted">
                {x.now && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-status" />}
                {x.period}
              </span>
            </div>

            <ul className="m-0 mt-2.5 list-none space-y-2 p-0">
              <li className={point}>{first}</li>
            </ul>

            {rest.length > 0 && (
              <>
                {/* the rest: grows open smoothly (grid rows 0fr -> 1fr) */}
                <div
                  id={panelId}
                  inert={!isOpen || undefined}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <ul className="m-0 min-h-0 list-none space-y-2 overflow-hidden p-0 [&>li:first-child]:mt-2">
                    {rest.map((pt) => (
                      <li key={pt} className={point}>
                        {pt}
                      </li>
                    ))}
                    {x.caseStudy && (
                      <li>
                        <Link href={x.caseStudy} className="mono-label text-muted transition-colors duration-150 hover:text-fg">
                          Case study →
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="mt-2 mono-label text-faint transition-colors duration-150 hover:text-fg"
                >
                  {isOpen ? "Show less" : `+ ${rest.length} more`}
                </button>
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}
