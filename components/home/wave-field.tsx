"use client";

import { useEffect, useRef } from "react";

const CELL = 6; // CSS px per canvas pixel; the browser's smooth upscaling turns these into soft gradients

// Mostly-level bands at shallow angles: together they bend into long, gentle ribbons that run across
// the strip. Speeds are very low on purpose, so the drift only shows if you watch for it.
const BANDS = [
  { kx: 0.4, ky: 1.0, speed: 0.27, weight: 0.5 },
  { kx: -0.3, ky: 0.8, speed: -0.17, weight: 0.3 },
  { kx: 0.7, ky: 0.35, speed: 0.11, weight: 0.2 },
];
const SCALE = 0.02; // radians per px: a few streaks always fit in the short strip
const CONTRAST = 1.8;
const BREATH = 6; // seconds per breath; the host gets it as --breath (0..1) so the status dot breathes along
const STRETCH = 0.25; // squeezes x, so patches pull out into long sideways streaks

/** Brightness at (x, y), time t (seconds): the summed bands, pushed to high contrast. 0..1. */
export function wave(x: number, y: number, t: number): number {
  let v = 0;
  for (const b of BANDS) v += Math.sin((b.kx * x * STRETCH + b.ky * y) * SCALE + b.speed * t) * b.weight;
  return Math.min(1, Math.max(0, v * CONTRAST * 0.5 + 0.5));
}

/** How strongly a focus at (fx, fy) lights the spot (nx, ny): 1 on it, fading out; reaches a bit further up and down. All 0..1 fractions. */
export function glow(nx: number, ny: number, fx: number, fy: number): number {
  const dx = nx - fx;
  const dy = (ny - fy) * 0.7;
  return Math.exp(-(dx * dx + dy * dy) / 0.035);
}

/** Where the light should gather (0..1 fractions of the canvas) and the colour it takes on there. */
export type Focus = { x: number; y: number; rgb: [number, number, number] };

export type Flow = { cols: number; rows: number; dx: Float32Array; dy: Float32Array; tmp: Float32Array };

export function makeFlow(cols: number, rows: number): Flow {
  const n = cols * rows;
  return { cols, rows, dx: new Float32Array(n), dy: new Float32Array(n), tmp: new Float32Array(n) };
}

/**
 * Pushes the field along a pointer stroke: cells near (cx, cy) are displaced in the direction of
 * travel (vx, vy, in cells), with a slight sideways swirl, so the waves smear like a finger through
 * liquid. All units are cells.
 */
export function stir(f: Flow, cx: number, cy: number, vx: number, vy: number, radius: number) {
  const speed = Math.hypot(vx, vy);
  if (speed < 0.01) return;
  const r = Math.ceil(radius * 2);
  const inv = 1 / (2 * radius * radius);
  for (let j = Math.max(0, Math.floor(cy - r)); j <= Math.min(f.rows - 1, Math.ceil(cy + r)); j++) {
    for (let i = Math.max(0, Math.floor(cx - r)); i <= Math.min(f.cols - 1, Math.ceil(cx + r)); i++) {
      const ox = i - cx;
      const oy = j - cy;
      const fall = Math.exp(-(ox * ox + oy * oy) * inv);
      if (fall < 0.01) continue;
      // Which side of the stroke this cell is on decides the swirl direction.
      const turn = Math.sign(ox * vy - oy * vx) * 0.35;
      const k = j * f.cols + i;
      f.dx[k] = Math.max(-20, Math.min(20, f.dx[k] + (vx - vy * turn) * fall * 1.2));
      f.dy[k] = Math.max(-20, Math.min(20, f.dy[k] + (vy + vx * turn) * fall * 1.2));
    }
  }
}

/** One frame of settling: the displacement spreads to its neighbours and fades, so the wake heals. */
export function relax(f: Flow, keep = 0.94) {
  for (const g of [f.dx, f.dy]) {
    for (let j = 0; j < f.rows; j++) {
      for (let i = 0; i < f.cols; i++) {
        const k = j * f.cols + i;
        const l = i > 0 ? g[k - 1] : g[k];
        const r = i < f.cols - 1 ? g[k + 1] : g[k];
        const u = j > 0 ? g[k - f.cols] : g[k];
        const d = j < f.rows - 1 ? g[k + f.cols] : g[k];
        f.tmp[k] = (g[k] * 8 + l + r + u + d) * 0.0833 * keep;
      }
    }
    g.set(f.tmp);
  }
}

/**
 * Soft light that flows in wavy ribbons. Moving the pointer over the host (the nearest
 * `[data-wave-host]`) drags the ribbons along its path like a finger through liquid, and they settle
 * back after. Rendered at low resolution and stretched, so it stays smooth and cheap. Dim on the side the
 * words sit (`quiet`, or "none" for an even field); pauses off-screen; still for reduced motion. A `focus`
 * gathers the light at one spot in its colour, easing there and back.
 */
export function WaveField({
  className = "",
  quiet = "left",
  focus = null,
}: {
  className?: string;
  quiet?: "left" | "right" | "none";
  focus?: Focus | null;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef(focus);
  // Set by the drawing effect; repaints once when the focus moves while the field is still (reduced motion).
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    focusRef.current = focus;
    redrawRef.current?.();
  }, [focus]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const host = (canvas.closest("[data-wave-host]") as HTMLElement | null) ?? canvas.parentElement!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let rgb = [237, 237, 237];
    let img: ImageData | null = null;
    let flow = makeFlow(1, 1);
    let raf = 0;
    // Lifts the light when the bands drift into a dim patch, so the strip never goes blank.
    let gain = 1;
    let visible = true;
    // Pointer position in cells, and the movement gathered since the last frame.
    const ptr = { x: 0, y: 0, vx: 0, vy: 0, inside: false };
    // The focus as drawn: eases toward focusRef each frame. k is its strength (0 = no focus).
    const cur = { x: 0.5, y: 0.5, k: 0, rgb: [0, 0, 0] };
    const ease = (r: number) => {
      const f = focusRef.current;
      // From no focus, start right on the card instead of sliding in from the last spot.
      if (f && cur.k < 0.02) {
        cur.x = f.x;
        cur.y = f.y;
        cur.rgb = [...f.rgb];
      }
      if (f) {
        cur.x += (f.x - cur.x) * r;
        cur.y += (f.y - cur.y) * r;
        cur.rgb = cur.rgb.map((v, i) => v + (f.rgb[i] - v) * r);
      }
      cur.k += ((f ? 1 : 0) - cur.k) * r;
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.ceil(w / CELL));
      canvas.height = Math.max(1, Math.ceil(h / CELL));
      img = ctx.createImageData(canvas.width, canvas.height);
      flow = makeFlow(canvas.width, canvas.height);
      // The page's foreground colour, so the light is white on dark and dark on light.
      const probe = getComputedStyle(canvas).color.match(/\d+/g);
      if (probe) rgb = probe.slice(0, 3).map(Number);
    };

    const draw = (t: number) => {
      // One slow breath: 0 at rest, 1 at full (held full for reduced motion). Applied after the gain, so the auto-level cannot flatten it.
      const breath = still ? 1 : 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / BREATH);
      const lift = 0.75 + 0.45 * breath; // never below 75%, so the ribbons keep flowing between breaths
      host.style.setProperty("--breath", breath.toFixed(3));
      if (!img) return;
      const d = img.data;
      const cw = canvas.width;
      let peak = 0;
      for (let j = 0; j < canvas.height; j++) {
        const y = j * CELL;
        for (let i = 0; i < cw; i++) {
          const x = i * CELL;
          const k = j * cw + i;
          // Dim on the side where the words sit.
          const fromQuiet = quiet === "left" ? x / w : 1 - x / w;
          const side = quiet === "none" ? 1 : Math.min(1, Math.max(quiet === "left" ? 0.5 : 0.08, quiet === "left" ? (fromQuiet - 0.28) / 0.4 : (fromQuiet - 0.4) / 0.35));
          // Tapers to zero at all four edges, so the light floats with no cut line.
          const edge = Math.sin((Math.PI * x) / w) ** 1.4 * Math.sin((Math.PI * y) / h) ** 1.6;
          // Sample the waves from where the flow has carried this spot from.
          const v = wave(x - flow.dx[k] * CELL, y - flow.dy[k] * CELL, t);
          // Light only near the midline of the pattern: thin separate ribbons instead of merged blobs.
          const ribbon = (1 - Math.abs(2 * v - 1)) ** 3;
          // A soft haze under the ribbons, so the middle never goes blank when they drift apart.
          const raw = (0.3 + ribbon * 0.9) * side * edge;
          if (raw > peak) peak = raw;
          // Near the focus the light gathers (brighter) and takes on its colour.
          const near = cur.k > 0.001 ? glow(x / w, y / h, cur.x, cur.y) * cur.k : 0;
          const a = Math.min(1, raw * gain * lift * (1 + near * 1.6));
          const mix = Math.min(1, near * 1.2);
          d[k * 4] = rgb[0] + (cur.rgb[0] - rgb[0]) * mix;
          d[k * 4 + 1] = rgb[1] + (cur.rgb[1] - rgb[1]) * mix;
          d[k * 4 + 2] = rgb[2] + (cur.rgb[2] - rgb[2]) * mix;
          d[k * 4 + 3] = a * 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      gain += (Math.min(2.5, 0.55 / Math.max(peak, 0.01)) - gain) * 0.04;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      stir(flow, ptr.x, ptr.y, ptr.vx, ptr.vy, 6); // small and soft: a ripple, not a smear
      ptr.vx = 0;
      ptr.vy = 0;
      relax(flow);
      ease(0.05);
      draw(now / 1000);
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / CELL;
      const y = (e.clientY - r.top) / CELL;
      // The first move only places the pointer, so entering does not fling the waves.
      if (ptr.inside) {
        ptr.vx += x - ptr.x;
        ptr.vy += y - ptr.y;
      }
      ptr.x = x;
      ptr.y = y;
      ptr.inside = true;
    };
    const leave = () => (ptr.inside = false);

    resize();
    draw(0);
    // Still fields always paint at t = 0, so a repaint never swaps the pattern.
    const repaint = () => draw(still ? 0 : performance.now() / 1000);
    const ro = new ResizeObserver(() => {
      resize();
      repaint();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    // A theme switch changes the page colour: pick it up (resize re-reads it), or the light stays the old colour.
    const mo = new MutationObserver(() => {
      resize();
      repaint();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    redrawRef.current = still
      ? () => {
          ease(1);
          draw(0);
        }
      : null;
    if (!still) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      redrawRef.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [quiet]);

  return <canvas ref={ref} aria-hidden="true" className={`text-fg ${className}`} />;
}
