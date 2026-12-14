# Atharv Gupta Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (or superpowers:subagent-driven-development) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-grade, responsive personal portfolio website for Atharv Gupta featuring a `shvgvn.com`-inspired retro-CRT/ASCII Phase 0 intro that transitions into an editorial dark-mode portfolio (`01`–`11`), `/projects/[slug]` detail pages, live `atharv-docs` GitHub integration, interactive terminal, and custom `404`.

**Architecture:** Server-rendered Next.js App Router (`page.tsx`, `projects/[slug]/page.tsx`, `not-found.tsx`) backed by a single typed `src/data/portfolio.ts` module and pure testable logic in `src/lib/`. Phase 0 mounts as a `100dvh` fixed CRT `<canvas>` overlay guarded by a pre-paint `<head>` script and `sessionStorage`, collapsing physically to reveal the SSR-rendered Hero underneath.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, `gsap` + `@gsap/react`, `lucide-react`, Vitest, `playwright-cli`.

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-design.md`

## Global Constraints

- Single source of truth in `src/data/portfolio.ts`; zero fabricated metrics, implementation details, GitHub stats, quotes, or achievements.
- Project slugs must be exact: `beatiq`, `medsimplify`, `emotion-buddy`, `karigar`, `valetos`, `festum-informaticae`, `mindmantra`, with `// TODO` markers for user-supplied repo URLs, live demos, architecture write-ups, and screenshots.
- Phase 0 waits indefinitely for user input (`[ ENTER SYSTEM ]`, `[ SKIP INTRO ]`, `Enter`, or `Esc`), defaults audio to muted, respects `prefers-reduced-motion`, and persists completion in `sessionStorage` with a Navbar/Footer `Replay Intro` trigger.
- Contact section (`11`) has NO contact form — direct Email (`atharv.1atharv.1@gmail.com` copy + `mailto:`), GitHub (`https://github.com/atharv-docs`), LinkedIn (`https://www.linkedin.com/in/atharv-gupta2008/`), and opportunities note only.
- Technical Skills (`04`) strictly omit percentage bars, star ratings, or arbitrary proficiency levels.
- `emil-design-eng` & `unslop`: no `transition: all`, no `scale(0)` entry, no `ease-in` on UI controls, no keyboard-trigger animation on TerminalDrawer (`Cmd/Ctrl+K` / `` ` ``), gate hover transforms behind `@media (hover: hover) and (pointer: fine)`, 4px spacing discipline, uniform `lucide-react` strokes.

## Review Focus

- **Missing local assets (`public/images/atharv-hero.webp` or `public/resume.pdf`):** `HeroSection` must fall back cleanly to the `AG` studio monogram/silhouette on broken/missing portrait and render a non-404 `"Resume (Coming Soon)"` state when `public/resume.pdf` is absent.
- **GitHub API rate limits & third-party heatmap outage:** `/api/github` and `fetchGitHubData()` must return a typed degraded/rate-limited object instead of throwing or inventing counts when GitHub returns 403/429 or the contributions service fails.
- **First-visit Hero flash & back-navigation Phase 0 trap:** Pre-paint script must hide the Hero under `#08080A` before hydration on first visit, yet immediately bypass Phase 0 when `sessionStorage` has `portfolio_intro_seen === '1'` or `prefers-reduced-motion: reduce`.
- **Interactive terminal edge cases:** Empty/whitespace input, unknown commands, `open` without slug or with unknown slug, `Tab` completion across commands and `open <slug>`, and `Up`/`Down` history bounds must never crash or mutate history unexpectedly.
- **Mobile horizontal overflow on monumental `ATHARV GUPTA` display type:** Hero typography must stack `ATHARV` / `GUPTA` cleanly on narrow screens (`390px`) with zero horizontal scrollbar (`scrollWidth <= innerWidth`).

---

### Task 1: Project Scaffold, Tooling & Portrait Cutout Asset

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `src/app/globals.css`, `public/images/atharv-hero.webp`
- Test: `tests/smoke.test.ts`

**Interfaces:**
- Produces: Next.js App Router + Tailwind + GSAP + Lucide + Vitest baseline and transparent-background `public/images/atharv-hero.webp`.

- [ ] **Step 1: Create feature branch and scaffold Next.js TypeScript + Tailwind project**
  Run `git switch -c feat/portfolio`, commit spec slug update if dirty, scaffold Next.js in place (or temp dir moved into root preserving `.git` and `docs/`), and install `gsap @gsap/react lucide-react` plus `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom` as dev dependencies.
- [ ] **Step 2: Configure Vitest (`vitest.config.ts`) and `"test": "vitest run"` script in `package.json`**
  Ensure `@/*` path alias resolves to `src/*`.
- [ ] **Step 3: Write failing smoke test `tests/smoke.test.ts`**
  Verify Vitest runs and `public/images/atharv-hero.webp` exists as a valid WebP file (`fs.existsSync`).
- [ ] **Step 4: Generate transparent cutout `public/images/atharv-hero.webp` from `/Users/atharv/.gemini/antigravity/brain/8980ab09-544e-4a58-ae2d-5aafe1ac6621/.user_uploaded/media_1797270827567_96034124.jpg`**
  Use a clean segmentation/matting pipeline (Python/Pillow/rembg or Node sharp + edge-refinement, checking visually with `read_file` on the generated `.webp` to confirm crisp hair/glasses/suit edges and clean alpha transparency).
- [ ] **Step 5: Run `npm test` and confirm `tests/smoke.test.ts` passes**
- [ ] **Step 6: Commit scaffold and portrait asset**

---

### Task 2: Central Portfolio Data Layer (`src/data/portfolio.ts`)

**Files:**
- Create: `src/data/portfolio.ts`
- Test: `tests/portfolio-data.test.ts`

**Interfaces:**
- Produces: `PortfolioData`, `Project`, `ProjectCategory`, `SkillCategory`, `Achievement`, `ExperienceItem`, `EducationItem`, `LabItem`, and exported `portfolio: PortfolioData` + `PROJECT_CATEGORIES`.

- [ ] **Step 1: Write failing test `tests/portfolio-data.test.ts`**
  Assert:
  - `portfolio.identity` matches verified Name, Email (`atharv.1atharv.1@gmail.com`), GitHub (`atharv-docs`, `https://github.com/atharv-docs`), LinkedIn (`https://www.linkedin.com/in/atharv-gupta2008/`), portrait (`/images/atharv-hero.webp`), resume (`/resume.pdf`).
  - `portfolio.projects` has exact slugs in order: `['beatiq', 'medsimplify', 'emotion-buddy', 'karigar', 'valetos', 'festum-informaticae', 'mindmantra']`, each with valid `ProjectCategory[]` and nullable detail slots.
  - `portfolio.skills` has 5 categories with exact technologies and zero proficiency/percentage fields.
  - `portfolio.achievements` has 10 items with 5 `featured: true` Tier-1 recognitions.
  - `portfolio.experience` has 5 items; `portfolio.lab` has 6 items.
- [ ] **Step 2: Run `npx vitest run tests/portfolio-data.test.ts` to verify FAIL**
- [ ] **Step 3: Implement `src/data/portfolio.ts` with strict TypeScript types and clear `// TODO` markers for future repo URLs, live demos, architecture write-ups, screenshots, and certificates**
- [ ] **Step 4: Run `npx vitest run tests/portfolio-data.test.ts` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 3: Pure Terminal Command Engine (`src/lib/terminal.ts`)

**Files:**
- Create: `src/lib/terminal.ts`
- Test: `tests/terminal.test.ts`

**Interfaces:**
- Consumes: `portfolio` from `src/data/portfolio.ts`
- Produces: `TERMINAL_COMMANDS`, `TerminalAction`, `TerminalResult`, `executeTerminalCommand(input: string): TerminalResult`, `autocompleteTerminalInput(input: string): { completed: string; suggestions: string[] }`

- [ ] **Step 1: Write failing tests in `tests/terminal.test.ts`**
  Test:
  - `help`, `about`, `projects`, `skills`, `achievements`, `experience`, `education`, `lab`, `contact` read directly from `portfolio`
  - `clear` returns `{ action: { type: 'clear' } }`
  - `open beatiq` returns `{ action: { type: 'navigate', href: '/projects/beatiq' } }`
  - `open` (missing slug) and `open unknown-slug` return helpful error lines listing valid slugs
  - empty/whitespace input returns no-op lines; unknown command returns helpful `"Command not found"` line
  - `autocompleteTerminalInput('pr')` -> `'projects'`; `autocompleteTerminalInput('open em')` -> `'open emotion-buddy'`; ambiguous prefix `'e'` returns suggestions `['education', 'experience']`
- [ ] **Step 2: Run `npx vitest run tests/terminal.test.ts` to verify FAIL**
- [ ] **Step 3: Implement `src/lib/terminal.ts`**
- [ ] **Step 4: Run `npx vitest run tests/terminal.test.ts` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 4: Resilient GitHub Data Loader & `/api/github` Route

**Files:**
- Create: `src/lib/github.ts`, `src/app/api/github/route.ts`
- Test: `tests/github.test.ts`

**Interfaces:**
- Produces: `GitHubSnapshot`, `ContributionDay`, `GitHubRepoSummary`, `LanguageBreakdownItem`, `fetchGitHubSnapshot(username?: string, options?: { fetchImpl?: typeof fetch; token?: string }): Promise<GitHubSnapshot>`

- [ ] **Step 1: Write failing tests in `tests/github.test.ts`**
  Test:
  - Aggregates language breakdown accurately across non-fork public repos (`computeLanguageBreakdown`)
  - Normalizes GitHub REST user + repos + contributions JSON into `GitHubSnapshot` with `status: 'ok'`
  - Returns `status: 'rate-limited'` with zero fabricated counts when GitHub REST responds `403` / `429`
  - Gracefully handles contributions API failure (`contributions: null`, `status: 'ok'` if profile/repos succeeded)
  - Returns `status: 'error'` on network failure when no cached snapshot exists
- [ ] **Step 2: Run `npx vitest run tests/github.test.ts` to verify FAIL**
- [ ] **Step 3: Implement `src/lib/github.ts` (GraphQL path when `GITHUB_TOKEN` is set, REST + `github-contributions-api.jogruber.de` fallback, in-memory stale cache) and `src/app/api/github/route.ts`**
- [ ] **Step 4: Run `npx vitest run tests/github.test.ts` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 5: Global Design Tokens, Typography, Pre-Paint Guard, Navbar, Footer & Terminal Drawer

**Files:**
- Create: `src/lib/utils.ts`, `src/components/terminal/TerminalProvider.tsx`, `src/components/terminal/TerminalCore.tsx`, `src/components/terminal/TerminalDrawer.tsx`, `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/app/icon.svg`
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Test: `tests/terminal-ui.test.tsx`

**Interfaces:**
- Consumes: `portfolio` (`src/data/portfolio.ts`), `executeTerminalCommand`, `autocompleteTerminalInput` (`src/lib/terminal.ts`)
- Produces: `useTerminalUI()` context (`openDrawer`, `closeDrawer`, `toggleDrawer`, `replayIntro`, `introOpen`, `closeIntro`)

- [ ] **Step 1: Write failing React Testing Library test `tests/terminal-ui.test.tsx`**
  Test `TerminalCore` command execution, `Up`/`Down` history navigation, `Tab` completion, clickable chip invocation, and `TerminalDrawer` `Cmd+K` / `` ` `` open/close without crash.
- [ ] **Step 2: Run `npx vitest run tests/terminal-ui.test.tsx` to verify FAIL**
- [ ] **Step 3: Implement `globals.css` (palette, `--ease-out`, `@media (hover: hover) and (pointer: fine)`, CRT scanline/collapse animations, `prefers-reduced-motion`), `layout.tsx` (fonts: `Syne` + `Inter` + `JetBrains Mono`, SEO/OG metadata, pre-paint `sessionStorage` intro script), `TerminalProvider`, `TerminalCore`, `TerminalDrawer`, `Navbar`, `Footer`, and custom SVG `icon.svg`**
- [ ] **Step 4: Run `npx vitest run tests/terminal-ui.test.tsx` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 6: Phase 0 Retro-CRT & Generative ASCII Entry (`PhaseZeroGate`)

**Files:**
- Create: `src/components/intro/PhaseZeroGate.tsx`
- Test: `tests/phase-zero.test.tsx`

**Interfaces:**
- Consumes: `useTerminalUI()` (`introOpen`, `closeIntro`), `portfolio.identity`
- Produces: `<PhaseZeroGate />` fixed `100dvh` overlay

- [ ] **Step 1: Write failing test `tests/phase-zero.test.tsx`**
  Test:
  - Renders boot log lines (`initializing atharv.sys`, `ai-core`, `embedded-bus`, `robotics-node`, `portfolio-ui`), centerpiece (`ATHARV GUPTA // CS & AI — BUILDER`), `[ ENTER SYSTEM ]`, `[ SKIP INTRO ]`, and muted-by-default `[ AUDIO: OFF ]` toggle.
  - Does NOT auto-dismiss over time (even after advancing timers by 5000ms).
  - Clicking `[ ENTER SYSTEM ]` or `[ SKIP INTRO ]`, or pressing `Enter` / `Escape`, writes `sessionStorage.getItem('portfolio_intro_seen') === '1'` and closes Phase 0.
- [ ] **Step 2: Run `npx vitest run tests/phase-zero.test.tsx` to verify FAIL**
- [ ] **Step 3: Implement `PhaseZeroGate.tsx` with generative `<canvas>` ASCII/Unicode glyph field, pointer parallax/density ripple, optional Web Audio CRT synth (muted by default), CRT horizontal scanline collapse transition, and `prefers-reduced-motion` guard**
- [ ] **Step 4: Run `npx vitest run tests/phase-zero.test.tsx` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 7: Hero (`01`) & Core Editorial Sections (`02`–`07`)

**Files:**
- Create: `src/components/sections/HeroSection.tsx`, `src/components/sections/AboutSection.tsx`, `src/components/sections/ProjectsSection.tsx`, `src/components/sections/SkillsSection.tsx`, `src/components/sections/AchievementsSection.tsx`, `src/components/sections/ExperienceSection.tsx`, `src/components/sections/EducationSection.tsx`
- Test: `tests/sections-core.test.tsx`

**Interfaces:**
- Consumes: `portfolio` (`src/data/portfolio.ts`)
- Produces: Sections `01`–`07`, including `HeroSection({ hasResumeFile, hasPortraitFile })`, `ProjectsSection` filter tabs, `AchievementsSection` Tier-1 featured layout + certificate modal slot.

- [ ] **Step 1: Write failing test `tests/sections-core.test.tsx`**
  Test:
  - `HeroSection` renders `ATHARV GUPTA`, renders cutout portrait when `hasPortraitFile={true}`, falls back to `AG` silhouette/monogram on error or `hasPortraitFile={false}`, renders active download link when `hasResumeFile={true}` and disabled `"Resume (Coming Soon)"` when `hasResumeFile={false}`, and renders click-to-copy email + Lab ticker.
  - `ProjectsSection` filters all 7 projects cleanly across `All`, `AI/ML`, `Hardware & Robotics`, `Web Development`, `IoT`.
  - `SkillsSection` renders all 5 categories with zero percentage bars/ratings.
  - `AchievementsSection` distinguishes the 5 Tier-1 featured recognitions from standard cards.
- [ ] **Step 2: Run `npx vitest run tests/sections-core.test.tsx` to verify FAIL**
- [ ] **Step 3: Implement Sections `01`–`07` with restrained GSAP (`useGSAP`, `ScrollTrigger`) entrance choreography, clean editorial spacing, and `emil-design-eng` tactile states**
- [ ] **Step 4: Run `npx vitest run tests/sections-core.test.tsx` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 8: GitHub (`08`), Lab (`09`), Embedded Terminal (`10`), Direct Contact (`11`), Home Page, `/projects/[slug]` & `404`

**Files:**
- Create: `src/components/sections/GitHubSection.tsx`, `src/components/sections/LabSection.tsx`, `src/components/sections/TerminalSection.tsx`, `src/components/sections/ContactSection.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/not-found.tsx`
- Modify: `src/app/page.tsx`
- Test: `tests/sections-lower.test.tsx`

**Interfaces:**
- Consumes: `portfolio`, `fetchGitHubSnapshot`, `TerminalCore`, `PhaseZeroGate`
- Produces: Complete `/` route, static-param `/projects/[slug]` detail routes, and custom CRT-callback `404` page.

- [ ] **Step 1: Write failing test `tests/sections-lower.test.tsx`**
  Test:
  - `GitHubSection` renders profile/repos/heatmap/languages for `status: 'ok'`, loading skeletons when loading, and clean non-fabricated fallback UI for `status: 'rate-limited'`.
  - `ContactSection` renders direct Email (copy + `mailto:`), GitHub, LinkedIn, and opportunities note with zero `<form>` elements.
  - Project detail page helper/component renders `Overview`, `Problem Statement`, `Solution`, `Architecture`, `Technology Stack`, `Development Process`, placeholder `Screenshots Gallery`, and `"Coming Soon"` links when `null`.
- [ ] **Step 2: Run `npx vitest run tests/sections-lower.test.tsx` to verify FAIL**
- [ ] **Step 3: Implement `GitHubSection`, `LabSection`, `TerminalSection`, `ContactSection`, `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx` (with `generateStaticParams` & `generateMetadata`), and `src/app/not-found.tsx`**
- [ ] **Step 4: Run `npx vitest run tests/sections-lower.test.tsx` to verify PASS**
- [ ] **Step 5: Commit**

---

### Task 9: Full Verification (`npm test`, Typecheck, Production Build, Code Review, and Live Browser Inspection via `playwright-cli`)

**Files:**
- Verify all routes and fix any visual, responsive, console, or contrast issues found during review/browser testing.

- [ ] **Step 1: Run full unit test suite (`npm test`), TypeScript check (`npx tsc --noEmit`), and production build (`npm run build`)**
- [ ] **Step 2: Start Next.js production server (`npm run start`) and verify via `playwright-cli`**
  Check:
  - Phase 0 desktop (`1440x900`) & mobile (`390x844`): canvas glyph render, boot log, `[ ENTER SYSTEM ]`, CRT collapse transition, `sessionStorage` persistence across reload, and `Replay Intro`.
  - Main portfolio desktop & mobile: zero horizontal overflow (`scrollWidth <= innerWidth`), layered `ATHARV GUPTA` behind `atharv-hero.webp`, category filtering, Achievement cards, GitHub section rendering, Terminal (`Cmd/Ctrl+K` + embedded + `open beatiq`), `/projects/beatiq`, `/non-existent-route` (`404`), and zero console/page errors.
- [ ] **Step 3: Run `requesting-code-review` (fresh subagent code review on the branch diff) and address any Critical/Important findings with TDD**
- [ ] **Step 4: Re-run `npm test && npx tsc --noEmit && npm run build` (`verification-before-completion`)**
- [ ] **Step 5: Wrap up with `finishing-a-development-branch` summary**
