# Personal Portfolio Design — Atharv Gupta

**Date:** 2026-12-14  
**Workspace:** `/Users/atharv/Documents/Portfolio`  
**Status:** Ready for Approval (builder check completed and resolved)

---

## 1. Intent & Why

Build a production-grade, responsive personal portfolio website for **Atharv Gupta** (B.Tech CS & AI student at Newton School of Technology, Rishihood University; AI/ML engineer, builder, and hardware/software tinkerer). The site combines two distinct visual modes connected by a deliberate transition:

1. **Phase 0 (Entry Experience):** A `100dvh` retro-CRT / generative ASCII & Unicode glyph canvas inspired strictly by the visual art style of `https://shvgvn.com/`, adapted to Atharv's AI, robotics, and systems-engineering persona. It waits indefinitely for explicit user input (`[ ENTER SYSTEM ]`, `[ SKIP INTRO ]`, `Enter`, or `Esc`) and collapses via a horizontal CRT scanline transition into the Hero.
2. **Main Portfolio (`01`–`11`, `/projects/[slug]`, and `404`):** A quiet, high-craft dark editorial showcase (`#0B0B0D` canvas, `#111115` cards, `#1E2028` 1px hairlines, restrained `#3B82F6` / `#7C3AED` accents) anchored by a layered Hero composition (`ATHARV GUPTA` display backdrop behind a transparent-background cutout portrait of Atharv).

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Single source of truth:** Store all personal metadata, links, bio, 7 projects, categorized skills, 10 achievements, 5 experience entries, education, 6 lab items, and terminal output templates in a strongly typed module (`src/data/portfolio.ts`). Swapping images, adding repo/demo URLs, or updating text requires editing only data files.
- **Zero fabricated content:** Never invent project metrics, fake implementation details, fake GitHub stats, fabricated quotes, or placeholder achievements. Unsupplied URLs, screenshots, architecture write-ups, and certificate images use explicit `null` or empty-array slots that render clean placeholder frames or intentional `"Pending"` / `"Coming Soon"` UI states.
- **Real portrait cutout:** Process the user-supplied studio portrait (`/Users/atharv/.gemini/antigravity/brain/8980ab09-544e-4a58-ae2d-5aafe1ac6621/.user_uploaded/media_1797270827567_96034124.jpg`) to remove its blue backdrop and export `public/images/atharv-hero.webp`, backed by a graceful monogram/silhouette fallback component if the file is absent or fails to load.
- **Resilient live GitHub integration:** Connect to `https://github.com/atharv-docs` via `/api/github` and Server Component preloading with response caching, loading skeletons, language breakdown, public/recent repos, contribution heatmap, and graceful fallback UI on unauthenticated rate limits.
- **Interactive developer terminal:** Provide both an embedded terminal section (`10`) and a toggleable command drawer (`Cmd/Ctrl+K` or `` ` ``) powered directly by `src/data/portfolio.ts`, with history, `Tab` autocompletion, touch command chips, and `open <project-slug>` navigation.
- **Direct contact only:** No contact form. Section `11` provides direct Email (`atharv.1atharv.1@gmail.com` with click-to-copy + `mailto:`), GitHub, LinkedIn, and a concise welcoming note for collaborations, internships, research, and engineering opportunities.

### Non-Goals
- No contact form, backend mail relay, or `/api/contact` submission endpoint.
- No auto-advancing Phase 0 timer; Phase 0 holds until the user triggers entry or skips.
- No percentage bars, star ratings, or arbitrary skill proficiency levels.
- No 3D WebGL scenes, generic SaaS marketing hero templates, or fabricated testimonials.

### Anti-Goals
- Generic "AI slop" (purple gradient washes, glowing neon cards, rainbow gradients, emoji decorations, hype copy like "revolutionize" or "10x").
- Trapping returning users on Phase 0 when navigating back from `/projects/[slug]`.
- Blocking search indexing or initial SSR content behind client-only Phase 0 gates.
- Janky layout-property animations (`width`/`height`/`margin` transitions) or animated keyboard-shortcut triggers.

---

## 3. Architectural Approaches Considered

| Approach | Summary | Tradeoffs | Decision |
| --- | --- | --- | --- |
| **A. Overlay-over-SSR (Chosen)** | Render the main portfolio via Next.js App Router SSR for full SEO/OpenGraph and immediate DOM readiness. Mount `PhaseZeroGate` as a fixed `100dvh` overlay when `sessionStorage` lacks `portfolio_intro_seen` and `prefers-reduced-motion` is false; run the CRT collapse to reveal the Hero underneath. | Requires a small pre-paint head script/class so first-time visitors do not see a flash of the Hero before Phase 0 covers the viewport. | **Selected.** Preserves SEO, zero-flash navigation, and seamless physical CRT reveal directly onto the live Hero. |
| **B. Separate `/intro` Route** | Redirect `/` to `/intro` on first visit, then `router.push('/')` on enter. | Hard route transition breaks the continuous CRT collapse reveal onto the Hero and complicates canonical indexing/back-button history. | Rejected. |
| **C. Client-Only SPA Shell** | Render Phase 0 or Portfolio conditionally in a client root without SSR page content. | Loses SSR HTML for crawlers, delays LCP, and weakens `/projects/[slug]` metadata. | Rejected. |

---

## 4. Technical Stack, Runtime & Component Boundaries

### 4.1 Tech Stack & Deployment Runtime
- **Runtime:** Standard Next.js App Router Node/Serverless SSR deployment (`next build` / `next start` / Vercel-compatible, **not** `output: 'export'`).
- **Framework:** Next.js (App Router, TypeScript) + Tailwind CSS.
- **Typography:** `Syne` or `Plus Jakarta Sans` (ExtraBold display for `ATHARV GUPTA` and section titles), `Inter` (body copy), `JetBrains Mono` (indices `01`–`11`, metadata tags, Phase 0, and terminal). Loaded via `next/font/google`.
- **Palette:** `#0B0B0D` primary canvas, `#111115` elevated cards, `#1E2028` 1px hairline borders, `#F4F4F6` primary text, `#9CA3AF` secondary text, `#3F3F46` hero sparkle accent, and restrained `#3B82F6` / `#7C3AED` active/focus highlights.
- **Motion:** `gsap` + `@gsap/react` (`useGSAP`, `ScrollTrigger`) for restrained Hero entrance choreography and scroll reveals; native CSS transitions (`transform`, `opacity`, `clip-path`, `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`) for UI interactions, `:active { transform: scale(0.97) }`, `@media (hover: hover) and (pointer: fine)` hover gating, and `prefers-reduced-motion` support.
- **Icons:** `lucide-react` (uniform 16px/18px, `strokeWidth={1.5}`) + custom minimal brand/4-point sparkle SVG marks.
- **Testing:** Vitest (unit/TDD tests for `portfolio.ts` invariants, `terminal.ts` parser & autocomplete, `github.ts` parsing & rate-limit fallback) + `playwright-cli` for live browser verification across desktop (`1440x900`) and mobile (`390x844`) viewports.

### 4.2 Module Map
```text
src/
├── data/
│   └── portfolio.ts             # Strongly typed central data store (zero fabricated content)
├── lib/
│   ├── terminal.ts              # Pure command parser, output formatter, Tab autocomplete
│   ├── github.ts                # GitHub GraphQL (optional GITHUB_TOKEN) + REST/contributions fallback + cache logic
│   └── utils.ts                 # Clipboard copy helper, formatting helpers
├── app/
│   ├── layout.tsx               # Fonts, SEO/OG metadata, custom SVG favicon, global TerminalDrawer provider
│   ├── globals.css              # Design tokens, CRT scanline/collapse styles, reduced-motion overrides
│   ├── page.tsx                 # Server Component checking public/resume.pdf & public/images/atharv-hero.webp, fetching initial GitHub snapshot, rendering PhaseZeroGate + Sections 01–11
│   ├── projects/[slug]/page.tsx # Project detail pages with generateStaticParams & per-project metadata
│   ├── not-found.tsx            # Custom 404 with subtle Phase 0 CRT/glyph callback + return/terminal triggers
│   └── api/github/route.ts      # Cached JSON proxy for atharv-docs profile, repos, languages, and contribution heatmap
└── components/
    ├── intro/
    │   └── PhaseZeroGate.tsx    # 100dvh CRT <canvas> glyph field, boot sequence, optional muted-by-default Web Audio toggle, [ ENTER SYSTEM ] / [ SKIP INTRO ]
    ├── layout/
    │   ├── Navbar.tsx           # Persistent sticky header (1px #1E2028 bottom border), active section spy, Terminal trigger, Replay Intro action
    │   └── Footer.tsx           # Minimal footer with Replay Intro trigger and direct links
    ├── sections/
    │   ├── HeroSection.tsx      # 01: z-10 ATHARV GUPTA display backdrop, z-20 cutout portrait (with fallback silhouette), #3F3F46 4-pt star, sub-hero intro strip
    │   ├── AboutSection.tsx     # 02: Conversational narrative & B.Tech CS & AI background
    │   ├── ProjectsSection.tsx  # 03: Category filter tabs + editorial cards linking to /projects/[slug]
    │   ├── SkillsSection.tsx    # 04: 5 categorized groups, monochrome/accented icons, no bars/ratings
    │   ├── AchievementsSection.tsx # 05: Tier-1 featured national/funding cards + standard cards + expandable certificate slot
    │   ├── ExperienceSection.tsx   # 06: Vertical chronological timeline
    │   ├── EducationSection.tsx # 07: Newton School of Technology, Rishihood University + Olympiad highlights
    │   ├── GitHubSection.tsx    # 08: Profile summary, contribution heatmap, repos, language breakdown, skeleton & rate-limit fallback
    │   ├── LabSection.tsx       # 09: 6 Currently Exploring / Lab cards synced with Hero ticker
    │   ├── TerminalSection.tsx  # 10: Embedded interactive developer terminal
    │   └── ContactSection.tsx   # 11: Direct Email (copy + mailto), GitHub, LinkedIn, welcoming note (no form)
    └── terminal/
        ├── TerminalCore.tsx     # Shared stateful terminal UI (history, Up/Down, Tab autocomplete, touch command chips)
        └── TerminalDrawer.tsx   # Instant (`Cmd/Ctrl+K` / `` ` ``) modal wrapper (zero open/close animation per keyboard-action rule)
```

---

## 5. Detailed Behavior Specification

### 5.1 Phase 0: CRT & Generative Glyph Entry (`PhaseZeroGate`)
- **Visuals:** Full `100dvh` fixed container (`#08080A`), subtle horizontal CRT scanlines, faint radial vignette, crisp `JetBrains Mono` typography.
- **Generative `<canvas>`:** Real-time ASCII / Unicode glyph matrix (`·`, `:`, `+`, `░`, `▒`, `▓`, `/`, `\`, `0`, `1`, `λ`, `◈`) reacting to pointer movement (parallax ripple, glyph density shift, brief chromatic aberration flicker). Respects `devicePixelRatio` and simplifies under `prefers-reduced-motion: reduce`.
- **Boot Sequence:** Fast terminal boot log lines:
  - `initializing atharv.sys`
  - `mounting ai-core`
  - `mounting embedded-bus`
  - `mounting robotics-node`
  - `mounting portfolio-ui`
  - Centerpiece reveal: `ATHARV GUPTA // CS & AI — BUILDER`
- **User-Controlled Progression:** Waits indefinitely for user input—no auto-advance timer. Interactive `[ ENTER SYSTEM ]` trigger, immediately available `[ SKIP INTRO ]` button, and `Enter` / `Esc` keyboard shortcuts.
- **Audio:** Optional Web Audio API CRT hum/click synthesizer, **muted by default** (`audioEnabled = false`), toggled via `[ AUDIO: OFF / ON ]`.
- **Transition & Persistence:** Entering triggers a ~550ms CRT horizontal scanline collapse & brief glitch reveal that fades out to reveal the Hero underneath (or instant fade under `prefers-reduced-motion`). Sets `sessionStorage.setItem('portfolio_intro_seen', '1')`. Navigating back from `/projects/[slug]` bypasses Phase 0 automatically. `Replay Intro` in Navbar/Footer clears the flag and remounts Phase 0.
- **Pre-hydration No-Flash Guard:** An inline `<script>` in `layout.tsx` checks `sessionStorage.getItem('portfolio_intro_seen')` and `matchMedia('(prefers-reduced-motion: reduce)')` before first paint and sets `data-intro="pending"` on `<html>` only when Phase 0 should show, keeping `#08080A` cover visible until `PhaseZeroGate` mounts and clears cleanly if skipped.

### 5.2 Section 01: Hero Composition & Assets
- **Portrait Cutout Pipeline:** Remove the blue studio wall background from `/Users/atharv/.gemini/antigravity/brain/8980ab09-544e-4a58-ae2d-5aafe1ac6621/.user_uploaded/media_1797270827567_96034124.jpg` and export a crisp transparent-background `public/images/atharv-hero.webp` (retaining natural studio lighting on face, glasses, and dark blazer). `HeroSection` renders `public/images/atharv-hero.webp` with an `onError` + server-checked fallback to a clean monochrome monogram/studio silhouette frame (`AG`) if the file is removed or swapped with a broken path.
- **Resume Asset (`public/resume.pdf`):** `src/data/portfolio.ts` sets `resumeUrl: '/resume.pdf'`. `src/app/page.tsx` checks `fs.existsSync(path.join(process.cwd(), 'public', 'resume.pdf'))` and passes `hasResumeFile: boolean` into `HeroSection`. When `true`, renders an active `<a href="/resume.pdf" download>` button (`Download Resume`); when `false`, renders a clearly styled, non-broken `"Resume (Coming Soon)"` control (`aria-disabled="true"`) so clicking never leads to a dead 404.
- **Layering:**
  - Deep `#0B0B0D` canvas.
  - `z-10` monumental bold white display text `ATHARV GUPTA` spanning edge-to-edge horizontally across the hero stage (stacked cleanly `ATHARV` / `GUPTA` on mobile viewports with zero horizontal overflow).
  - `z-20` centered chest-up transparent cutout (`atharv-hero.webp`) anchored to the bottom edge of the portrait stage, overlapping the middle characters of `ATHARV GUPTA`.
  - Subtle 4-point geometric star vector mark (`#3F3F46`) in the lower-right negative space.
- **Sub-Hero Intro Strip:** Directly anchored beneath the portrait stage:
  - Conversational introduction across AI/ML, Robotics, Embedded Systems, and Software Engineering + builder-first tagline.
  - Configurable availability badge + dynamic `"Currently Exploring / Currently Building"` ticker cycling through `labItems` from `portfolio.ts` (pauses on hover/focus and stops cycling under `prefers-reduced-motion`).
  - Primary actions: `Download Resume`, GitHub (`atharv-docs`), LinkedIn (`atharv-gupta2008`), Email (`atharv.1atharv.1@gmail.com` with click-to-copy feedback).

### 5.3 GitHub Integration (`atharv-docs`)
- **`/api/github` + `src/lib/github.ts`:**
  - Supports optional `process.env.GITHUB_TOKEN` (if provided, queries GitHub GraphQL API for profile, top/recent public repos, languages, and native 365-day `contributionCalendar`).
  - When `GITHUB_TOKEN` is unset (default unauthenticated mode), queries GitHub REST API (`https://api.github.com/users/atharv-docs`, `https://api.github.com/users/atharv-docs/repos?sort=updated&per_page=100`) plus `https://github-contributions-api.jogruber.de/v4/atharv-docs?y=last` for the contribution heatmap, cached via Next.js `fetch(..., { next: { revalidate: 1800 } })` and an in-memory fallback cache.
  - **Resilience:** Never fabricates counts or repos. If GitHub returns 403/429 rate-limit or network error, serves cached snapshot if present, or returns `{ status: 'rate-limited' | 'error', username: 'atharv-docs', profileUrl: 'https://github.com/atharv-docs' }` so `GitHubSection` renders a clean, honest fallback card with a direct link to `https://github.com/atharv-docs` and retry button.

---

## 6. Canonical Portfolio Data Specification (`src/data/portfolio.ts`)

Every field below comes strictly from verified user input. Any unprovided URLs, years, screenshots, certificates, or deep engineering write-ups remain `null` or `[]` until supplied by the user.

### 6.1 Identity & Links
- **Name:** `Atharv Gupta`
- **Role / Headline:** `CS & AI Student · AI/ML & Hardware/Software Builder`
- **Education:** `B.Tech in Computer Science & Artificial Intelligence`, `Newton School of Technology, Rishihood University`
- **Availability Badge:** `{ label: 'Open to internships, research & engineering collaborations', active: true }`
- **GitHub:** `https://github.com/atharv-docs` (`username: 'atharv-docs'`)
- **LinkedIn:** `https://www.linkedin.com/in/atharv-gupta2008/`
- **Email:** `atharv.1atharv.1@gmail.com`
- **Portrait Path:** `/images/atharv-hero.webp`
- **Resume Path:** `/resume.pdf`

### 6.2 About Me (`02`)
Conversational narrative covering strictly these verified themes:
- Curiosity about how technology works under the hood.
- B.Tech in Computer Science & Artificial Intelligence at Newton School of Technology, Rishihood University.
- Combining software, AI, and physical hardware to solve practical problems.
- Hands-on experimentation with AI models, IoT devices, embedded systems, and robotics.
- Hackathons, open-source development, and collaborative building.
- Current focus areas and active learning (local LLMs, agents, Raspberry Pi, robotics, homelab/Docker/networking, speech/TTS).

### 6.3 Featured Projects (`03` + `/projects/[slug]`)
Categories for filter tabs: `'All' | 'AI/ML' | 'Hardware & Robotics' | 'Web Development' | 'IoT'`.

Each project object stores: `slug`, `title`, `summary`, `categories`, `techStack` (only explicitly stated technologies/domains), `overview`, `problemStatement: string | null`, `solution: string | null`, `architecture: string | null`, `developmentProcess: string | null`, `screenshots: { src: string; alt: string }[]` (initially `[]` -> clean placeholder gallery frames), and `links: { github: string | null; demo: string | null; docs: string | null }` (cleanly hidden or labeled `"Coming Soon"` when `null`).

1. **`beatiq-heart-guard-glove`** — **BeatIQ / Heart Guard Glove**
   - Categories: `['AI/ML', 'Hardware & Robotics', 'IoT']`
   - Summary / Overview: An AI and IoT-based wearable health monitoring system focused on preventive healthcare (also recognized with a Special Award at IEEE YESIST12 2024).
   - Stated Stack Tags: `['AI/ML', 'IoT', 'Wearable Sensors']`
   - Unstated detailed sections (`problemStatement`, `solution`, `architecture`, `developmentProcess`, `screenshots`, `links`): `null` / `[]` (rendered cleanly as `"Technical documentation slot — populate in src/data/portfolio.ts"` without fabricated specs).
2. **`medsimplify`** — **MedSimplify**
   - Categories: `['AI/ML', 'Web Development']`
   - Summary / Overview: An AI-powered medical report analyzer that simplifies complex medical information using OCR and language models.
   - Stated Stack Tags: `['OCR', 'Language Models', 'AI/ML']`
3. **`emotion-buddy`** — **Emotion Buddy**
   - Categories: `['AI/ML', 'Hardware & Robotics', 'IoT']`
   - Summary / Overview: A Raspberry Pi-powered interactive companion featuring expressive animations, voice interaction, and AI integration.
   - Stated Stack Tags: `['Raspberry Pi', 'Voice Interaction', 'AI Integration']`
4. **`karigar`** — **Karigar**
   - Categories: `['AI/ML']`
   - Summary / Overview: A voice-based AI assistant using modern language models and speech technologies.
   - Stated Stack Tags: `['Language Models', 'Speech Technologies', 'Voice AI']`
5. **`valetos`** — **ValetOS**
   - Categories: `['Web Development']`
   - Summary / Overview: A QR-based digital valet management application.
   - Stated Stack Tags: `['QR Systems', 'Web Application']`
6. **`festum-informaticae`** — **Festum Informaticae**
   - Categories: `['Web Development']`
   - Summary / Overview: Event technology infrastructure, website development, and digital systems for a technology festival.
   - Stated Stack Tags: `['Web Development', 'Event Infrastructure', 'Digital Systems']`
7. **`mindmantra`** — **MindMantra**
   - Categories: `['AI/ML']`
   - Summary / Overview: A locally hosted AI chatbot developed as part of work with Arogyam Foundation.
   - Stated Stack Tags: `['Local LLMs', 'Chatbot', 'AI/ML']`

*(Note: When `problemStatement` / `solution` / `architecture` / `developmentProcess` are `null`, the `/projects/[slug]` template still renders every structured heading clearly with a quiet `"Pending detailed notes in src/data/portfolio.ts"` slot rather than inventing unverified specifications or metrics.)*

### 6.4 Technical Skills (`04`)
5 categories, zero bars/ratings:
- **Programming:** `Python`, `C`, `JavaScript`
- **AI & Machine Learning:** `LLMs`, `Ollama`, `Prompt Engineering`, `Computer Vision`
- **Embedded Systems:** `Arduino`, `ESP32`, `Raspberry Pi`, `Sensors and Microcontrollers`
- **Web Development:** `HTML`, `CSS`, `JavaScript`, `React`, `Flask`, `Tailwind CSS`
- **Development & Infrastructure:** `Git`, `GitHub`, `Docker`, `Linux`, `Cloudflare`, `Networking`

### 6.5 Achievements & Recognition (`05`)
Each entry has `id`, `title`, `recognition`, `description`, `year: string | null`, `featured: boolean`, `certificateImage: string | null` (expandable modal preview when populated, clean `"Certificate slot"` badge when `null`).

**Featured Tier-1 (5):**
1. **OlympAI MethdAI Hackathon** — All India 2nd Position in the Class 11–12 category (`featured: true`)
2. **IEEE YESIST12 2024** — Special Award for BeatIQ (`year: '2024'`, `featured: true`)
3. **UDAY Startup Investment & Ideation Program** — Received ₹50,000 through FICCI-FLO JKL, SCHEAM India, and Capital Fund, with mentorship from Prince Sharma (`featured: true`)
4. **Kreative League 2024, IIT Delhi** — Zonal Winner in the STEMpreneur category (`year: '2024'`, `featured: true`)
5. **Mathematics Olympiads** — Qualified for IOQM and RMO; appeared for INMO (`featured: true`)

**Standard Cards (5):**
6. **AUNO** — All India Rank 28 and District Topper in Technology & AI (`featured: false`)
7. **Negotium Agon 2024** — 2nd Runner-Up at Wynberg Allen (`year: '2024'`, `featured: false`)
8. **State-Level Inter-School IT Fest 2023** — 1st Position (`year: '2023'`, `featured: false`)
9. **Hackoween** — 1st Prize in the Escape Room challenge at Newton School of Technology (`featured: false`)
10. **District-Level Fencing** — District-level recognition (`featured: false`)

### 6.6 Experience & Leadership (`06`)
Chronological vertical timeline emphasizing execution:
1. **Arogyam Foundation** — *Co-Director of Digital Strategy and Communications*: digital strategy, IT support, website management, and social media communication.
2. **Festum Informaticae** — *Technology & Organising Team*: website development and digital event infrastructure for a large-scale school technology festival.
3. **SOCS – Society of Computer Scientists** — Involvement in technical events, organising activities, and collaborative initiatives.
4. **NewtonBotics** — Robotics Lab involvement with an interest in embedded systems, electronics, and robotics.
5. **Other Event Organising Experience** — Organising and participating in technology festivals, hackathons, and competitions.

### 6.7 Education (`07`)
- **Newton School of Technology, Rishihood University** — B.Tech in Computer Science & Artificial Intelligence (Current Undergraduate). Core interests: AI/ML, embedded systems, and software engineering. Academic highlights & Olympiad qualifications: IOQM, RMO, INMO appearance, AUNO AIR 28.

### 6.8 Currently Exploring / My Lab (`09`)
6 editable lab cards (also feeding the Hero ticker):
1. `Local LLMs and self-hosted AI systems`
2. `AI agents and automation`
3. `Raspberry Pi and embedded development`
4. `Robotics and hardware integration`
5. `Homelab infrastructure, Docker, and networking`
6. `Speech recognition and text-to-speech systems`

### 6.9 Interactive Terminal (`10` + Global Drawer)
- **Commands:** `help`, `about`, `projects`, `skills`, `achievements`, `experience`, `education`, `lab`, `contact`, `clear`, `open <project-slug>`.
- **Behavior:** Reads exclusively from `src/data/portfolio.ts`, supports `Up`/`Down` history, `Tab` autocompletion (both command names and project slugs after `open `), clickable quick-command chips, and zero open/close animation on `Cmd/Ctrl+K` or `` ` `` drawer toggle.

---

## 7. Architectural Calls Made (Summary for Review)

- **No auto-advance on Phase 0:** Holds on the CRT screen until the user clicks `[ ENTER SYSTEM ]` / `[ SKIP INTRO ]` or presses `Enter` / `Esc`.
- **No contact form:** Section `11` uses direct Email (copy + `mailto:`), GitHub, LinkedIn, and the opportunities note.
- **Deployment & GitHub Strategy:** Standard Next.js App Router SSR/Node server (`next build` / `next start`). `/api/github` uses optional `GITHUB_TOKEN` (GraphQL) when configured, otherwise unauthenticated GitHub REST + public contributions API with `revalidate: 1800` caching and a non-fabricated rate-limit fallback card.
- **Resume Availability Guard:** Checks `public/resume.pdf` presence on disk in the server component so the Hero CTA never links to a broken 404 before the PDF is placed.
- **Unstated Project Write-Up Fields:** Deeper `/projects/[slug]` fields not provided in the prompt (`problemStatement`, `solution`, `architecture`, `developmentProcess`, `screenshots`, `links`) are explicitly `null`/`[]` in `portfolio.ts` and render clean placeholder frames rather than fabricated specifications.
