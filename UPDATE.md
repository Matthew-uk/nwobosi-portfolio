# Portfolio Update — Round 2

> **How to use this:** Save this as `UPDATE.md` in your project root, then tell Claude Code:
> *"Read UPDATE.md. Before writing any code, list every file you'll need to change and ask me any clarifying questions. Then proceed phase by phase, showing me what to check in the browser after each phase."*

---

## Context

You have already built v1 of my portfolio (Next.js 15 App Router, TypeScript, Tailwind v4, `motion`, shadcn/ui, custom CSS variables in `globals.css`). Stack is locked — **do not introduce new libraries** unless I explicitly approve.

This update has 5 goals, in order of priority:

1. **Bio & identity corrections** — several facts in the current copy are wrong.
2. **Projects data model rewrite** — projects need real URLs, real images, real client context.
3. **Project card UX overhaul** — image-led cards with grayscale→color hover, arrow button as actual link to live project.
4. **Stack section redesign** — currently looks childish (emojis), needs to feel futuristic and elegant.
5. **Bug fix** — hero "Scroll" cue is misaligned (currently bottom-left, should be bottom-center).

Work through these in 5 phases. Commit to git after each phase. Show me the browser before moving on.

---

## Phase 1 — Bio & identity corrections

These strings are scattered across the codebase. Find every occurrence and update.

### Update these facts everywhere they appear

| Field | OLD (wrong) | NEW (correct) |
|---|---|---|
| Years of experience | `3+ shipping` / `3+ Years shipping production code` | **`5+`** / **`5+ Years shipping production code`** |
| Ventures operated | `2` | **`1`** (just Roomly) |
| Students taught | `15+ Teen students taught to code` | **`40+ Students taught globally`** (Spain, England, Nigeria & more) |
| Location framing | "Port Harcourt, NG" as a hard constraint everywhere | **Keep Port Harcourt as my base, but make it clear I work globally** — see exact copy below |
| Mentions of Charis Links / LivichunTe | Present in About section | **Remove entirely.** The only venture I run is Roomly. |

### Hero badge

```
OLD: AVAILABLE FOR WORK · PORT HARCOURT, NG
NEW: AVAILABLE FOR WORK · BASED IN PORT HARCOURT · WORKING GLOBALLY
```

### Hero sub paragraph — replace fully

```
I'm Matthew Ukarionisofien — a full-stack engineer with 5+ years
shipping mobile and web products for clients across Nigeria, the US,
the UK, Spain and beyond. I specialise in React Native, Next.js,
and pragmatic systems design — currently building Roomly while
delivering client work for small businesses and large-scale platforms alike.
```

### Hero meta strip — keep 4 items, update values

```
Status   → ● Open to roles
Focus    → Mobile · Web · Backend
Based in → Port Harcourt · Working globally
Years    → 5+ shipping
```

### About section — full rewrite of the prose column

```
I'm a software engineer based in Port Harcourt, Nigeria, with a
B.Sc. in Computer Science and 5+ years shipping production code
for clients around the world — from small businesses to large-scale
platforms across Nigeria, the United States, the United Kingdom,
and Spain.

My day-to-day blends three things: building products end-to-end
(mobile and web), running Roomly — my own accommodation booking
platform for the Nigerian market — and developing curriculum and
teaching code professionally to students globally.

QUOTE (Instrument Serif italic, accent left border):
"I care less about trendy stacks and more about whether the product
ships, works, and changes something for the user."

I take on gigs of every size — from focused MVPs for early-stage
founders to long-running engagements with established teams. Track
record: finest projects, on time, end-to-end ownership.
```

### About stats grid — replace all four

```
5+      → Years shipping production code
B.Sc    → Computer Science
40+     → Students taught globally
1       → Venture operated (Roomly)
```

### Hero coords (bottom-right)

```
OLD: 04°48'N 07°02'E
     v.2026.05
NEW: PORT HARCOURT ⟶ EVERYWHERE
     v.2026.05
```

---

## Phase 2 — Projects: new data model + content

The current `Project` type does not support live URLs or images. Rewrite it and migrate.

### New `Project` type (in `lib/data.ts` or `types/index.ts`)

```ts
export type ProjectStatus = "Live" | "In progress" | "Concept";
export type ProjectSpan = "large" | "medium" | "half" | "third";

export interface Project {
  id: number;                    // 1-indexed display order
  slug: string;                  // for future detail pages
  title: string;
  tagline: string;               // short, one line, after title in card
  description: string;           // 1-2 sentences
  span: ProjectSpan;             // controls grid span
  status: ProjectStatus;
  role: string;                  // "Full-Stack · Solo Build", "Frontend Lead", etc.
  client?: string;               // "Personal", "Client (California, USA)", etc.
  category: string[];            // e.g. ["Mobile", "Full-Stack"]
  stack: string[];               // tech pills
  liveUrl?: string;              // ← NEW: the arrow button links here
  repoUrl?: string;              // optional GitHub
  caseStudyUrl?: string;         // optional internal route
  image: {
    src: string;                 // path under /public, or remote URL
    alt: string;
    focal?: "top" | "center";    // controls object-position
  };
}
```

### Replace `projects` array with EXACTLY this content

> **Important on images:** I will provide real screenshots later. For now, use the URLs below as `image.src`. If the URL is remote, add the domain to `next.config.js → images.remotePatterns`. For projects with placeholders, create them as `/public/projects/[slug]-placeholder.svg` — a clean dark SVG with the project name in Geist, accent-coloured. Don't ship Lorem Ipsum.

#### 01. Roomly  *(large, span 7)*
- **slug:** `roomly`
- **tagline:** Accommodation booking, built for Nigeria.
- **description:** Cross-platform mobile app helping users discover, book, and pay for accommodation, with interactive Mapbox navigation, route-finding, and seamless Paystack integration. Frontend, backend, and infra — solo-built and currently live.
- **status:** `Live`
- **role:** Full-Stack · Solo Build · Founder
- **client:** Personal venture
- **category:** ["Mobile", "Full-Stack", "Founder"]
- **stack:** ["React Native", "Expo", "Node.js", "Mapbox", "Paystack", "MongoDB"]
- **liveUrl:** *(ask me — I'll provide the App Store / Play Store / landing link)*
- **image:** placeholder `/public/projects/roomly-placeholder.svg` for now

#### 02. iTrustCapital  *(medium, span 5)*  ← NEW
- **slug:** `itrustcapital`
- **tagline:** Licensed brokerage platform with full trading & admin suite.
- **description:** Built a fully-integrated trading dashboard and admin panel for iTrustCapital (iTrustHoldings), a licensed brokerage firm based in Irvine, California. The platform spans copy/stock/forex/crypto trading, account tiers (Starter through Platinum), live market data, KYC, and an internal admin to oversee every user, deposit, withdrawal and trade.
- **status:** `Live`
- **role:** Full-Stack Engineer · Client Project
- **client:** Client based in Irvine, California, USA
- **category:** ["Web", "Fintech", "Full-Stack", "Dashboard"]
- **stack:** ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "REST API", "Live Market Data"]
- **liveUrl:** `https://bina-test.vercel.app/`
- **image:** Use a screenshot of the hero (https://bina-test.vercel.app/). For now placeholder; I'll capture and drop in `/public/projects/itrustcapital.jpg` after launch.

#### 03. Port2PortHub (24 Top Global Xpress)  *(half, span 6)*  ← NEW
- **slug:** `port2porthub`
- **tagline:** Worldwide logistics platform with real-time tracking.
- **description:** A full logistics platform for 24 Top Global Xpress — covering air, ocean, road freight and warehousing. I built the multi-page site plus the real-time tracking system that lets customers follow shipments end-to-end across 15+ countries.
- **status:** `Live`
- **role:** Full-Stack Engineer · Client Project
- **client:** 24 Top Global Xpress (Global)
- **category:** ["Web", "Logistics", "Real-Time"]
- **stack:** ["Next.js", "TypeScript", "Tailwind CSS", "Tracking System", "Node.js"]
- **liveUrl:** `https://www.port2porthub.com/`
- **image:** placeholder for now → `/public/projects/port2porthub.jpg` later

#### 04. SOSASA Logistics  *(half, span 6)*  ← REFRAMED
- **slug:** `sosasa-logistics`
- **tagline:** Nigerian logistics platform with backend ops dashboard.
- **description:** Full logistics platform for SOSASA — same-day and interstate delivery across Nigeria. Built the marketing site, customer-facing tracking, and a backend ops dashboard the team uses to review shipments, manage drivers, and oversee finances.
- **status:** `Live`
- **role:** Full-Stack Engineer · Client Project
- **client:** SOSASA Logistics (Nigeria)
- **category:** ["Web", "Logistics", "Dashboard"]
- **stack:** ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"]
- **liveUrl:** *(ask me — placeholder `#` until I provide)*
- **image:** placeholder for now

#### 05. FinBook  *(third, span 4)*
- **slug:** `finbook`
- **tagline:** AI accountant on WhatsApp.
- **description:** AI-powered bookkeeping app that lets small business owners log transactions through natural-language WhatsApp messages — and get instant reports.
- **status:** `In progress`
- **role:** Full-Stack · Solo Build
- **client:** Personal
- **category:** ["AI", "Fintech", "Mobile"]
- **stack:** ["React Native", "NLP", "Node.js", "Paystack"]
- **liveUrl:** undefined (in progress)
- **image:** placeholder

#### 06. EduStack — Curriculum & Teaching  *(third, span 4)*  ← REFRAMED
- **slug:** `edustack`
- **tagline:** Curriculum design for 40+ students globally.
- **description:** Designed and delivered code curriculum (HTML, CSS, JavaScript, Python) to 40+ students across Spain, England, Nigeria and beyond. Hands-on, project-based, and adapted to learner level — not lecture-style.
- **status:** `Live`
- **role:** Curriculum Developer · Instructor
- **client:** Multiple (Spain · England · Nigeria · Global)
- **category:** ["Education", "Curriculum"]
- **stack:** ["Curriculum Design", "HTML/CSS/JS", "Python", "Project-Based"]
- **liveUrl:** undefined (link a syllabus PDF if you want — placeholder `#` for now)
- **image:** placeholder

#### 07. PaystackKit  *(third, span 4)*  *(keep as concept / suggested build)*
- **slug:** `paystack-kit`
- **tagline:** DX-first Paystack SDK.
- **description:** Open-source, type-safe wrapper around Paystack's API for Node + React Native with hooks, mocks, and webhook helpers. Extracted from production code I've shipped across two client builds.
- **status:** `Concept`
- **role:** Open Source
- **client:** Community
- **category:** ["Dev Tools", "Open Source"]
- **stack:** ["TypeScript", "NPM Package", "SDK"]
- **liveUrl:** undefined
- **image:** placeholder

### Section header update

```
OLD: "Selected work · 06 projects"
NEW: "Selected work · 07 projects · Global clients"

OLD h2: Things I've *built* & things I'm *building*.
NEW h2: Shipped products for *clients globally* — and projects of my own.
```

---

## Phase 3 — Project card UX overhaul

This is the biggest visual change. Rebuild `ProjectCard` and remove the CSS-only `project-visuals/` components from the upper area — they're replaced with real images now.

### New card anatomy (top → bottom)

```
┌──────────────────────────────────────────┐
│  [STATUS PILL — top-right, floating]     │
│                                          │
│  ╔══════════════════════════════════╗   │  ← IMAGE AREA (60% of card)
│  ║                                  ║   │     - Real project image
│  ║       <project image>            ║   │     - Grayscale + 50% brightness by default
│  ║                                  ║   │     - On card hover: full color + scale 1.04
│  ║                                  ║   │     - Hover transition: 0.7s cubic-bezier(.16,1,.3,1)
│  ╚══════════════════════════════════╝   │
│                                          │
│  01 · Mobile · Full-Stack                │  ← Mono tag
│                                          │
│  Project Title           ┌─┐  ◀────────  │  ← Arrow button — NOW A REAL LINK
│  goes here large         │↗│             │     to liveUrl (opens in new tab)
│                          └─┘             │     Default: ↗
│                                          │     Hover: rotates -45° to ↑ + flips to
│  Short description...                    │     accent bg, black icon
│                                          │
│  [React Native] [Expo] [Mapbox]          │
│                                          │
│  ┌──────────────────────────────────┐    │  ← OPTIONAL meta strip
│  │ Client · California, USA         │    │     - faint mono, bottom of card
│  └──────────────────────────────────┘    │     - Only shown if client is set
└──────────────────────────────────────────┘
```

### Exact image hover behavior

Wrap the image in a div with `overflow: hidden; border-radius: inherit;`.

```tsx
<div className="card-image-wrap">
  <Image
    src={project.image.src}
    alt={project.image.alt}
    fill
    sizes="(max-width: 768px) 100vw, 50vw"
    className="card-image"
  />
  <div className="card-image-veil" />
</div>
```

```css
.card-image {
  object-fit: cover;
  object-position: var(--focal, center);
  filter: grayscale(100%) brightness(0.55) contrast(1.05);
  transform: scale(1);
  transition:
    filter 0.7s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}

.project:hover .card-image {
  filter: grayscale(0%) brightness(1) contrast(1);
  transform: scale(1.04);
}

/* A subtle accent veil that lifts on hover so the image transition feels intentional */
.card-image-veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, transparent 50%, rgba(7,7,10,0.6) 100%),
    radial-gradient(at 30% 80%, rgba(184,255,92,0.0) 0%, transparent 60%);
  transition: background 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}

.project:hover .card-image-veil {
  background:
    linear-gradient(180deg, transparent 60%, rgba(7,7,10,0.4) 100%),
    radial-gradient(at 30% 80%, rgba(184,255,92,0.18) 0%, transparent 60%);
}

@media (prefers-reduced-motion: reduce) {
  .card-image,
  .card-image-veil { transition: none; }
  .project:hover .card-image { transform: none; }
}
```

### Arrow button — make it an actual link

This is the key behavioural change. The arrow is currently decorative. Make it a `<Link>` (or `<a target="_blank">`) that navigates to `project.liveUrl`.

```tsx
{project.liveUrl ? (
  <a
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${project.title} live site in a new tab`}
    className="project-arrow"
    onClick={(e) => e.stopPropagation()}  // prevent bubbling if whole card is later clickable
  >
    <ArrowUpRight size={18} />
  </a>
) : (
  <span className="project-arrow project-arrow--disabled" aria-hidden="true">
    <ArrowUpRight size={18} />
  </span>
)}
```

Styling: the existing arrow style stays, but on hover it should:
- Background flips to `var(--accent)`, icon colour to `#07070a`
- Rotate `-45deg` (the current behaviour — keep it; this makes the arrow look like it points up)
- Add a soft glow: `box-shadow: 0 0 24px var(--accent-glow)`

The `--disabled` variant is dimmed (opacity 0.4) and not interactive — for the projects without a live URL (FinBook, PaystackKit).

### Optional client meta strip

Only render if `project.client` is set. Faint mono, bottom of the card, single line:

```
CLIENT · IRVINE, CALIFORNIA, USA
```

### A few extra ideas to elevate the cards (pick the ones that fit, don't over-design)

1. **Tilt on hover** — subtle 3D tilt (max 4° each axis) following the mouse position over the card. CSS-only with `transform-style: preserve-3d` and a `mousemove` listener. Disable on `prefers-reduced-motion`.

2. **Animated number counter on the image area** — show `01 / 07` faintly in the top-left of the image area, mono, accent. Adds a "catalogue" feel.

3. **Spotlight effect** — a radial gradient that follows the cursor inside the image area (10% accent, fades out fast). Each card feels alive. Implement with a CSS variable updated on `mousemove`.

4. **External link indicator** — when arrow is hovered, show a tiny tooltip "Open live →" appearing 8px above with a small fade-in. Only on desktop.

5. **Pill that pulses if status is "Live"** — current pill is static. Live ones get the same dot pulse the nav uses.

> **My recommendation:** ship #3 (spotlight) and #5 (pulsing live pill) in this phase. Save tilt and tooltip for a later round so we don't bloat. Get confirmation from me before adding any.

---

## Phase 4 — Stack section redesign (futuristic, professional, elegant)

The current section has icon squares with emoji-style characters (`⌘`, `{}`, `⚙`, `∞`). Remove all of them. Replace with a layout that feels like a SaaS product spec sheet, not a kid's homework.

### New approach — pick ONE of these two directions

**Direction A: "Spec sheet" (recommended — more professional, less risk)**

A single wide card per category, full-bleed, with:
- Tiny mono index (`01`, `02`, `03`, `04`) — accent colour
- Category name in Geist 600, 1.3rem, white
- A faint vertical divider
- The actual tech listed as a flowing inline list with subtle hover state on each tag (underline on hover, accent colour)
- A right-aligned faint mono descriptor (e.g. `MOBILE STACK ⟶ 4 YRS`)
- No icons. No emojis. The data is the design.

Visual:
```
01  Mobile           React Native · Expo · NativeWind · expo-router ·          MOBILE STACK ⟶ 4 YRS
                     Mapbox GL · Secure Storage · Push Notifications

02  Web              Next.js 15 · TypeScript · Tailwind v4 · Motion ·          WEB STACK ⟶ 5 YRS
                     shadcn/ui · MDX

03  Backend          Node.js · Express · MongoDB · REST APIs · JWT Auth ·      BACKEND STACK ⟶ 4 YRS
                     Paystack · Webhooks · Cron

04  Infra & Tooling  Vercel · Railway · Cloudinary · GitHub Actions ·          OPS STACK ⟶ 5 YRS
                     Cursor + Claude Code · Postman · Figma
```

Each row separated by a 1px border. On row hover: background lifts to `var(--surface-2)`, the right descriptor flips to the accent colour. Each tech tag is faintly clickable feeling (cursor: pointer, but they're just hover-styled spans).

**Direction B: "Terminal" — more characterful, slightly riskier**

A mock terminal panel with a window chrome (three dot circles in mac style — but in subdued colours, not red/yellow/green: use border colour for all three). Inside, the stack is rendered like:

```
$ matthew --stack

✦ mobile/
  ├── react-native@latest
  ├── expo@52
  ├── nativewind
  ├── @rnmapbox/maps
  └── expo-router

✦ web/
  ├── next@15
  ├── typescript@5
  ├── tailwindcss@4
  ├── motion
  └── shadcn-ui
...
```

Monospace throughout (JetBrains Mono). The `✦` is the accent colour. Tree characters are faint. A blinking cursor at the end. **Animate** the lines typing in on scroll-into-view (one character at a time, ~12ms per char, IntersectionObserver triggered). Stop animation if `prefers-reduced-motion`.

> **My recommendation:** start with Direction A. Cleaner, more recruitment-friendly, less risky. We can revisit B for v3.

### Section copy stays

```
Label: What I work with
Title: The *tools*, the *stack*, the craft.
Desc:  Pragmatic tech choices. Picked because they ship products well — not because they're trendy.
```

---

## Phase 5 — Hero scroll cue fix

### Bug

The "Scroll ↓" cue is currently `position: absolute; bottom: 3rem; left: 4vw`. It sits at bottom-left. The intent was bottom-center.

### Fix

```css
.scroll-cue {
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  /* delete the left: 4vw rule */
}
```

Verify it stays centred on resize (no overlap with `.hero-coords` at bottom-right). At ≤640px width, hide the bottom-right coords block to avoid collision:

```css
@media (max-width: 640px) {
  .hero-coords { display: none; }
}
```

---

## Cross-cutting touch-ups (do these as part of Phase 3)

- **`next.config.js`** — add `images.remotePatterns` entries for any remote image domains we use. For now we're using local `/public/projects/*` so this might be a no-op, but verify.
- **Marquee** — no change to items but the section sits awkwardly under the hero given the new copy. Add `margin-top: 6rem` (down from 8rem) so it pulls up slightly closer to the hero.
- **Section labels** — the projects label changes from "Selected work · 06 projects" to "Selected work · 07 projects · Global clients". Keep the leading line decoration.
- **Footer year** — make sure `© {new Date().getFullYear()} Matthew Ukarionisofien` is dynamic, not hardcoded to 2026.

---

## Questions to ask me BEFORE writing code

1. **Roomly live URL** — what should `liveUrl` point to? App Store, Play Store, a landing page, or omit until launched?
2. **SOSASA live URL** — was this site shipped? If so, what's the URL?
3. **Project images** — I'll provide real screenshots later. For now, OK to ship with SVG placeholders showing project name + accent gradient?
4. **Roomly placement** — keep as the large hero card, or should iTrustCapital (US client, brokerage) take the spotlight instead? Both are strong; recruiters often weight client work higher than personal ventures, so it's a real question.
5. **Stack section** — Direction A (Spec Sheet) or Direction B (Terminal)?
6. **Project arrow target** — open in new tab (`target="_blank"`) or same tab? I assume new tab (so visitor doesn't lose my portfolio), but confirm.

---

## What NOT to do

- Don't add new libraries (no GSAP, Lenis, three.js, particles.js, etc.). Motion + Tailwind + shadcn is enough.
- Don't change any copy that isn't explicitly called out here. The hero h1 ("Software engineer / building products / that ship.") stays exactly the same.
- Don't redesign the nav, hero h1, marquee, CTA, or footer. Out of scope.
- Don't generate stock photo URLs from Unsplash — use the SVG placeholder approach I described until I provide real screenshots.
- Don't silently delete the existing `project-visuals/` components — keep them in a `/legacy/` folder in case we want any for the placeholder SVGs. Just stop importing them in the card.

---

## Definition of done

Before declaring this update complete, verify all of the following yourself and then ask me to verify:

- [ ] No occurrences of `3+` years anywhere in the codebase (use grep)
- [ ] No occurrences of "Charis Links" or "LivichunTe" anywhere
- [ ] No emoji icons in the stack section
- [ ] Every project card with a `liveUrl` has a clickable arrow that opens the URL in a new tab
- [ ] Every project card without a `liveUrl` has a dimmed, non-interactive arrow
- [ ] Hover over a project image shows the grayscale→color transition + 1.04 scale
- [ ] iTrustCapital and Port2PortHub appear as projects with their real URLs wired up
- [ ] Hero "Scroll" cue is horizontally centred at the bottom of the viewport
- [ ] `npm run build` passes with zero errors
- [ ] Lighthouse Performance ≥ 90 after the update
- [ ] Tested at 375px, 768px, and 1440px

When all are green, commit with message: `update: round 2 — bio, projects, card UX, stack redesign, scroll fix`.
