# Graph Report - bryan-portfolio  (2026-12-20)

## Corpus Check
- 157 files · ~2,197,139 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 664 nodes · 1501 edges · 41 communities (33 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 47 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f76a6676`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Portfolio Redesign: "Clean Pro"
- links/page.tsx
- Review Focus
- projects/[slug]/page.tsx
- cert-showcase.tsx
- terminal-shell.tsx
- devDependencies
- command-palette.tsx
- mdx-components.tsx
- gear-grid.tsx
- react
- Sidebar: "Quiet Panel" (short design)
- vitest
- dependencies
- package.json
- sidebar.tsx
- Lit panel: surface rework (short design)
- selected-work.tsx
- scripts
- Lit Panel Implementation Plan
- eslint.config.mjs
- next.config.ts
- vitest.config.mts
- projects/[slug]/page.tsx
- index.ts
- next
- about/page.tsx
- BackButton
- blog/[slug]/page.tsx
- a-photobooth-of-our-own.mdx
- fifty-photos-one-zip.mdx
- my-first-hackathon-solo.mdx
- wrong-strand-right-direction.mdx
- i-started-with-a-chat-window.mdx
- 2026-12-17-home-hero-redesign-design.md
- compilerOptions
- Bryan Jhade — Portfolio
- AGENTS.md
- CLAUDE.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `vitest` - 45 edges
2. `next` - 41 edges
3. `@testing-library/react` - 36 edges
4. `react` - 28 edges
5. `BackButton()` - 21 edges
6. `lucide-react` - 21 edges
7. `compilerOptions` - 16 edges
8. `getProjects()` - 15 edges
9. `Home()` - 14 edges
10. `MobileBar()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Non-goals` --references--> `ShelfCard()`  [INFERRED]
  docs/superpowers/specs/2026-12-18-selected-work-one-light-design.md → components/home/app-shelf.tsx
- `Task 9: Explore pages (Blog, Gear, Links, Resources)` --references--> `EmptyState()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/ui/empty-state.tsx
- `Task 2: Quiet Panel sidebar + gliding highlight` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-sidebar-quiet-panel.md → components/theme/theme-toggle.tsx
- `Approaches` --references--> `WaveField()`  [INFERRED]
  docs/superpowers/specs/2026-12-18-selected-work-one-light-design.md → components/home/wave-field.tsx
- `Task 8: Stack, Certifications and About pages` --references--> `SectionHeader()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/ui/section-header.tsx

## Import Cycles
- None detected.

## Communities (41 total, 8 thin omitted)

### Community 0 - "Portfolio Redesign: "Clean Pro""
Cohesion: 0.08
Nodes (23): 10. Content Bryan still needs to provide (blocking only the sections named), 11. Verification, 12. Left to the builder, 1. Intent and why, 2. Goals, non-goals, anti-goals, 3. Constraints, 4. Approaches considered, 5.1 Look (+15 more)

### Community 1 - "links/page.tsx"
Cohesion: 0.12
Nodes (21): LinkIcon(), LinkRow(), LinksPage(), metadata, host(), metadata, ResourceRow(), ResourcesPage() (+13 more)

### Community 2 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Review Focus, Sidebar "Quiet Panel" Implementation Plan, Task 1: LocalClock, Task 2: Quiet Panel sidebar + gliding highlight, Task 3: Visual check

### Community 3 - "projects/[slug]/page.tsx"
Cohesion: 0.07
Nodes (43): count(), Group(), isLive(), metadata, ProjectLink(), ProjectRow(), ProjectsPage(), Status() (+35 more)

### Community 4 - "cert-showcase.tsx"
Cohesion: 0.28
Nodes (11): burn(), CertShowcase(), FAN, fit(), loaded, picture(), Print(), Source (+3 more)

### Community 5 - "terminal-shell.tsx"
Cohesion: 0.11
Nodes (24): categories, metadata, slug(), StackPage(), push, introText(), neofetch(), stackOutput() (+16 more)

### Community 6 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, jsdom, tailwindcss, @tailwindcss/postcss, @testing-library/jest-dom, @testing-library/react (+7 more)

### Community 7 - "command-palette.tsx"
Cohesion: 0.13
Nodes (20): CommandPalette(), choose(), close(), onKeyDown(), GROUPS, Kbd(), buildItems(), PaletteGroup (+12 more)

### Community 9 - "gear-grid.tsx"
Cohesion: 0.16
Nodes (15): GearPage(), metadata, ease(), FramePlayer(), playTo(), render(), frames, GearGrid() (+7 more)

### Community 11 - "react"
Cohesion: 0.07
Nodes (36): geistMono, geistSans, metadata, newsreader, RootLayout(), getServerSnapshot(), getSnapshot(), subscribe() (+28 more)

### Community 12 - "Sidebar: "Quiet Panel" (short design)"
Cohesion: 0.29
Nodes (6): Approaches, Constraints, Design, Intent, Non-goals, Sidebar: "Quiet Panel" (short design)

### Community 13 - "vitest"
Cohesion: 0.07
Nodes (36): Home(), HOME_POSTS, homePosts, metadata, personJsonLd, websiteJsonLd, Arrow(), BlogList() (+28 more)

### Community 14 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lucide-react, @mdx-js/loader, @mdx-js/react, next, @next/mdx, react, react-dom (+2 more)

### Community 15 - "package.json"
Cohesion: 0.12
Nodes (14): name, private, version, jsdom, @mdx-js/loader, @mdx-js/react, tailwindcss, @tailwindcss/postcss (+6 more)

### Community 16 - "sidebar.tsx"
Cohesion: 0.09
Nodes (34): GetInTouch(), buildMailto(), ContactDialog(), onSubmit(), ManilaStatus(), read(), MenuIcon(), MobileBar() (+26 more)

### Community 17 - "Lit panel: surface rework (short design)"
Cohesion: 0.33
Nodes (5): Approaches considered, Design, Edge-lit sidebar: surface rework (short design), Goals / non-goals, Why

### Community 18 - "selected-work.tsx"
Cohesion: 0.07
Nodes (30): CardFace(), CardView(), close(), onKeyDown(), Opened, Poster(), SelectedWork(), SLOTS (+22 more)

### Community 19 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:watch

### Community 20 - "Lit Panel Implementation Plan"
Cohesion: 0.40
Nodes (4): Global Constraints, Lit Panel Implementation Plan, Review Focus, Task 1: Surface tokens, lit panel, calmer canvas

### Community 21 - "eslint.config.mjs"
Cohesion: 0.50
Nodes (3): eslintConfig, eslint, eslint-config-next

### Community 22 - "next.config.ts"
Cohesion: 0.50
Nodes (3): nextConfig, withMDX, @next/mdx

### Community 24 - "projects/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): Facts(), fonts, generateMetadata(), generateStaticParams(), host(), NextProject(), OutLink(), ProjectPage() (+16 more)

### Community 25 - "index.ts"
Cohesion: 0.23
Nodes (8): BlogPage(), metadata, PostGrid(), featuredPostSlug, Post, posts, minutesFor(), readingTime()

### Community 26 - "next"
Cohesion: 0.22
Nodes (7): robots(), sitemap(), staticRoutes, Global Constraints, Portfolio Redesign ("Clean Pro") Implementation Plan, SITE_URL, next

### Community 27 - "about/page.tsx"
Cohesion: 0.24
Nodes (9): AboutPage(), count(), GroupHeading(), metadata, Journey(), AboutPhoto, PHOTOS, PhotoSlots() (+1 more)

### Community 28 - "BackButton"
Cohesion: 0.33
Nodes (7): CertificationsPage(), count(), GroupHeading(), metadata, slug(), topics, BackButton()

### Community 29 - "blog/[slug]/page.tsx"
Cohesion: 0.25
Nodes (5): BlogPostPage(), dynamicParams, Props, PAGE_FRAME, postModules

### Community 30 - "a-photobooth-of-our-own.mdx"
Cohesion: 0.50
Nodes (3): From OdizeeBooth to Kisap, Getting the booth ready, Running it at Balik Eskwela

### Community 31 - "fifty-photos-one-zip.mdx"
Cohesion: 0.50
Nodes (3): A tool for work I already had, Framing the whole batch, Getting the photo quality right

### Community 32 - "my-first-hackathon-solo.mdx"
Cohesion: 0.50
Nodes (3): Presenting felt like a different level, What I wanted to say, What I would do differently

### Community 33 - "wrong-strand-right-direction.mdx"
Cohesion: 0.50
Nodes (3): Building Halalan alongside schoolwork, Finding things to build at school, What I would tell another student

### Community 43 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 145 - "Bryan Jhade — Portfolio"
Cohesion: 0.40
Nodes (4): Adding a blog post, Bryan Jhade — Portfolio, Commands, Editing content

## Knowledge Gaps
- **10 isolated node(s):** `jsdom`, `@mdx-js/loader`, `@mdx-js/react`, `tailwindcss`, `@tailwindcss/postcss` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 251 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `links/page.tsx`, `projects/[slug]/page.tsx`, `cert-showcase.tsx`, `terminal-shell.tsx`, `command-palette.tsx`, `gear-grid.tsx`, `react`, `vitest`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `next.config.ts`, `projects/[slug]/page.tsx`, `index.ts`, `about/page.tsx`, `BackButton`, `blog/[slug]/page.tsx`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **What connects `jsdom`, `@mdx-js/loader`, `@mdx-js/react` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Portfolio Redesign: "Clean Pro"` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `links/page.tsx`, `projects/[slug]/page.tsx`, `terminal-shell.tsx`, `command-palette.tsx`, `gear-grid.tsx`, `react`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `vitest.config.mts`, `projects/[slug]/page.tsx`, `index.ts`, `next`, `about/page.tsx`, `BackButton`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `links/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `links/page.tsx`, `projects/[slug]/page.tsx`, `cert-showcase.tsx`, `terminal-shell.tsx`, `command-palette.tsx`, `gear-grid.tsx`, `vitest`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `projects/[slug]/page.tsx`, `index.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `projects/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06775956284153005 - nodes in this community are weakly interconnected._