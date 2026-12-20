# Home hero redesign (short design)

**Why:** the hero felt plain. Bryan wants it more premium and unique without changing the site's fonts, background or sidebar.

**Goals**
- Text on the left, portrait stage on the right (the current stage, unchanged: cutout, dot grid, streak badge, tilt).
- Bigger serif name, role line, a short two-sentence intro, and a "More" toggle that expands the rest in place.
- Buttons: Download resume and "Selected work →" (jumps to the projects section).
- A "Stack" row of round tech logos with a hairline to the right edge.
- The "right now" strip restyled: monospace labels (Current role / Building / Learning), a value and a small subline, no icon boxes.

**Non-goals:** no new fonts, no solid card behind the text, no top status line ("Taking new projects"), no changes to other sections or tabs.

**Approaches considered**
1. Several mockup directions (editorial, poster, centered, spec sheet, cropped headshot). Bryan picked the "text left, stage right, stack row, three-column strip" mockup (`thumbnails/hero-layout-final.png`) minus its top status line.

**Decided details**
- Intro: the two sentences are `profile.intro`; `profile.introMore` is revealed by the toggle (native `<details>`, no client JS).
- Learning now reads "Backend AI · FlyRank internship" (Bryan was accepted in December 2026).
- Stack logos: Next.js, React, TypeScript, Tailwind CSS, Supabase, Gemini, from the installed `simple-icons` package.

**Left to the builder:** exact sizes and spacing, mobile stacking (stage above text on phones).
