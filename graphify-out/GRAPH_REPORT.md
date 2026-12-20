# Graph Report - bryan-portfolio  (2026-12-18)

## Corpus Check
- 154 files · ~2,192,318 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 628 nodes · 1445 edges · 29 communities (23 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5db51af9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Portfolio Redesign: "Clean Pro"
- next
- theme-toggle.tsx
- projects/[slug]/page.tsx
- app/page.tsx
- terminal-shell.tsx
- devDependencies
- command-palette.tsx
- mdx-components.tsx
- gear-grid.tsx
- layout.tsx
- Sidebar: "Quiet Panel" (short design)
- vitest
- dependencies
- package.json
- sidebar.tsx
- Lit panel: surface rework (short design)
- scripts
- Lit Panel Implementation Plan
- eslint.config.mjs
- next.config.ts
- vitest.config.mts
- index.ts
- compilerOptions
- Bryan Jhade — Portfolio
- AGENTS.md
- CLAUDE.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `vitest` - 44 edges
2. `next` - 39 edges
3. `@testing-library/react` - 35 edges
4. `react` - 27 edges
5. `BackButton()` - 21 edges
6. `lucide-react` - 21 edges
7. `compilerOptions` - 16 edges
8. `MobileBar()` - 14 edges
9. `ProjectPage()` - 14 edges
10. `Home()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Task 3: Content data and derived stats` --references--> `getStats()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → lib/content.ts
- `Task 9: Explore pages (Blog, Gear, Links, Resources)` --references--> `EmptyState()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/ui/empty-state.tsx
- `Task 10: Command palette and terminal integration` --references--> `Shell()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/shell/shell.tsx
- `Task 4: App shell with sidebar and mobile drawer` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/theme/theme-toggle.tsx
- `Task 2: Quiet Panel sidebar + gliding highlight` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-sidebar-quiet-panel.md → components/theme/theme-toggle.tsx

## Import Cycles
- None detected.

## Communities (29 total, 6 thin omitted)

### Community 0 - "Portfolio Redesign: "Clean Pro""
Cohesion: 0.08
Nodes (23): 10. Content Bryan still needs to provide (blocking only the sections named), 11. Verification, 12. Left to the builder, 1. Intent and why, 2. Goals, non-goals, anti-goals, 3. Constraints, 4. Approaches considered, 5.1 Look (+15 more)

### Community 1 - "next"
Cohesion: 0.08
Nodes (35): AboutPage(), count(), GroupHeading(), metadata, BlogPage(), metadata, CertificationsPage(), count() (+27 more)

### Community 2 - "theme-toggle.tsx"
Cohesion: 0.09
Nodes (31): getServerSnapshot(), getSnapshot(), subscribe(), ThemeLamp(), warm(), getServerSnapshot(), getSnapshot(), subscribe() (+23 more)

### Community 3 - "projects/[slug]/page.tsx"
Cohesion: 0.05
Nodes (60): count(), Group(), isLive(), metadata, ProjectLink(), ProjectRow(), ProjectsPage(), Status() (+52 more)

### Community 4 - "app/page.tsx"
Cohesion: 0.08
Nodes (36): Home(), HOME_POSTS, homePosts, metadata, personJsonLd, websiteJsonLd, Action, AppShelf() (+28 more)

### Community 5 - "terminal-shell.tsx"
Cohesion: 0.17
Nodes (15): push, introText(), neofetch(), stackOutput(), whoami(), Entry, TerminalShell(), closeTerminal() (+7 more)

### Community 6 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, jsdom, tailwindcss, @tailwindcss/postcss, @testing-library/jest-dom, @testing-library/react (+7 more)

### Community 7 - "command-palette.tsx"
Cohesion: 0.14
Nodes (19): CommandPalette(), choose(), close(), onKeyDown(), GROUPS, Kbd(), buildItems(), PaletteGroup (+11 more)

### Community 9 - "gear-grid.tsx"
Cohesion: 0.18
Nodes (13): ease(), FramePlayer(), playTo(), render(), frames, GearGrid(), KeyWave(), Photo() (+5 more)

### Community 11 - "layout.tsx"
Cohesion: 0.08
Nodes (22): geistMono, geistSans, metadata, newsreader, RootLayout(), robots(), sitemap(), staticRoutes (+14 more)

### Community 12 - "Sidebar: "Quiet Panel" (short design)"
Cohesion: 0.29
Nodes (6): Approaches, Constraints, Design, Intent, Non-goals, Sidebar: "Quiet Panel" (short design)

### Community 13 - "vitest"
Cohesion: 0.09
Nodes (24): Hero(), STACK, STACK_GROUPS, Stage(), NowStrip(), StackGroup, StackItem, StackLogos() (+16 more)

### Community 14 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lucide-react, @mdx-js/loader, @mdx-js/react, next, @next/mdx, react, react-dom (+2 more)

### Community 15 - "package.json"
Cohesion: 0.12
Nodes (14): name, private, version, jsdom, @mdx-js/loader, @mdx-js/react, tailwindcss, @tailwindcss/postcss (+6 more)

### Community 16 - "sidebar.tsx"
Cohesion: 0.07
Nodes (44): LinkIcon(), LinkRow(), LinksPage(), metadata, GetInTouch(), buildMailto(), ContactDialog(), onSubmit() (+36 more)

### Community 17 - "Lit panel: surface rework (short design)"
Cohesion: 0.33
Nodes (5): Approaches considered, Design, Edge-lit sidebar: surface rework (short design), Goals / non-goals, Why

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

### Community 25 - "index.ts"
Cohesion: 0.07
Nodes (24): BlogPostPage(), dynamicParams, Props, PostGrid(), From OdizeeBooth to Kisap, Getting the booth ready, Running it at Balik Eskwela, A tool for work I already had (+16 more)

### Community 43 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 145 - "Bryan Jhade — Portfolio"
Cohesion: 0.40
Nodes (4): Adding a blog post, Bryan Jhade — Portfolio, Commands, Editing content

## Knowledge Gaps
- **10 isolated node(s):** `jsdom`, `@mdx-js/loader`, `@mdx-js/react`, `tailwindcss`, `@tailwindcss/postcss` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 233 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `theme-toggle.tsx`, `projects/[slug]/page.tsx`, `app/page.tsx`, `terminal-shell.tsx`, `command-palette.tsx`, `gear-grid.tsx`, `layout.tsx`, `vitest`, `package.json`, `sidebar.tsx`, `next.config.ts`, `index.ts`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **What connects `jsdom`, `@mdx-js/loader`, `@mdx-js/react` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Portfolio Redesign: "Clean Pro"` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `next`, `theme-toggle.tsx`, `projects/[slug]/page.tsx`, `app/page.tsx`, `terminal-shell.tsx`, `command-palette.tsx`, `gear-grid.tsx`, `layout.tsx`, `package.json`, `sidebar.tsx`, `vitest.config.mts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.07744107744107744 - nodes in this community are weakly interconnected._
- **Why does `react` connect `app/page.tsx` to `theme-toggle.tsx`, `projects/[slug]/page.tsx`, `terminal-shell.tsx`, `command-palette.tsx`, `gear-grid.tsx`, `layout.tsx`, `vitest`, `package.json`, `sidebar.tsx`, `index.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `theme-toggle.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09041835357624832 - nodes in this community are weakly interconnected._