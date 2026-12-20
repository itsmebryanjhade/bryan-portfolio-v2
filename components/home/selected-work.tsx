"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { FOCUSABLE } from "@/lib/focus";
import { Logo, type ShelfItem } from "./app-shelf";
import { WaveField, type Focus } from "./wave-field";

/**
 * Where each card lands when it spills out, in the order of `homeCards`: x/y offset (px), tilt, stacking,
 * delay, and size; rx/ry turn it in 3D (tipped back, facing left or right) so the pile reads as real cards. Mixed orientations so the pile looks dropped in by hand; every card keeps its lower part
 * inside the folder.
 */
const SLOTS = [
  { x: -18, y: -62, r: -3, rx: 4, ry: -10, z: 3, d: 0.25, w: 168, h: 224 }, // middle, nearly upright, leaning a touch left
  { x: 70, y: -124, r: 13, rx: 6, ry: 14, z: 1, d: 0.1, w: 168, h: 224 }, // middle, behind, lifted and tipping over to the right, so the pair opens in a V
  { x: -168, y: -22, r: -12, rx: 24, ry: 16, z: 5, d: 0.4, w: 224, h: 156 }, // left, lying on its side, in front
  { x: 162, y: 4, r: 20, rx: 8, ry: -24, z: 4, d: 0.55, w: 168, h: 224 }, // right, tipped the opposite way, over the middle pair
]
// Lettering printed on the posters and the folder: a size down from the page's mono-label, since it is part of the objects.
const MONO = "font-mono text-[9px] uppercase tracking-[0.12em]";
const LINK = "transition-colors duration-150 hover:text-fg";

function Poster({ item, n }: { item: ShelfItem; n: number }) {
  const { kind, text, note } = item.poster;
  const num = <span className={`${MONO} absolute right-3.5 top-3.5`}>{String(n).padStart(2, "0")}</span>;
  // Grey until the card is picked, then the app's own colours.
  const logo = (where: string) => (
    <span className={`absolute ${where} h-[26px] w-[26px] rounded-[7px] bg-white p-[3px] grayscale transition-[filter] duration-500 group-data-[on]:grayscale-0`}>
      <Logo logo={item.logo} className="h-full w-full" />
    </span>
  );
  if (kind === "serif") {
    return (
      <>
        {logo("left-3.5 top-3.5")}
        {num}
        <span className="absolute -left-2.5 top-[70px] whitespace-nowrap font-serif text-[84px] italic leading-none tracking-[-0.05em]">{text}</span>
        <span className={`${MONO} absolute left-4 top-40 opacity-80`}>{note}</span>
      </>
    );
  }
  if (kind === "side") {
    return (
      <>
        {logo("right-3.5 top-3.5")}
        <span className={`${MONO} absolute left-4 top-4 opacity-80`}>{note}</span>
        <span className="absolute -left-1.5 top-[38px] whitespace-nowrap text-[92px] font-extrabold leading-[0.8] tracking-[-0.06em]">{text}</span>
      </>
    );
  }
  const short = text.length <= 2;
  return (
    <>
      {num}
      <span className={`absolute right-2.5 font-extrabold leading-[0.9] ${short ? "top-10 text-[118px] tracking-[-0.08em]" : "top-14 text-[56px] tracking-[-0.06em]"}`}>{text}</span>
      <span className={`${MONO} absolute right-3.5 max-w-[120px] text-right leading-[1.5] opacity-80 ${short ? "top-[150px]" : "top-[122px]"}`}>{note}</span>
      {logo("left-3.5 top-3.5")}
    </>
  );
}

/** A card's face: its poster plus paper grain. Shared by the pile and the open view. */
function CardFace({ item, n }: { item: ShelfItem; n: number }) {
  return (
    <>
      <Poster item={item} n={n} />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${item.poster.dark ? "opacity-[0.12] mix-blend-overlay [background-image:var(--noise)]" : "poster-ink opacity-[0.16] mix-blend-multiply"}`}
      />
    </>
  );
}

type Opened = { i: number; el: HTMLElement; from: DOMRect; scale: number; leaving?: boolean };

/**
 * A card brought to the front: it glides out of the pile to the middle of the screen, straightens and
 * grows, the page blurs behind it, and its line and links appear underneath. Escape, the close button or
 * a click outside sends it back into the pile. Focus stays inside while it is open and returns after.
 */
function CardView({ item, n, slot, opened, onLeaving, onClosed }: { item: ShelfItem; n: number; slot: (typeof SLOTS)[number]; opened: Opened; onLeaving: () => void; onClosed: () => void }) {
  const [phase, setPhase] = useState<"from" | "in" | "out">("from");
  const [to, setTo] = useState(opened.from);
  const box = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const { title } = item.project;
  const web = item.actions.find((a) => a.kind === "web");
  const kase = item.actions.find((a) => a.kind === "case");

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    box.current?.focus({ preventScroll: true });
    // Two frames, so the card is painted where it sat in the pile before it starts to move.
    let raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => setPhase("in"))));
    return () => {
      cancelAnimationFrame(raf);
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  function close() {
    if (phase === "out") return;
    // Aim for where the card sits now: it has settled out of its hover lift since it was opened.
    setTo(opened.el.getBoundingClientRect());
    setPhase("out");
    onLeaving();
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // Held until the card in the pile has faded back in, so its own spill delay cannot restart the fade.
    setTimeout(onClosed, still ? 0 : 640);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    const els = box.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!els || els.length === 0) return;
    const first = els[0];
    const last = els[els.length - 1];
    if ((e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  }

  // The middle of the screen, a little above centre so the details fit underneath.
  const vw = typeof window === "undefined" ? 1280 : window.innerWidth;
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const cx = vw / 2;
  const cy = vh * 0.4;
  const big = Math.min(1.7, (vh * 0.48) / slot.h, (vw * 0.8) / slot.w);
  const from = phase === "out" ? to : opened.from;
  const back = `translate(${from.left + from.width / 2 - cx}px, ${from.top + from.height / 2 - cy}px) rotate(${slot.r}deg) scale(${opened.scale})`;
  const shown = phase === "in";

  return createPortal(
    <div ref={box} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} onKeyDown={onKeyDown} className={`fixed inset-0 z-[70] outline-none ${phase === "out" ? "pointer-events-none" : ""}`}>
      <div
        aria-hidden="true"
        onClick={close}
        className={`absolute inset-0 bg-bg/60 backdrop-blur-md transition-opacity duration-500 motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`}
      />
      <div
        aria-hidden="true"
        data-on
        style={{ left: cx - slot.w / 2, top: cy - slot.h / 2, width: slot.w, height: slot.h, background: item.poster.tone, transform: shown ? `scale(${big})` : back, opacity: phase === "out" ? 0 : 1, transition: phase === "out" ? "transform 560ms cubic-bezier(0.22,1,0.36,1), opacity 280ms ease 280ms" : undefined }}
        className={`group pointer-events-none fixed overflow-hidden rounded-2xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(255,255,255,0.08)] transition-transform duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${item.poster.dark ? "text-[#f1f1f1]" : "text-[#151515]"}`}
      >
        <CardFace item={item} n={n} />
      </div>
      <div
        style={{ top: cy + (slot.h * big) / 2 + 28 }}
        className={`fixed left-1/2 w-[min(440px,90vw)] -translate-x-1/2 text-center transition-opacity duration-300 motion-reduce:transition-none ${shown ? "opacity-100 delay-200" : "opacity-0"}`}
      >
        <h2 id={titleId} className="m-0 text-xl font-semibold tracking-[-0.02em] text-fg">
          {title}
        </h2>
        <p className="m-0 mt-2 text-sm leading-relaxed text-muted">{item.blurb}</p>
        <p className="m-0 mt-4 flex justify-center gap-5 mono-label text-fg/80">
          <span className="italic text-muted">{web ? "[Live]" : "[Case study]"}</span>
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
      <button
        type="button"
        onClick={close}
        className={`mono-label fixed right-5 top-5 rounded-pill border border-border px-3 py-1.5 text-muted transition-[color,border-color,opacity] duration-300 hover:border-border-hover hover:text-fg ${shown ? "opacity-100" : "opacity-0"}`}
      >
        Close ✕
      </button>
    </div>,
    document.body,
  );
}

/**
 * The selected projects as posters spilling out of a folder. It starts closed and plays once when it
 * scrolls into view: the light comes up from the folder and the cards rise and fan out. Hovering a card
 * (or tabbing to it) lifts it, colours its logo, gathers the wave light in its colour and names it under
 * the folder; clicking it brings it to the front with its line and links (see CardView). Touch gets no
 * hover, so a tap opens the card straight away.
 */
/** `total` is how many projects there are in all, so the caption reads as a pick, not the whole list. */
export function SelectedWork({ items, total }: { items: ShelfItem[]; total: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<{ i: number; focus: Focus } | null>(null);
  // Set by a press, cleared by a key: focus from a tap or click is not keyboard focus, so it lights nothing.
  const pressed = useRef(false);
  const [opened, setOpened] = useState<Opened | null>(null);
  // Hover intent: a card lifts only once the cursor rests on it, so a sweep across the pile stays calm.
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  const rest = (i: number, el: HTMLElement) => {
    clearTimeout(intent.current);
    intent.current = setTimeout(() => enter(i, el), 100);
  };
  useEffect(() => () => clearTimeout(intent.current), []);

  function show(i: number, el: HTMLElement) {
    const s = stage.current?.getBoundingClientRect();
    setOpened({ i, el, from: el.getBoundingClientRect(), scale: s?.width ? s.width / 560 : 1 });
  }

  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") return setOpen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOpen(true);
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // shortcut: the focus is measured on enter, so a resize while hovering leaves it slightly off until the next enter.
  function enter(i: number, el: HTMLElement) {
    if (active?.i === i) return;
    const box = light.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = box?.width ? (r.left + r.width / 2 - box.left) / box.width : 0.5;
    const y = box?.height ? (r.top + r.height / 2 - box.top) / box.height : 0.5;
    setActive({ i, focus: { x, y, rgb: items[i].rgb } });
  }

  return (
    // Phones get the same scene scaled down; the negative margins give back the height the scale frees.
    <div data-wave-host className="flex justify-center overflow-x-clip">
      <div
        ref={stage}
        data-testid="spill"
        data-open={open || undefined}
        className="group/stage relative isolate h-[555px] w-[560px] shrink-0 [perspective-origin:50%_45%] [perspective:1100px] max-sm:-my-[122px] max-sm:scale-[0.56]"
      >
        {/* The wave light, coming up when the folder opens. */}
        <div
          ref={light}
          aria-hidden="true"
          className="absolute -inset-8 -z-20 opacity-0 transition-opacity duration-[1400ms] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_55%,#000_55%,transparent_100%)] group-data-[open]/stage:opacity-100"
        >
          <WaveField
            quiet="none"
            focus={active?.focus ?? null}
            className="absolute inset-0 h-full w-full opacity-40 blur-[6px] [mask-image:var(--noise),linear-gradient(rgb(0_0_0/0.65),rgb(0_0_0/0.65))] sm:opacity-75"
          />
        </div>
        {/* glow from the folder's mouth */}
        <span
          aria-hidden="true"
          className="absolute bottom-[230px] left-1/2 -z-10 h-40 w-[420px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_70%,rgb(255_255_255/0.3),transparent_65%)] opacity-0 blur-[14px] transition-opacity delay-500 duration-[1400ms] group-data-[open]/stage:opacity-100"
        />

        {/* ground shadow: a patch of floor under the folder, laid flat and turned like the folder so its near side reads bigger; it squashes with the bump */}
        <span
          aria-hidden="true"
          className="spill-ground absolute -bottom-[34px] left-1/2 h-[260px] w-[540px] rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.95),rgb(0_0_0/0.7)_38%,rgb(255_255_255/0.07)_68%,transparent)] blur-[8px]"
        />
        {/* folder back cover: stands behind the cards, leaning back a little, darker than the front */}
        <span
          aria-hidden="true"
          className="spill-back absolute bottom-24 left-1/2 h-[304px] w-[392px] rounded-[18px] border border-white/15 bg-gradient-to-b from-[#303030] to-[#1a1a1a] shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]"
        >
          {/* the folder tab, which is why the back cover stands taller than the front */}
          <span className={`${MONO} absolute -top-[23px] left-2 flex h-6 items-center rounded-t-[10px] border border-b-0 border-white/15 bg-[#303030] px-3 italic text-[#9a9a9a]`}>
            [Work]
          </span>
        </span>
        <ul
          role="list"
          // Same box and perspective as the stage, so the cards share the folder's vanishing point; only the cards and captions take the pointer.
          className="pointer-events-none absolute inset-0 m-0 list-none p-0 [perspective-origin:50%_45%] [perspective:1100px]"
          onPointerLeave={() => {
            clearTimeout(intent.current);
            setActive(null);
          }}
          onPointerDown={() => (pressed.current = true)}
          onKeyDown={() => (pressed.current = false)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(null);
          }}
        >
          {items.map((item, i) => {
            const { title, slug } = item.project;
            const slot = SLOTS[i % SLOTS.length];
            const on = active?.i === i;
            return (
              <li key={slug} role="listitem" className="contents">
                <article
                  aria-label={title}
                  data-on={on || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && rest(i, e.currentTarget)}
                  onPointerLeave={() => clearTimeout(intent.current)}
                  onFocus={(e) => !pressed.current && enter(i, e.currentTarget)}
                  style={{ "--x": `${slot.x}px`, "--y": `${slot.y}px`, "--r": `${slot.r}deg`, "--rx": `${slot.rx}deg`, "--ry": `${slot.ry}deg`, "--d": `${slot.d}s`, zIndex: slot.z, width: slot.w, height: slot.h, background: item.poster.tone, ...(opened?.i === i && (opened.leaving ? { transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 280ms ease 260ms" } : { opacity: 0, transition: "none" })) } as unknown as CSSProperties}
                  className={`spill-card group pointer-events-auto absolute bottom-[180px] left-1/2 overflow-hidden rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.45),0_0_26px_2px_rgba(0,0,0,0.5),0_30px_60px_-22px_rgba(0,0,0,0.95),inset_0_0_0_1px_rgba(255,255,255,0.08)] ${item.poster.dark ? "text-[#f1f1f1]" : "text-[#151515]"}`}
                >
                  <CardFace item={item} n={i + 1} />
                  <button
                    type="button"
                    aria-label={`${title}: open details`}
                    onClick={(e) => show(i, e.currentTarget.parentElement!)}
                    className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-offset-[-3px]"
                  />
                </article>
              </li>
            );
          })}
        </ul>


        {/* light from inside the folder, washing up over the cards' lower halves (under the front cover) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[196px] left-1/2 z-[7] h-44 w-[400px] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_100%_at_50%_100%,rgb(255_255_255/0.38),rgb(255_255_255/0.1)_45%,transparent_75%)] opacity-0 mix-blend-screen transition-opacity delay-[1200ms] duration-[1800ms] group-data-[open]/stage:opacity-100"
        />
        {/* folder front cover: dark frosted glass that falls open toward the viewer, with a lit edge and an envelope-flap label */}
        <div
          aria-hidden="true"
          className="spill-front pointer-events-none absolute bottom-24 left-1/2 z-10 h-[176px] w-[392px] rounded-[18px] border border-white/10 bg-[rgb(24_24_24/0.62)] shadow-[0_40px_70px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md"
        >
          {/* Shadow at the hinge: the cards darken where they go into the folder. */}
          <span className="absolute inset-x-6 bottom-full h-10 bg-gradient-to-t from-black/40 to-transparent [mask-image:linear-gradient(90deg,transparent,#000_25%,#000_75%,transparent)]" />
          {/* Lit top edge that breathes with the right-now card (its WaveField sets --breath on the host). */}
          <span
            className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
            style={{ opacity: "calc(0.35 + var(--breath, 1) * 0.65)", boxShadow: "0 0 calc(var(--breath, 0) * 10px) rgb(255 255 255 / 0.35)" }}
          />
          <span className="absolute inset-0 rounded-[18px] opacity-10 mix-blend-overlay [background-image:var(--noise)]" />
          <span className={`${MONO} absolute -top-4 left-1/2 flex h-[50px] w-28 -translate-x-1/2 justify-center rounded-t-lg bg-[#e2e2e2] pt-[11px] text-[#333] [clip-path:polygon(0_0,100%_0,100%_60%,50%_100%,0_60%)]`}>
            Bryan
          </span>
          <span className={`${MONO} absolute bottom-4 left-5 text-[#7a7a7a]`}>Shipped</span>
          <span className={`${MONO} absolute bottom-4 right-5 text-[#7a7a7a]`}>{String(items.length).padStart(2, "0")} files</span>
        </div>

        {/* Under the folder: the hovered project's name, or a hint when nothing is picked. */}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
          <p data-testid="spill-name" className="m-0 text-base font-semibold tracking-[-0.01em] text-fg">
            {active ? items[active.i].project.title : `${items.length} of ${total}, hand-picked`}
          </p>
          <p className="mono-label m-0 mt-1.5 text-muted">
            {active ? (
              "Click to open"
            ) : (
              <>
                <span className="max-sm:hidden">Hover a card</span>
                <span className="sm:hidden">Tap a card</span>
              </>
            )}
          </p>
        </div>
      </div>
      {opened && <CardView item={items[opened.i]} n={opened.i + 1} slot={SLOTS[opened.i % SLOTS.length]} opened={opened} onLeaving={() => setOpened((o) => o && { ...o, leaving: true })} onClosed={() => setOpened(null)} />}
    </div>
  );
}
