# Selected work folder spill Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Replace the zigzag Selected work (uncommitted) with the approved folder-spill scene.

**Architecture:** `SelectedWork` (components/home/selected-work.tsx) keeps its `WaveField` focus logic and is rebuilt as a stage: wave light, folder back, four absolutely placed poster cards, folder front, captions. The spill and the lift are CSS in `app/globals.css` (`.spill-card`, driven by `data-open` on the stage and `data-on` on a card). Poster text lives on `ShelfItem.poster` in `content/standouts.ts`.

**Tech Stack:** Next.js 16, React 19, Tailwind v4, vitest.

**Spec:** `docs/superpowers/specs/2026-12-18-selected-work-one-light-design.md`

## Global Constraints
- Geometry from the mockup (`.superpowers/brainstorm/188-1797664414/content/folder-spill-v2.html`): cards 168×224, bottom 190px; folder back 404×214, front 424×156, both bottom 96px. Slots (x, y, rotate, z, delay): Omnave (-34, -50, -4°, 4, .25s), PondoPath (64, -66, 8°, 1, .1s), Tapik (-150, -4, -16°, 5, .4s), Halalan (150, -2, 15°, 3, .55s).
- No commits unless Bryan asks; no Claude attribution.

## Review Focus
- No IntersectionObserver (old browsers, jsdom): the scene must open right away, never stay hidden.
- Keyboard: focusing a card shows its caption, and its links are the next tab stops.
- Touch: a tap never sets focus.
- Phone width: no sideways scroll.
- Light theme: posters and folder stay readable.

---

### Task 1: Poster data and the new SelectedWork
**Files:** `components/home/app-shelf.tsx` (`ShelfItem.poster: { kind: "serif" | "number" | "side"; text: string; note: string; tone: string; dark?: boolean }`), `content/standouts.ts`, `components/home/selected-work.tsx`, `components/home/selected-work.test.tsx`, `app/globals.css`.

- [ ] Rewrite `selected-work.test.tsx` (red): four `article`s in order; each has a `"<title>: project details"` link to `/projects/<slug>`; the stage gets `data-open` when the IntersectionObserver reports it in view, and at once when there is none; mouse `pointerenter` marks the card `data-on` and its caption shows the blurb and links (Omnave `Open` → live URL, new tab; Halalan only `Read` → case study); touch sets nothing; focusing a card's link marks it on; leaving the list clears it.
- [ ] Run `npx vitest run components/home/selected-work.test.tsx` → FAIL.
- [ ] Implement, then run `npx vitest run` → all pass; `npx eslint app components content lib`; `npm run build`.
- [ ] Screenshot check on `portfolio-dev`: desktop dark (spill plays, hover tints), phone 375 (scaled, no overflow), light theme.
