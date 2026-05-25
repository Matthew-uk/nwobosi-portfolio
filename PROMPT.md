# Portfolio Build Spec — Matthew Ukarionisofien

You are an expert frontend engineer. You are building a personal portfolio site for **Matthew Ukarionisofien** — a Nigerian software engineer in Port Harcourt who builds full-stack mobile and web products.

## Workflow you must follow

1. **Read this entire spec first.** Don't skim.
2. **Ask me clarifying questions** about anything ambiguous (logo, exact email, GitHub link, etc.) before writing any code. If something is missing, ASK — don't guess.
3. **Write a `PLAN.md`** with the full file tree, the tech versions you'll pin, and the build phases. Wait for my approval before scaffolding.
4. **Build in the phases listed below.** Commit to git after each phase. Show me what to check in the browser after each one.
5. **Never skip the responsive check.** Every section must look right at 375px, 768px, and 1440px.

## About me (use this in copy)

- **Name:** Matthew Ukarionisofien
- **Title:** Software Engineer (full-stack; mobile + web)
- **Location:** Port Harcourt, Rivers State, Nigeria
- **Education:** B.Sc. Computer Science
- **Years shipping:** 3+
- **Currently:** Building Roomly (accommodation booking, Nigerian market), teaching teens to code, running ventures (Charis Links Business Resources, LivichunTe Capitals)
- **Open to:** Full-time, contract, collaboration

## Tech stack (pin these exact versions or latest stable)

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** `motion` (the new framer-motion package — `npm i motion`)
- **Components:** shadcn/ui (only where needed — Button, Dialog for lightbox)
- **Fonts (via `next/font`):**
  - Use this font **https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lexend:wght@300;400;500;600;700;800&display=swap** or for fallback
  - Display + body: **Geist** (weights 300–800)
  - Italic accent: **Instrument Serif**
  - Mono: **JetBrains Mono**
- **Icons:** `lucide-react`
- **Deployment:** Vercel

## Design direction

This portfolio must feel **SaaS-grade, futuristic, and confident** — like a product company's marketing site, not a CV. Reference vibes: Linear, Vercel, Arc, Raycast, Cursor's own site.

### Color tokens (use as CSS vars in `globals.css`)

```css
:root {
  --bg: #07070a;
  --bg-elev: #0d0d12;
  --surface: rgba(255,255,255,0.025);
  --surface-2: rgba(255,255,255,0.05);
  --border: rgba(255,255,255,0.08);
  --border-bright: rgba(255,255,255,0.18);
  --text: #f4f4f6;
  --text-muted: #8a8a95;
  --text-faint: #50505a;
  --accent: #b8ff5c;          /* electric lime — the signature */
  --accent-glow: rgba(184,255,92,0.35);
  --accent-2: #ff6b35;         /* warm contrast for one or two visuals */
}
```

The accent (electric lime `#b8ff5c`) is the single signature. Use it sparingly — for live dots, one CTA button, italic display words, and one or two project visuals.

### Typography hierarchy

- **Display (huge headings):** Geist 700, tracking `-0.045em`, line-height `0.9–0.95`
- **Italic accent (inline poetry):** Instrument Serif italic, same size as surrounding text — used for words like *"products"*, *"shipping"*, *"building"*
- **Body:** Geist 400, line-height 1.55–1.7
- **Labels / metadata:** JetBrains Mono, uppercase, letter-spacing `0.1–0.15em`, small (0.7rem)

### Layout principles

- Max content width: 1400px
- Section padding: `8rem 4vw`
- Asymmetric grids over symmetric ones (e.g., projects grid uses 12-col with span-7 + span-5)
- Background: faint grid (80px squares, masked with radial gradient) + subtle SVG noise overlay at 0.025 opacity

## Sections (in order)

### 1. Floating pill nav
- Fixed top, centered, pill-shaped, glassmorphic (backdrop-blur 20px, rgba bg)
- Left: brand "matthew.dev" with pulsing accent dot
- Center: Work / Stack / About links
- Right: "Let's talk →" CTA pill (accent bg)
- Mobile: collapse links into hamburger; keep brand + CTA

### 2. Hero — full viewport
- **Top:** small pill badge with live dot: "AVAILABLE FOR WORK · PORT HARCOURT, NG"
- **iTyped.js or anything that has those typing effect**
- **Heading (three lines, each animates up in sequence on load):**
  > Software engineer
  > building *products*
  > that *ship*.

  Words in italics (`*products*`, `*ship*`) use Instrument Serif italic + accent color.

- **Sub paragraph (~3 lines):** "I'm Matthew Ukarionisofien — a full-stack engineer crafting mobile and web products at the intersection of React Native, Next.js, and pragmatic systems design. Currently shipping Roomly, an accommodation booking platform built for the Nigerian market."

- **Meta strip (4 columns):** Status / Focus / Based in / Years — each with a mono uppercase label above, normal value below. "Status" value has a pulsing accent dot.

- **CTAs:** Primary "See my work →" (accent bg, black text) + Secondary "Get in touch" (ghost, bordered)

- **Bottom-left:** Animated "SCROLL" cue with vertical line that pulses
- **Bottom-right:** Mono coords "04°48'N 07°02'E" + version stamp "v.2026.05"

**Animations:** Each line of the H1 rises from below with a 110% translateY overflow mask, staggered 0.15s apart. Badge, sub, meta, and buttons fadeUp staggered after.

### 3. Tech marquee
- Full-width strip, top + bottom borders
- Continuously scrolling Instrument Serif italic words: "React Native ✦ Next.js 15 ✦ TypeScript ✦ Node.js ✦ Mapbox GL ✦ MongoDB ✦ Expo ✦ Paystack ✦ Tailwind"
- The `✦` is the accent color
- Use CSS `@keyframes` (translateX -50%) with duplicated content for seamless loop

### 4. Selected work (the main event)

Header: "Selected work · 06 projects" label + h2 "Things I've *built* & things I'm *building*."

**Grid layout (12-column, asymmetric):**

| # | Project | Span | Status |
|---|---|---|---|
| 01 | **Roomly** | 7 cols (large) | Live |
| 02 | **FinBook** | 5 cols (medium) | In progress |
| 03 | **CharisLinks** | 6 cols (half) | Live |
| 04 | **EduStack** | 6 cols (half) | Live |
| 05 | **PortfolioAI** | 4 cols (third) | Concept (suggested build) |
| 06 | **ShipTrack** | 4 cols (third) | Concept (suggested build) |
| 07 | **PaystackKit** | 4 cols (third) | Concept (suggested build) |

**Each project card has:**
- Top-right floating pill: status (`Live`, `In progress`, `Concept`)
- Upper 60% of card: unique animated visual (gradient + grid + iconic shape; see project visuals below). Scales 1.05 on card hover.
- Lower content area: numbered tag (`01 · Mobile · Full-Stack`), title, description, stack pills, arrow button (top-right of title row that rotates -45° + flips to accent bg on hover).

**Project content (use exactly):**

1. **Roomly** — "Accommodation booking, built for Nigeria." — Cross-platform mobile app helping users discover, book, and pay for accommodation with interactive Mapbox navigation, route-finding, and seamless Paystack integration. Frontend, backend, and infra — solo-built. Stack: React Native, Expo, Node.js, Mapbox, Paystack, MongoDB

2. **FinBook** — "AI accountant on WhatsApp." — An AI-powered bookkeeping app that lets small business owners log transactions through natural-language WhatsApp messages — and get instant reports. Stack: React Native, NLP, Node.js, Paystack

3. **CharisLinks** — "Invoicing & document platform." — A web system for generating professional invoices, quotes, and business documents for service-based ventures. Built around real-world ops at Charis Links Business Resources. Stack: Next.js, TypeScript, PDF generation

4. **EduStack** — "Teaching teens to code." — Curriculum, projects, and live classes designed to teach HTML, CSS, JavaScript, and Python to 13–15 year-olds. Built around clarity, hands-on building, and never leaving a student behind. Stack: Curriculum, HTML/CSS/JS, Python

5. **PortfolioAI** *(suggested build)* — "One prompt, your portfolio." — A SaaS that generates dev portfolios from a GitHub username + bio prompt, deploying to Vercel in one click. Stack: Next.js, Anthropic API, Vercel

6. **ShipTrack** *(suggested build)* — "Real-time logistics dashboard." — An interstate logistics platform with live map tracking, dispatch routing, and a customer mobile app. Stack: Next.js, React Native, WebSockets

7. **PaystackKit** *(suggested build)* — "DX-first Paystack SDK." — An open-source, type-safe wrapper around Paystack's API for Node + React Native, with hooks, mocks, and webhook helpers. Stack: TypeScript, Open Source, SDK

**Project visuals (CSS-only — no images needed for v1):**
Each card's upper 60% should have a unique generative visual:
- Roomly → green grid + a teardrop-shaped map pin (bouncing slowly)
- FinBook → giant italic "FB" letters + dashed border that rotates
- CharisLinks → conic-gradient blurred halo + giant ₦ symbol
- EduStack → giant `</>` symbol + tiny binary footer text
- PortfolioAI → gradient italic "AI" + framed dashboard mock
- ShipTrack → horizontal route line that pulses across
- PaystackKit → vertical pinstripes + mono symbols

**Card scroll-in animation:** Each card uses `motion.div` with `whileInView={{ opacity: 1, y: 0 }}` from `{ opacity: 0, y: 40 }`, viewport-once, stagger by 0.08s.

### 5. Stack section ("What I work with")

Header: section label "What I work with" + h2 "The *tools*, the *stack*, the craft."

4-card grid (auto-fit minmax 220px):
- **Mobile** — React Native, Expo, NativeWind, expo-router, Mapbox GL, secure storage, push notifications.
- **Web** — Next.js 15 App Router, TypeScript, Tailwind v4, motion, shadcn/ui, MDX.
- **Backend** — Node.js, Express, MongoDB / Mongoose, REST APIs, JWT auth, Paystack, webhooks, cron.
- **Infra & Tooling** — Vercel, Railway, Cloudinary, GitHub Actions, Cursor + Claude Code, Postman, Figma.

Each card: small icon square (accent color), title, description. Hover: border → accent, lift 4px.

### 6. About section

Header: "About" label + h2 "Engineer, *educator*, builder."

Two-column (collapses on mobile):

**Left column (prose):**
- "I'm a software engineer from **Port Harcourt, Nigeria**, with a B.Sc. in Computer Science and a track record of shipping real, revenue-touching products as a solo builder."
- "My day-to-day blends three things: **building products** (mobile and web, end-to-end), **teaching teenagers to code** (HTML, CSS, JS, Python — ages 13–15), and **running ventures** (Charis Links Business Resources, LivichunTe Capitals)."
- **Pull quote (Instrument Serif italic, accent left border):** "I care less about trendy stacks and more about whether the product ships, works, and changes something for the user."
- "I'm currently open to **full-time, contract, and collaborative** roles — especially with teams building products in fintech, edtech, mobility, or developer tools."

**Right column (2x2 stats grid):**
- 3+ — Years shipping production code
- B.Sc — Computer Science
- 15+ — Teen students taught to code
- 2 — Ventures operated

Stat numbers use Instrument Serif italic, accent color, large (3.5rem).

### 7. CTA section
- Huge centered h2: "Have a product that needs *shipping*?"
- Sub: "I'm available for full-time, contract, and select collaborations. The fastest way to reach me is below."
- Two buttons: Primary "hello@matthew.dev →" (accent), Secondary "Download CV" (ghost)

### 8. Footer
- Border-top divider
- Left: "© 2026 Matthew Ukarionisofien · Crafted with care."
- Right: GitHub / LinkedIn / X / Email links (hover: accent)
- Mono font, small

## Cross-cutting features

### Custom cursor (desktop only, hide on touch)
- 8px filled accent dot, follows mouse instantly, mix-blend-mode difference
- 32px outlined ring that lags behind with `lerp 0.18` smoothing (via requestAnimationFrame)
- Dot grows to 40px on hover over links / buttons / project cards
- `@media (max-width: 900px) { body { cursor: auto } .cursor { display: none } }`

### Scroll-triggered animations
- Use `motion`'s `whileInView` with `viewport={{ once: true, margin: "-100px" }}`
- Reusable `<Reveal>` component that wraps children with fade + slide-up

### Page transitions (between routes)
- Wrap layout children in `<AnimatePresence mode="wait">`
- Fade + 8px slide-up on route change

### Accessibility
- Respect `prefers-reduced-motion` — disable cursor effects and reduce animation durations to 0.01s when the user prefers reduced motion
- All interactive elements have visible focus rings (use Tailwind `focus-visible:ring-2 ring-[var(--accent)]`)
- Color contrast on body text ≥ 4.5:1

### Responsive breakpoints
- 375px (mobile small) — single column, scaled-down hero, hidden nav links
- 768px (tablet) — 2-col project grid where possible
- 1024px+ — full asymmetric 12-col grid

## File structure to produce
