# Selected work: folder spill (short design)

## Why
The hero and right-now card feel premium; "Selected work" must match and grab attention, so
visitors see right away that Bryan ships real projects. A first build (zigzag grid of quiet cards)
was judged too common. Bryan kept two parts of it: the shared wave light and the hover that tints
it in the app's colour. The approved look is mockup `folder-spill-v2.html` (brainstorm session
188-1797664414), inspired by a reference of cards spilling from a folder.

## Goals
- A dark frosted-glass folder, facing the viewer, with four poster cards spilling out of it.
- It plays once: closed when the section is off-screen, then the light comes up and the cards rise
  and fan out one by one when it scrolls into view.
- Hover (or keyboard focus) lifts a card, turns its logo from grey to colour, gathers the wave light
  in its brand colour, and shows its line and links in the caption under the folder.

## Non-goals
- Scroll-scrubbed animation (Bryan picked "play once").
- The Projects page keeps the old `ShelfCard` for now.

## Anti-goals
- Cards sticking far out of the folder; clutter; anything that reads as a template.

## Approaches
1. **Reuse `WaveField` with a focus point (picked, kept from the first build).** One wave system for
   the site, in sync with the right-now card.
2. A separate wave copy: rejected, it drifts apart.
3. CSS-only glow: rejected, does not look like the waves.

## Design
- **Order and fan:** Tapik leans left in front (over Omnave), Omnave stands in the centre, PondoPath
  peeks from behind, Halalan leans right. The lower part of every card hides behind the folder front.
- **Posters (grey paper, grain):** Omnave: big cropped italic serif name, "AI study app, live.";
  PondoPath: big "30", "days to a cash plan."; Tapik: dark card, name turned sideways, "one tap a
  day." along the edge; Halalan: big "800+", "voters. one school election.". Small logo (grey until
  hover) and a mono number per card. Poster text lives with the project data.
- **Folder:** dark frosted glass, lit top edge, grain, a light envelope-flap label "BRYAN" at the
  top centre, `SHIPPED` and `04 FILES` along the bottom, soft glow from its mouth.
- **Caption:** idle "4 projects, all shipped / hover a card"; on hover the project's name, line and
  `[LIVE] OPEN ↗ CASE STUDY →` (Halalan: `[CASE STUDY] READ →`). Footer link `SEE ALL PROJECTS →`.
- **Phones:** the same scene scaled down; touch gets no focus (a tap opens the card).
- **Reduced motion:** no animation; the scene appears already open.
- **Accessibility:** each card links to its project page; each card's caption links follow it in tab
  order and appear when the card has focus.
