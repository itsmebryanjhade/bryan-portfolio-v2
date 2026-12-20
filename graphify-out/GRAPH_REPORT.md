# Graph Report - bryan-portfolio  (2026-12-21)

## Corpus Check
- 157 files · ~2,197,293 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .ico 1, .css 1)

## Summary
- 660 nodes · 1496 edges · 46 communities (38 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 46 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `384b3a32`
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
- index.ts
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
- projects/page.tsx
- sitemap.ts
- next
- content.ts
- cert-showcase.tsx
- Review Focus
- app-shelf.tsx
- touch-motion.test.tsx
- [slug]/page.test.tsx
- blog-list.tsx
- Home
- a-photobooth-of-our-own.mdx
- 2026-12-17-home-hero-redesign-design.md
- fifty-photos-one-zip.mdx
- vitest.config.mts
- my-first-hackathon-solo.mdx
- wrong-strand-right-direction.mdx
- i-started-with-a-chat-window.mdx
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
8. `getProjects()` - 15 edges
9. `MobileBar()` - 14 edges
10. `Home()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Task 9: Explore pages (Blog, Gear, Links, Resources)` --references--> `EmptyState()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/ui/empty-state.tsx
- `Task 8: Stack, Certifications and About pages` --references--> `SectionHeader()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/ui/section-header.tsx
- `Task 4: App shell with sidebar and mobile drawer` --references--> `isEmpty()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → lib/content.ts
- `Task 4: App shell with sidebar and mobile drawer` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-portfolio-redesign.md → components/theme/theme-toggle.tsx
- `Task 2: Quiet Panel sidebar + gliding highlight` --references--> `ThemeToggle()`  [INFERRED]
  docs/superpowers/plans/2026-11-18-sidebar-quiet-panel.md → components/theme/theme-toggle.tsx

## Import Cycles
- None detected.

## Communities (46 total, 8 thin omitted)

### Community 0 - "Portfolio Redesign: "Clean Pro""
Cohesion: 0.08
Nodes (23): 10. Content Bryan still needs to provide (blocking only the sections named), 11. Verification, 12. Left to the builder, 1. Intent and why, 2. Goals, non-goals, anti-goals, 3. Constraints, 4. Approaches considered, 5.1 Look (+15 more)

### Community 1 - "links/page.tsx"
Cohesion: 0.13
Nodes (18): CommunityCard(), LinkIcon(), LinkRow(), LinksPage(), metadata, CopyRow(), pathname, DiscordIcon() (+10 more)

### Community 2 - "projects/[slug]/page.tsx"
Cohesion: 0.23
Nodes (13): Facts(), host(), NextProject(), OutLink(), ProjectPage(), Props, Stage(), HalalanCaseStudy() (+5 more)

### Community 3 - "types.ts"
Cohesion: 0.17
Nodes (14): CertificationsPage(), count(), GroupHeading(), metadata, topics, CertGrid(), CertViewer(), badges (+6 more)

### Community 4 - "app/page.tsx"
Cohesion: 0.22
Nodes (8): HOME_POSTS, homePosts, metadata, personJsonLd, websiteJsonLd, ExperienceList(), Reveal(), experience

### Community 5 - "terminal-shell.tsx"
Cohesion: 0.17
Nodes (15): push, introText(), neofetch(), stackOutput(), whoami(), Entry, TerminalShell(), closeTerminal() (+7 more)

### Community 6 - "devDependencies"
Cohesion: 0.13
Nodes (15): devDependencies, eslint, eslint-config-next, jsdom, tailwindcss, @tailwindcss/postcss, @testing-library/jest-dom, @testing-library/react (+7 more)

### Community 7 - "index.ts"
Cohesion: 0.19
Nodes (10): BlogPage(), metadata, BlogPostPage(), dynamicParams, Props, PostGrid(), featuredPostSlug, Post (+2 more)

### Community 9 - "gear-grid.tsx"
Cohesion: 0.18
Nodes (13): ease(), FramePlayer(), playTo(), render(), frames, GearGrid(), KeyWave(), Photo() (+5 more)

### Community 11 - "react"
Cohesion: 0.08
Nodes (34): geistMono, geistSans, metadata, newsreader, RootLayout(), getServerSnapshot(), getSnapshot(), subscribe() (+26 more)

### Community 12 - "Sidebar: "Quiet Panel" (short design)"
Cohesion: 0.29
Nodes (6): Approaches, Constraints, Design, Intent, Non-goals, Sidebar: "Quiet Panel" (short design)

### Community 13 - "vitest"
Cohesion: 0.10
Nodes (20): Hero(), Stage(), NowStrip(), STACK, STACK_GROUPS, StackGroup, StackItem, StackLogos() (+12 more)

### Community 14 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, lucide-react, @mdx-js/loader, @mdx-js/react, next, @next/mdx, react, react-dom (+2 more)

### Community 15 - "package.json"
Cohesion: 0.12
Nodes (14): name, private, version, jsdom, @mdx-js/loader, @mdx-js/react, tailwindcss, @tailwindcss/postcss (+6 more)

### Community 16 - "sidebar.tsx"
Cohesion: 0.06
Nodes (54): buildMailto(), ContactDialog(), onSubmit(), ManilaStatus(), read(), CommandPalette(), choose(), close() (+46 more)

### Community 17 - "Lit panel: surface rework (short design)"
Cohesion: 0.33
Nodes (5): Approaches considered, Design, Edge-lit sidebar: surface rework (short design), Goals / non-goals, Why

### Community 18 - "selected-work.tsx"
Cohesion: 0.07
Nodes (29): CardView(), close(), onKeyDown(), Opened, SelectedWork(), SLOTS, card(), open() (+21 more)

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

### Community 23 - "projects/page.tsx"
Cohesion: 0.23
Nodes (13): count(), Group(), isLive(), LEAN, metadata, PosterBanner(), ProjectLink(), ProjectRow() (+5 more)

### Community 24 - "sitemap.ts"
Cohesion: 0.29
Nodes (6): robots(), sitemap(), staticRoutes, Global Constraints, Portfolio Redesign ("Clean Pro") Implementation Plan, SITE_URL

### Community 25 - "next"
Cohesion: 0.08
Nodes (32): AboutPage(), count(), GroupHeading(), metadata, GearPage(), metadata, host(), metadata (+24 more)

### Community 26 - "content.ts"
Cohesion: 0.21
Nodes (12): projects, standouts, tapik, Project, Task 3: Content data and derived stats, Task 4: App shell with sidebar and mobile drawer, Task 5: Home page, getCredentialCount() (+4 more)

### Community 27 - "cert-showcase.tsx"
Cohesion: 0.28
Nodes (11): burn(), CertShowcase(), FAN, fit(), loaded, picture(), Print(), Source (+3 more)

### Community 28 - "Review Focus"
Cohesion: 0.24
Nodes (8): CertCard(), issuerMark(), Review Focus, Task 11: SEO, cleanup and final verification, Task 1: Test tooling and dependencies, Task 6: Projects index and detail pages, Task 7: GitHub contributions, Task 8: Stack, Certifications and About pages

### Community 29 - "app-shelf.tsx"
Cohesion: 0.36
Nodes (7): Action, Logo(), ShelfItem, Face(), Poster(), HalalanLogo(), PosterData

### Community 30 - "touch-motion.test.tsx"
Cohesion: 0.31
Nodes (3): LIT_MS, photoGroup(), TouchMotion()

### Community 31 - "[slug]/page.test.tsx"
Cohesion: 0.32
Nodes (5): generateMetadata(), generateStaticParams(), notFound, get(), getProject()

### Community 32 - "blog-list.tsx"
Cohesion: 0.39
Nodes (4): Arrow(), BlogList(), minutesFor(), readingTime()

### Community 33 - "Home"
Cohesion: 0.48
Nodes (5): Home(), cell(), GithubActivity(), LEVEL_FILL, fetchContributions()

### Community 34 - "a-photobooth-of-our-own.mdx"
Cohesion: 0.50
Nodes (3): From OdizeeBooth to Kisap, Getting the booth ready, Running it at Balik Eskwela

### Community 36 - "fifty-photos-one-zip.mdx"
Cohesion: 0.50
Nodes (3): A tool for work I already had, Framing the whole batch, Getting the photo quality right

### Community 38 - "my-first-hackathon-solo.mdx"
Cohesion: 0.50
Nodes (3): Presenting felt like a different level, What I wanted to say, What I would do differently

### Community 39 - "wrong-strand-right-direction.mdx"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 247 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `links/page.tsx`, `projects/[slug]/page.tsx`, `types.ts`, `app/page.tsx`, `terminal-shell.tsx`, `index.ts`, `gear-grid.tsx`, `react`, `vitest`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `next.config.ts`, `projects/page.tsx`, `sitemap.ts`, `cert-showcase.tsx`, `Review Focus`, `app-shelf.tsx`, `touch-motion.test.tsx`, `blog-list.tsx`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **What connects `jsdom`, `@mdx-js/loader`, `@mdx-js/react` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Portfolio Redesign: "Clean Pro"` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `links/page.tsx`, `projects/[slug]/page.tsx`, `types.ts`, `app/page.tsx`, `terminal-shell.tsx`, `index.ts`, `gear-grid.tsx`, `react`, `package.json`, `sidebar.tsx`, `selected-work.tsx`, `projects/page.tsx`, `sitemap.ts`, `next`, `content.ts`, `Review Focus`, `touch-motion.test.tsx`, `[slug]/page.test.tsx`, `Home`, `vitest.config.mts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `links/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1349206349206349 - nodes in this community are weakly interconnected._
- **Why does `react` connect `sidebar.tsx` to `links/page.tsx`, `projects/[slug]/page.tsx`, `types.ts`, `app/page.tsx`, `terminal-shell.tsx`, `index.ts`, `gear-grid.tsx`, `react`, `package.json`, `selected-work.tsx`, `cert-showcase.tsx`, `touch-motion.test.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._