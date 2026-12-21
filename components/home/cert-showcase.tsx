"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useEntrance, usePrefersReducedMotion } from "./use-entrance";
import type { Certification } from "@/content/types";

/** Resting fan, back to front, for up to three prints; more reuse the first poses. */
const FAN = [
  "translate(-14px, 10px) rotate(-10deg) rotateY(12deg)",
  "translate(6px, 0px) rotate(-2deg)",
  "translate(28px, 14px) rotate(8deg) rotateY(-12deg)",
];
/** Before the entrance: the prints gathered into one neat pile, a little low. */
const GATHERED = "translate(6px, 22px) rotate(-3deg) scale(0.94)";
/** The entrance fan-out: slow on purpose, so the deck drifts open rather than snapping. */
const EASE = "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)";

/** Pixel burn: grain size (CSS px), how long a swap takes, and how soft each grain's burn is. */
const GRAIN = 4;
const BURN_MS = 750;
const EDGE = 0.16;

// One decoded copy of each certificate for the canvas, shared by every card.
const loaded = new Map<string, HTMLImageElement>();
function picture(src: string) {
  let im = loaded.get(src);
  if (!im) {
    im = new window.Image();
    im.src = src;
    loaded.set(src, im);
  }
  return im;
}

/** A certificate image, or a snapshot of a half-burned card to carry on from. */
type Source = HTMLImageElement | HTMLCanvasElement;

/** Where a "contain"-fitted source lands in a w×h box, so each grain samples the matching spot. */
function fit(im: Source, w: number, h: number) {
  const iw = im instanceof HTMLImageElement ? im.naturalWidth : im.width;
  const ih = im instanceof HTMLImageElement ? im.naturalHeight : im.height;
  const s = Math.min(w / iw, h / ih);
  return { s, x: (w - iw * s) / 2, y: (h - ih * s) / 2 };
}

/**
 * Burns certificate `a` into `b` on the canvas: each grain lifts, shrinks and fades at its own moment
 * (mostly random, drifting from the bottom up like heat), dark ash flickers along the burning edge,
 * and the new certificate settles in grain by grain. Calls `done` at the end; returns a stop function.
 */
function burn(cv: HTMLCanvasElement, a: Source, b: HTMLImageElement, done: () => void) {
  const ctx = cv.getContext("2d");
  if (!ctx) {
    done();
    return () => {};
  }
  const dpr = window.devicePixelRatio || 1;
  // layout size, not the 3D-transformed box
  const W = (cv.width = Math.round(cv.offsetWidth * dpr));
  const H = (cv.height = Math.round(cv.offsetHeight * dpr));
  const c = GRAIN * dpr;
  const cols = Math.ceil(W / c);
  const rows = Math.ceil(H / c);
  const order = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) order[y * cols + x] = Math.random() * 0.7 + (1 - y / rows) * 0.3;
  const fa = fit(a, W, H);
  const fb = fit(b, W, H);
  const start = performance.now();
  let raf = 0;
  const frame = (now: number) => {
    const p = Math.min(1, (now - start) / BURN_MS) * (1 + EDGE);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff"; // the paper
    ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const k = Math.max(0, Math.min(1, (p - order[y * cols + x]) / EDGE)); // 0 old, 1 new
        const dx = x * c;
        const dy = y * c;
        if (k < 1) {
          const sz = c * (1 - k * 0.6);
          ctx.globalAlpha = 1 - k;
          ctx.drawImage(a, (dx - fa.x) / fa.s, (dy - fa.y) / fa.s, c / fa.s, c / fa.s, dx + (c - sz) / 2, dy - k * c * 1.6 + (c - sz) / 2, sz, sz);
        }
        if (k > 0) {
          ctx.globalAlpha = k;
          ctx.drawImage(b, (dx - fb.x) / fb.s, (dy - fb.y) / fb.s, c / fb.s, c / fb.s, dx, dy, c, c);
        }
        if (k > 0.05 && k < 0.6) {
          ctx.globalAlpha = (0.6 - k) * 1.4;
          ctx.fillStyle = "#1c1c1c";
          ctx.fillRect(dx + c * 0.15, dy + c * 0.15 - k * c, c * 0.7, c * 0.7);
          ctx.globalAlpha = (0.6 - k) * 0.5;
          ctx.fillStyle = "#6a6a6a";
          ctx.fillRect(dx + c * 0.3, dy - k * c * 2.2, c * 0.4, c * 0.4);
        }
      }
    if (p < 1 + EDGE) raf = requestAnimationFrame(frame);
    else done();
  };
  frame(start); // the first frame now, so the canvas never shows empty
  return () => cancelAnimationFrame(raf);
}

/**
 * One print in the deck. The certificate shows as a normal image; when it changes, a canvas laid over
 * it burns the old certificate into the new one, then gets out of the way.
 */
function Print({ cert, still, tone }: { cert: Certification; still: boolean; tone: "color" | "front" | "back" }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const was = useRef(cert);
  const running = useRef<(() => void) | undefined>(undefined);

  // A layout effect, so the canvas covers the card before the new certificate can paint (no blink).
  useLayoutEffect(() => {
    const from = was.current;
    was.current = cert;
    const cv = canvas.current;
    if (from.slug === cert.slug || still || !cv) return;
    const b = picture(cert.image);
    let a: Source = picture(from.image);
    if (!b.naturalWidth) return; // not loaded yet: just swap
    if (running.current) {
      // changed mind mid-burn: carry on from exactly what is on screen
      const snap = document.createElement("canvas");
      snap.width = cv.width;
      snap.height = cv.height;
      snap.getContext("2d")?.drawImage(cv, 0, 0);
      a = snap;
      running.current();
    } else if (!a.naturalWidth) return;
    cv.style.opacity = "1";
    running.current = burn(cv, a, b, () => {
      cv.style.opacity = "0";
      running.current = undefined;
    });
  }, [cert, still]);

  useEffect(() => () => running.current?.(), []);

  return (
    // Black-and-white like the rest of Home, paper dimmed so it does not glare; color only while the list is touched.
    <div
      data-color={tone === "color"}
      className={`relative h-full w-full overflow-hidden rounded-[4px] transition-[filter] duration-700 motion-reduce:transition-none ${
        tone === "color" ? "grayscale-0 brightness-100" : tone === "front" ? "grayscale brightness-[.85]" : "grayscale brightness-[.7]"
      }`}
    >
      <Image loading="eager" src={cert.image} alt={cert.imageAlt} fill sizes="(min-width: 640px) 224px, 76vw" className="object-contain" />
      <canvas ref={canvas} aria-hidden="true" style={{ opacity: 0 }} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/**
 * Certifications: the featured certificates as a fanned 3D deck beside a clean list. The deck never
 * reorders; resting on a row (hover intent, so a sweep stays calm) or focusing it swaps that certificate
 * with the one in front, and both prints change by pixel burn, so the swap reads true without any card
 * passing through another. On first view the deck fans out from a neat pile. Rows are not links.
 */
export function CertShowcase({ certs, more }: { certs: Certification[]; more: number }) {
  // Which certificate each slot shows, back to front; the first certificate starts in front.
  const [order, setOrder] = useState(() => certs.map((_, i) => certs.length - 1 - i));
  const front = order.length - 1;
  const shown = order[front];
  const ref = useRef<HTMLDivElement>(null);
  const intent = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [touched, setTouched] = useState(false);
  const still = usePrefersReducedMotion();
  // Entrance: the deck starts gathered (already so in the first paint) and fans out; when it was below
  // the fold, the rows then follow one after another.
  const phase = useEntrance(ref, { delay: 220, settle: 1400 });
  const settling = phase === "pending" || phase === "armed";

  useEffect(() => {
    certs.forEach((c) => picture(c.image)); // ready for the first burn
    return () => clearTimeout(intent.current);
  }, [certs]);

  const pick = (i: number) =>
    setOrder((o) => {
      const s = o.indexOf(i);
      if (s === front) return o;
      const next = [...o];
      [next[s], next[front]] = [next[front], next[s]];
      return next;
    });
  const rest = (i: number) => {
    clearTimeout(intent.current);
    intent.current = setTimeout(() => pick(i), 160);
  };

  return (
    <div ref={ref} className="grid items-center gap-8 sm:grid-cols-[300px_1fr] sm:gap-10">
      {/* the deck: sized and inset so the whole fan stays inside the column */}
      <div className="relative mx-auto mt-8 aspect-[1.414/1] w-[76%] max-w-[224px] [perspective:1000px] sm:mx-0 sm:ml-[44px]">
        {order.map((ci, s) => (
          <div
            key={s}
            data-testid={`cert-slot-${s}`}
            style={{
              transform: settling ? GATHERED : FAN[s % FAN.length],
              transition: phase === "go" ? `${EASE} ${s * 90}ms` : "none",
              zIndex: s + 1,
            }}
            className="cert-card absolute inset-0 origin-bottom rounded-[10px] bg-white p-1.5 shadow-[0_0_22px_rgba(0,0,0,0.5),0_30px_50px_-22px_rgba(0,0,0,0.95)] ring-1 ring-black/5 motion-reduce:transition-none!"
          >
            <Print cert={certs[ci]} still={still} tone={s !== front ? "back" : touched ? "color" : "front"} />
          </div>
        ))}
      </div>

      {/* the list */}
      <div>
        <ol
          className="m-0 list-none border-b border-border p-0"
          onMouseEnter={() => setTouched(true)}
          onMouseLeave={() => {
            clearTimeout(intent.current);
            setTouched(false);
          }}
          onFocus={() => setTouched(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setTouched(false);
          }}
        >
          {certs.map((c, i) => {
            const on = shown === i;
            return (
              <li
                key={c.slug}
                tabIndex={0}
                aria-current={on ? "true" : undefined}
                onMouseEnter={() => rest(i)}
                onFocus={() => {
                  clearTimeout(intent.current);
                  pick(i);
                }}
                // Rows only hide while the section waits below the fold ("armed"), never in the server HTML.
                style={phase === "go" ? { transitionDelay: `${180 + i * 80}ms` } : undefined}
                className={`relative flex cursor-default items-baseline gap-4 border-t border-border py-3.5 outline-none transition-[opacity,translate] ease-[cubic-bezier(.22,1,.36,1)] focus-visible:bg-hover/50 motion-reduce:transition-none ${
                  phase === "armed" ? "translate-y-2 opacity-0 duration-0" : "duration-700"
                }`}
              >
                {/* marks the row whose certificate is in front */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-5 top-[25px] h-px w-3 origin-left bg-fg transition-[scale,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] max-sm:hidden ${on ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
                />
                <span className="min-w-0 flex-1 leading-snug">
                  <span className={`text-[15px] transition-colors duration-500 ${on ? "text-fg" : "text-muted"}`}>{c.title}</span>
                  <span className="mt-0.5 block text-xs text-faint">{c.issuer}</span>
                </span>
                <span className="flex-none mono-label text-faint">{c.year}</span>
              </li>
            );
          })}
        </ol>
        <Link href="/certifications" className="mt-4 inline-block mono-label text-muted transition-colors duration-150 hover:text-fg">
          See all {certs.length + more} credentials →
        </Link>
      </div>
    </div>
  );
}
