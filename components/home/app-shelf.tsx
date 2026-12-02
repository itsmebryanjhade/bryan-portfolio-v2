"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useEntrance, usePrefersReducedMotion } from "./use-entrance";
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
  /** Image path, or "halalan" for the vector mark. */
  logo: string;
  actions: Action[];
};

function Logo({ logo, className }: { logo: string; className: string }) {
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
  row = false,
}: {
  item: ShelfItem;
  front: boolean;
  /** Wide, short banner proportions. */
  banner?: boolean;
  /** Inside the home page's expanding row: no tilt, and only the logo shows while the card is closed. */
  row?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fade = row ? `md:transition-opacity md:duration-300 ${front ? "md:delay-200" : "md:opacity-0"}` : "";

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el || !front || row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
      className={`group relative isolate flex h-full flex-col ${banner ? "min-h-[236px]" : "min-h-[300px]"} overflow-hidden rounded-[22px] p-6 ${row ? "md:px-4" : ""} text-white shadow-[0_30px_60px_-28px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/10 transition-transform duration-300 ease-out`}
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
        <div className={`min-w-0 ${fade}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">{item.meta}</p>
          <h3 className="mt-1.5 font-serif text-[30px] leading-none tracking-tight">{item.project.title}</h3>
        </div>
      </div>

      <p className={`mt-4 text-sm leading-6 text-white/80 ${fade}`}>{item.blurb}</p>

      <div className={`mt-auto flex flex-wrap gap-3 pt-5 ${fade}`}>
        {item.actions.map((a) => (
          <Badge key={a.kind} action={a} />
        ))}
      </div>
    </div>
  );
}

const EASE = "cubic-bezier(.22,1,.36,1)";

/** Laptop row: the width of a closed card and the space between cards, in px. */
const SLIM = 88;
const GAP = 12;

/**
 * Phones: a vertical deck. The front card sits full width in the middle; the one before peeks out
 * above it (leaning right) and the one after below (leaning left), each a little smaller, so the
 * stack looks casually scattered and the sides stay clear.
 */
function deckPose(offset: number) {
  if (offset === 0) return { transform: "translate(-50%, -50%) rotate(0deg) scale(1)", zIndex: 30, filter: "none" };
  // The fourth card tops the stack, peeking out above the upper one.
  if (Math.abs(offset) > 1) return { transform: "translate(calc(-50% - 10px), calc(-50% - 176px)) rotate(-2deg) scale(0.82)", zIndex: 18, filter: "brightness(0.66)" };
  const up = offset < 0;
  return {
    // Slightly scattered: the card above leans out to the right, the one below to the left.
    transform: `translate(calc(-50% ${up ? "+" : "-"} 14px), calc(-50% ${up ? "-" : "+"} 96px)) rotate(${up ? 3.5 : -3}deg) scale(0.9)`,
    zIndex: 20 - Math.abs(offset),
    filter: "brightness(0.78)",
  };
}

/** Before the deal: every card gathered behind the front one, a touch smaller and lower. */
const STACKED_DECK = "translate(-50%, calc(-50% + 18px)) rotate(0deg) scale(0.92)";

/**
 * The selected projects. Laptops: one straight row where the current card is open with its details and
 * the others are slim strips with a logo and name; clicking a strip (or its dot, or the arrow keys)
 * opens it, hovering doesn't. Phones: a vertical deck with the front card full size and the others
 * peeking out around it, changed by a tap or a swipe. Both loop slowly on their own, and wait while the
 * mouse or keyboard is on them.
 */
export function AppShelf({ items }: { items: ShelfItem[] }) {
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipe = useRef<number | null>(null);
  const reduce = usePrefersReducedMotion();
  const n = items.length;
  const frameRef = useRef<HTMLDivElement>(null);
  // The entrance, when the cards come into view: the phone deck starts gathered in one stack and deals
  // out; the laptop row rises into line, one card after another.
  const deal = useEntrance(frameRef, { delay: 260, settle: 1500 });

  useEffect(() => {
    // The hand starts cycling once it has been dealt.
    if (paused || reduce || deal !== "done") return;
    const id = setInterval(() => setTop((t) => (t + 1) % n), 5500);
    return () => clearInterval(id);
  }, [paused, reduce, n, deal]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setTop((t) => (t + 1) % n);
          if (e.key === "ArrowLeft") setTop((t) => (t - 1 + n) % n);
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") swipe.current = e.clientX;
        }}
        onPointerUp={(e) => {
          // A sideways swipe on touch moves through the hand, like the dots.
          if (swipe.current === null) return;
          const dx = e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) < 40) return;
          setPaused(true);
          setTop((t) => (t + (dx < 0 ? 1 : -1) + n) % n);
        }}
        ref={frameRef}
        // Deck or row is chosen in CSS (md:), so the first paint is already right on every screen.
        style={{ "--open": `calc(100cqw - ${(n - 1) * (SLIM + GAP)}px)`, "--slim": `${SLIM}px` } as React.CSSProperties}
        className="relative h-[546px] touch-pan-y md:h-[280px] md:[container-type:inline-size]"
      >
        <div className="absolute inset-0 md:flex md:gap-3">
        {items.map((item, i) => {
          let offset = (i - top + n) % n;
          if (offset > n / 2) offset -= n;
          const isTop = offset === 0;
          const deck = deckPose(offset);
          const stacked = deal === "pending" || deal === "armed";
          // While dealing, the cards leave the stack one after another (the front card first), a little
          // slower and softer than the everyday cycling.
          const dealing = deal === "go";
          const delay = dealing ? Math.abs(offset) * 130 : 0;
          const dur = dealing ? 1000 : 800;
          return (
            <article
              key={item.project.slug}
              aria-label={item.project.title}
              style={
                {
                  "--pose-deck": stacked ? STACKED_DECK : deck.transform,
                  "--shade-deck": deck.filter,
                  "--rise": stacked ? "0 28px" : "0 0",
                  "--w": isTop ? "var(--open)" : "var(--slim)",
                  zIndex: deck.zIndex,
                  transition: stacked
                    ? "none"
                    : `transform ${dur}ms ${EASE} ${delay}ms, filter ${dur}ms ${EASE} ${delay}ms, width 700ms ${EASE}, translate 900ms ${EASE} ${dealing ? i * 90 : 0}ms`,
                } as React.CSSProperties
              }
              className={`group/strip absolute left-1/2 top-[calc(50%+32px)] h-[300px] w-[94%] max-w-[440px] origin-center [filter:var(--shade-deck)] [transform:var(--pose-deck)] motion-reduce:!transition-none md:relative md:left-auto md:top-auto md:h-full md:w-[var(--w)] md:max-w-none md:flex-none md:[filter:none] md:[transform:none] md:[translate:var(--rise)] ${isTop ? "md:!z-0" : "md:!z-10"}`}
            >
              {/* Soft colour glow behind the card. Laptops blur it; phones fade its edges with a mask
                  instead, which looks the same but costs a phone almost nothing to draw. */}
              <span
                aria-hidden="true"
                style={{ background: item.gradient }}
                className={`pointer-events-none absolute -inset-6 -z-10 rounded-full [mask-image:radial-gradient(closest-side,#000_35%,transparent)] transition-opacity duration-700 md:[mask-image:none] md:blur-3xl ${isTop ? "opacity-25" : "opacity-40 md:opacity-0"}`}
              />
              {/* In the row, the card keeps its open width and this window slides over it, so the text
                  never re-wraps while a card opens or closes. */}
              {/* A closed strip lifts and brightens under the mouse, so it reads as clickable. */}
              <div
                className={`h-full transition-[translate,filter] duration-300 ease-out motion-reduce:transition-none ${isTop ? "" : "md:group-hover/strip:-translate-y-2 md:group-hover/strip:brightness-125"}`}
              >
                <div className="h-full md:overflow-hidden md:rounded-[22px]">
                  <div className="h-full md:w-[var(--open)]">
                    <ShelfCard item={item} front={isTop} banner row />
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-6 left-8 hidden whitespace-nowrap font-serif text-[20px] leading-6 text-white [writing-mode:vertical-rl] transition-opacity duration-300 md:block md:rotate-180 ${isTop ? "opacity-0" : "opacity-100 delay-200"}`}
                >
                  {item.project.title}
                </span>
              </div>
              {!isTop && (
                <button
                  type="button"
                  onClick={() => setTop(i)}
                  aria-label={`Bring ${item.project.title} to the top`}
                  className="absolute inset-0 z-10 cursor-pointer rounded-[22px]"
                />
              )}
            </article>
          );
        })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-1.5 md:mt-6">
        {items.map((item, i) => (
          <button
            key={item.project.slug}
            type="button"
            onClick={() => setTop(i)}
            aria-label={`Show ${item.project.title}`}
            aria-current={i === top ? "true" : undefined}
            className={`h-1.5 rounded-pill transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
              i === top ? "w-6 bg-fg" : "w-1.5 bg-border-hover hover:bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
