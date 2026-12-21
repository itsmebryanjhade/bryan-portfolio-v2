# Graph Report - bryan-portfolio  (2026-12-21)

## Corpus Check
- 157 files · ~2,198,130 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 663 nodes · 1511 edges · 31 communities (24 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d03f4458`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Portfolio Redesign: "Clean Pro"
- links/page.tsx
- projects/[slug]/page.tsx
- types.ts
- app/page.tsx
- terminal-shell.tsx
- devDependencies
- touch-motion.test.tsx
- mdx-components.tsx
- gear-grid.tsx
- react
- Sidebar: "Quiet Panel" (short design)
- dependencies
- package.json
- sidebar.tsx
- Lit panel: surface rework (short design)
- selected-work.tsx
- scripts
- Lit Panel Implementation Plan
- eslint.config.mjs
- next.config.ts
- next
- next
- 2026-12-17-home-hero-redesign-design.md
- vitest.config.mts
- compilerOptions
- Bryan Jhade — Portfolio
- AGENTS.md
- CLAUDE.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `vitest` - 44 edges
2. `next` - 41 edges
3. `@testing-library/react` - 35 edges
4. `react` - 27 edges
5. `BackButton()` - 21 edges
6. `lucide-react` - 20 edges
7. `compilerOptions` - 16 edges
8. `Home()` - 15 edges
9. `getProjects()` - 15 edges
10. `MobileBar()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Task 9: Explore pages (Blog, Gear, Links, Resources)` --references--> `EmptyState()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/ui/empty-state.tsx
- `Task 4: App shell with sidebar and mobile drawer` --references--> `isEmpty()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → lib/content.ts
- `Task 4: App shell with sidebar and mobile drawer` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/theme/theme-toggle.tsx
- `Task 2: Quiet Panel sidebar + gliding highlight` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-sidebar-quiet-panel.md → components/theme/theme-toggle.tsx
- `Approaches` --references--> `WaveField()`  [INFERRED]
  docs/superpowers/specs/2026-12-18-selected-work-one-light-design.md → components/home/wave-field.tsx

## Import Cycles
- None detected.

## Communities (31 total, 7 thin omitted)

### Community 0 - "Portfolio Redesign: "Clean Pro""
Cohesion: 0.08
Nodes (23): 10. Content Bryan still needs to provide (blocking only the sections named), 11. Verification, 12. Left to the builder, 1. Intent and why, 2. Goals, non-goals, anti-goals, 3. Constraints, 4. Approaches considered, 5.1 Look (+15 more)

### Community 1 - "links/page.tsx"
Cohesion: 0.12
Nodes (22): CommunityCard(), LinkIcon(), LinkRow(), LinksPage(), metadata, Hero(), Stage(), Logo() (+14 more)

### Community 2 - "projects/[slug]/page.tsx"
Cohesion: 0.10
Nodes (27): Facts(), generateMetadata(), generateStaticParams(), host(), NextProject(), OutLink(), ProjectPage(), Props (+19 more)

### Community 3 - "types.ts"
Cohesion: 0.07
Nodes (46): count(), Group(), isLive(), LEAN, metadata, PosterBanner(), ProjectLink(), ProjectRow() (+38 more)

### Community 4 - "app/page.tsx"
Cohesion: 0.05
Nodes (49): Home(), HOME_POSTS, homePosts, metadata, personJsonLd, websiteJsonLd, Arrow(), BlogList() (+41 more)

### Community 5 - "terminal-shell.tsx"
Cohesion: 0.10
Nodes (25): categories, metadata, slug(), StackPage(), push, introText(), neofetch(), stackOutput() (+17 more)

### Community 6 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, jsdom, tailwindcss, @tailwindcss/postcss, @testing-library/jest-dom, @testing-library/react (+7 more)

### Community 7 - "touch-motion.test.tsx"
Cohesion: 0.31
Nodes (3): LIT_MS, photoGroup(), TouchMotion()

### Community 9 - "gear-grid.tsx"
Cohesion: 0.18
Nodes (13): ease(), FramePlayer(), playTo(), render(), frames, GearGrid(), KeyWave(), Photo() (+5 more)

### Community 11 - "react"
Cohesion: 0.08
Nodes (34): geistMono, geistSans, metadata, newsreader, RootLayout(), getServerSnapshot(), getSnapshot(), subscribe() (+26 more)

### Community 12 - "Sidebar: "Quiet Panel" (short design)"
Cohesion: 0.29
Nodes (6): Approaches, Constraints, Design, Intent, Non-goals, Sidebar: "Quiet Panel" (short design)

### Community 14 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lucide-react, @mdx-js/loader, @mdx-js/react, next, @next/mdx, react, react-dom (+2 more)

### Community 15 - "package.json"
Cohesion: 0.12
Nodes (14): name, private, version, jsdom, @mdx-js/loader, @mdx-js/react, tailwindcss, @tailwindcss/postcss (+6 more)

### Community 16 - "sidebar.tsx"
Cohesion: 0.05
Nodes (57): buildMailto(), ContactDialog(), onSubmit(), ManilaStatus(), read(), CommandPalette(), choose(), close() (+49 more)

### Community 17 - "Lit panel: surface rework (short design)"
Cohesion: 0.33
Nodes (5): Approaches considered, Design, Edge-lit sidebar: surface rework (short design), Goals / non-goals, Why

### Community 18 - "selected-work.tsx"
Cohesion: 0.07
Nodes (29): NowStrip(), CardView(), close(), onKeyDown(), Opened, SelectedWork(), SLOTS, card() (+21 more)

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

### Community 23 - "next"
Cohesion: 0.07
Nodes (33): BlogPage(), metadata, BlogPostPage(), dynamicParams, Props, CertificationsPage(), count(), GroupHeading() (+25 more)

### Community 25 - "next"
Cohesion: 0.16
Nodes (13): AboutPage(), count(), GroupHeading(), metadata, GetInTouch(), Journey(), AboutPhoto, PHOTOS (+5 more)

### Community 43 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 145 - "Bryan Jhade — Portfolio"
Cohesion: 0.40
Nodes (4): Adding a blog post, Bryan Jhade — Portfolio, Commands, Editing content

## Knowledge Gaps
- **10 isolated node(s):** `jsdom`, `@mdx-js/loader`, `@mdx-js/react`, `tailwindcss`, `@tailwindcss/postcss` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 247 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `links/page.tsx`, `projects/[slug]/page.tsx`, `types.ts`, `app/page.tsx`, `terminal-shell.tsx`, `touch-motion.test.tsx`, `gear-grid.tsx`, `react`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `next.config.ts`, `next`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **What connects `jsdom`, `@mdx-js/loader`, `@mdx-js/react` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Portfolio Redesign: "Clean Pro"` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `app/page.tsx` to `links/page.tsx`, `projects/[slug]/page.tsx`, `types.ts`, `terminal-shell.tsx`, `vitest.config.mts`, `touch-motion.test.tsx`, `gear-grid.tsx`, `react`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `next`, `next`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `links/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12096774193548387 - nodes in this community are weakly interconnected._
- **Why does `react` connect `sidebar.tsx` to `links/page.tsx`, `projects/[slug]/page.tsx`, `app/page.tsx`, `terminal-shell.tsx`, `touch-motion.test.tsx`, `gear-grid.tsx`, `react`, `package.json`, `selected-work.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `projects/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._