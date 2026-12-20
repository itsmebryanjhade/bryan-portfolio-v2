"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FileText, Globe } from "lucide-react";
import { HalalanLogo } from "@/components/ui/brand-icons";
import type { Project } from "@/content/types";

type Action = { kind: "play-soon" } | { kind: "web"; href: string } | { kind: "case"; href: string };

export type ShelfItem = {
  project: Project;
  meta: string;
  blurb: string;
  /** Solid brand gradient for the card. */
  gradient: string;
  /** Brand colour the home page light takes on under this card. */
  rgb: [number, number, number];
  /** The home page poster card: one bold fact. "serif" a big italic name, "number" a big figure, "side" a card lying on its side with the name across it. */
  poster: { kind: "serif" | "number" | "side"; text: string; note: string; tone: string; dark?: boolean };
  /** Image path, or "halalan" for the vector mark. */
  logo: string;
  actions: Action[];
};

export function Logo({ logo, className }: { logo: string; className: string }) {
  if (logo === "halalan") return <HalalanLogo className={className} />;
  return (
    <span className={`relative block ${className}`}>
      <Image src={logo} alt="" fill sizes="96px" unoptimized loading="eager" className="object-contain" />
    </span>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M5 3.2v17.6c0 .6.6 1 1.1.7L20 13.1c.5-.3.5-1 0-1.3L6.1 2.5C5.6 2.2 5 2.6 5 3.2z" fill="currentColor" />
    </svg>
  );
}

const badge =
  "relative z-10 inline-flex h-11 items-center gap-2.5 rounded-[10px] border border-white/20 bg-black/85 pl-3 pr-4 text-left text-white transition-[transform,translate,scale,rotate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-black motion-reduce:transition-none";

function Badge({ action }: { action: Action }) {
  if (action.kind === "play-soon") {
    return (
      <span className={`${badge} cursor-default`}>
        <PlayMark />
        <span className="leading-none">
          <span className="block text-[9px] uppercase tracking-[0.08em] text-white/70">Get it on</span>{" "}
          <span className="mt-0.5 block text-[15px] font-medium">Google Play</span>
        </span>
        <span className="absolute -right-2 -top-2 rounded-pill bg-white px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-black">
          Soon
        </span>
      </span>
    );
  }
  const web = action.kind === "web";
  const inner = (
    <>
      {web ? <Globe size={17} strokeWidth={1.6} aria-hidden="true" /> : <FileText size={17} strokeWidth={1.6} aria-hidden="true" />}
      <span className="leading-none">
        <span className="block text-[9px] uppercase tracking-[0.08em] text-white/70">{web ? "Open on" : "Read the"}</span>{" "}
        <span className="mt-0.5 block text-[15px] font-medium">{web ? "the Web" : "Case study"}</span>
      </span>
    </>
  );
  return web ? (
    <a href={action.href} target="_blank" rel="noreferrer" className={badge}>
      {inner}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={action.href} className={badge}>
      {inner}
    </Link>
  );
}

/** A brand-coloured card. The front card tilts slightly toward the pointer. */
export function ShelfCard({
  item,
  front,
  banner = false,
}: {
  item: ShelfItem;
  front: boolean;
  /** Wide, short banner proportions. */
  banner?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el || !front || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      inert={!front || undefined}
      style={{ background: item.gradient }}
      className={`group relative isolate flex h-full flex-col ${banner ? "min-h-[236px]" : "min-h-[300px]"} overflow-hidden rounded-[22px] p-6 text-white shadow-[0_30px_60px_-28px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/10 transition-transform duration-300 ease-out`}
    >
      {/* grain dots and a big faded logo, cropped at the corner */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1.2px)] bg-[length:12px_12px] [mask-image:linear-gradient(to_bottom_left,#000,transparent_70%)]"
      />
      <span aria-hidden="true" className="absolute -bottom-10 -right-10 -z-10 rotate-[-12deg] opacity-[0.14] mix-blend-luminosity">
        <Logo logo={item.logo} className="h-52 w-52" />
      </span>
      {/* The whole card opens the project page; the badges sit above it and open their own links. */}
      <Link
        href={`/projects/${item.project.slug}`}
        aria-label={`${item.project.title}: project details`}
        className="absolute inset-0 rounded-[22px] focus-visible:outline-offset-[-3px]"
      />

      <div className="flex items-center gap-3.5">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-[24%] bg-white p-2 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none">
          <Logo logo={item.logo} className="h-full w-full" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">{item.meta}</p>
          <h3 className="mt-1.5 font-serif text-[30px] leading-none tracking-tight">{item.project.title}</h3>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-white/80">{item.blurb}</p>

      <div className="mt-auto flex flex-wrap gap-3 pt-5">
        {item.actions.map((a) => (
          <Badge key={a.kind} action={a} />
        ))}
      </div>
    </div>
  );
}
