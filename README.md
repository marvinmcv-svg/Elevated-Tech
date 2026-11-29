# Elevated Tech: company website

The company site for Elevated Tech, an AI solutions company in Santa Cruz de la Sierra, Bolivia. It is bilingual (Spanish by default, English), fully server-rendered for SEO, and built with Next.js, TypeScript, Tailwind CSS, GSAP and Three.js.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000 → redirects to /es or /en
```

```bash
npm run build && npm start   # production build
npm run typecheck && npm run lint
```

Deploy: import the repo in Vercel and add the environment variables below. No other config is needed.

## Environment variables

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Real domain (canonical URLs, sitemap, Open Graph). |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID. Leave empty to disable analytics. |
| `LEAD_WEBHOOK_URL` | Server-only. Every form submission is POSTed here as JSON (n8n webhook, Google Apps Script → Sheet, Zapier…). |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `true` (default) shows the yellow **TODO** badges. Set `false` for clean previews. |
| `ANTHROPIC_API_KEY` | Server-only. Powers El-IAs, the AI receptionist. Without it the chat hands visitors off to WhatsApp. |

## Pages

All pages exist in `/es` and `/en` (slugs are shared). The header, footer, lead form, preview window, WhatsApp button, El-IAs and scroll motion live once in `src/app/[locale]/layout.tsx`, so moving between pages is a fast client-side navigation.

| Page | Route | Built from |
| --- | --- | --- |
| Home | `/[locale]` | hero, stats, services, featured work, industries, process, testimonials, FAQ, contact |
| Services | `/[locale]/servicios` | every service with the live projects that show it |
| Service detail | `/[locale]/servicios/[slug]` | `services.ts` + **case studies** from `serviceCases` in `src/content/pages.ts` |
| Projects | `/[locale]/proyectos` | filterable grid of all projects |
| Case study | `/[locale]/proyectos/[key]` | `portfolio.ts`: screenshots, challenge, solution, services used, related, next project |
| Schools / Restaurants | `/[locale]/colegios`, `/[locale]/restaurantes` | the featured films and their projects |
| About / Contact | `/[locale]/nosotros`, `/[locale]/contacto` | team, values, process / lead form, FAQ |
| Leak calculator | `/[locale]/diagnostico` | `src/features/lead-funnel/` (see below) |

Copy for the inner pages is in **`src/content/pages.ts`**. Which projects appear as case studies on each service page is `serviceCases` in the same file.

## Project screenshots

Thumbnails and case-study images are real screenshots of each live site (`public/projects/<key>.webp` desktop, `<key>-m.webp` phone), listed in `src/content/screenshots.json`. Until a project has one, it shows the illustrated cover. They are captured by the **Project screenshots** GitHub Action (`.github/workflows/screenshots.yml` → `scripts/screenshots.cjs`), which runs automatically when `portfolio.ts` changes and can be run by hand (Actions → Project screenshots → Run workflow, optionally with specific project keys). It commits the images back to the branch, which redeploys the site.

## Tests

```bash
npm run build && npm run test:e2e   # Playwright: every page in both languages, navigation, forms, freeze budgets
E2E_BASE_URL=https://elevated-tech.vercel.app npm run test:e2e   # against a deployment
```

Functional tests (`tests/e2e/site.spec.ts`) run in parallel. The freeze budgets (`tests/e2e/perf.spec.ts`: no main-thread block over 250 ms while scrolling or 800 ms while starting up, and none during hero slide changes) run afterwards in their own `perf` project, one at a time, so parallel browsers don't skew the timings.

## How it works

- **Languages:** `/es` and `/en`. Visiting `/` redirects by saved choice (cookie from the ES/EN toggle), then browser language. Spanish browsers and crawlers get Spanish; everyone else gets English. All copy lives in `src/content/es.ts` (written natively) and `src/content/en.ts`.
- **Service pages:** `/[locale]/servicios/[slug]`, one per service (8 × ES/EN), statically generated with their own metadata, JSON-LD (Service, FAQ, breadcrumbs) and sitemap entries. All service copy lives in **`src/content/services.ts`**, which also feeds the home-page cards and El-IAs.
- **El-IAs (AI receptionist):** chat widget (`src/components/elias/Elias.tsx`) → `/api/chat`, which streams replies from Claude. His knowledge is generated from the site content (`src/lib/elias.ts`), so editing the copy updates what he knows. The system prompt is prompt-cached, refusals fall back server-side, and there's a basic per-IP rate limit. Events: `elias_open`, `elias_message`.
- **Lead funnel:** every "Cotiza gratis / Start your project" button opens a short form (name, business, need, optional budget/timeline). On submit it saves the lead to `/api/lead` → `LEAD_WEBHOOK_URL`, then opens WhatsApp (+591 77165787) with a prefilled message built from the answers.
- **Leak calculator (value-first lead magnet):** `/[locale]/diagnostico`, everything in `src/features/lead-funnel/`. Visitors answer 3 short steps and see, free, how much their slow replies, missing/slow website and manual work cost them per month. A qualification gate (name, business, WhatsApp + role, timeline, budget) unlocks the breakdown and the Current vs Solved delta. It shows *where* the money goes, never *how* to fix it. Qualified leads (owner/manager, this month or 1–3 months, budget ≥ Bs 3,000, or "not sure" with a leak ≥ Bs 5,000/mo) get the priority Leak Review on WhatsApp with their diagnosis pre-written; everyone else gets 3 free self-serve fixes. `/api/funnel-capture` recomputes the numbers and the qualification server-side and posts to `LEAD_WEBHOOK_URL` with `type: "leak_calculator"` and `status: "priority" | "nurture"`. Headlines (5 variants, `?h=1…5` to split-test), model assumptions, thresholds and the optional capacity line are in `funnel.config.ts`; copy (ES/EN) in `copy.ts`; math in `calculator.ts`. Entry points: home band, a link under every hero slide, header pill (xl) and mobile menu, a line under every CTA band, footer, and an exit-intent card (once per 7 days, never on the calculator or to automated browsers). Events: `funnel_trigger_click`, `funnel_start`, `funnel_step`, `funnel_estimate`, `funnel_unlock`, `funnel_bridge_click`, `funnel_popup_show`, `funnel_popup_dismiss`.
- **Analytics events** (GA4 + `dataLayer`): `whatsapp_click` (with `location`), `lead_form_open`, `lead_form_submit`, `hero_slide_change`, `language_switch`.
- **Motion:** `src/components/motion/MotionRoot.tsx` drives every scroll animation through data attributes (`data-reveal`, `data-split`, `data-count`, `data-parallax`, `data-draw`, the process timeline). Lenis handles smooth scrolling.
- **3D robot ("El Camba"):** `src/components/three/Robot.tsx` is a fully procedural robot. He changes outfit with each hero slide (see `OUTFITS`), doing a quick hop-and-spin and swapping clothes while he faces away: **camba** (sombrero de paja, green neckerchief, white shirt and trousers, tari gourd at the waist), **AI receptionist** (headset, green tie, name badge, chat bubble), **web designer** (sideways cap, hoodie, jeans, floating browser window), **teacher** (glasses, bow tie, sweater vest, khakis, book) and **chef** (toque, double-breasted coat, apron, wooden spoon). He follows the pointer with head and eyes, blinks, breathes and gestures on each slide (`GESTURE_FOR_SLIDE`). Every 25–40 s, or when clicked, he breaks into a dance, taking turns through three (`DANCES`): the **Floss**, **Orange Justice** and the **Default Dance**. `HeroScene.tsx` is loaded only after the page has loaded and gone idle, on capable devices (hardware WebGL2, no software renderer, ≥4 cores/GB, no data saver, motion allowed), and pauses when off-screen. It compiles every shader once up front (all outfits visible) so slide changes never compile mid-animation, and falls back to the stills if the device can't hold ~24 fps. Everyone else sees still renders, `public/robot/el-camba-0…4.webp` (one per outfit, cross-faded with the slides). `public/robot/walker.webp` is the little robot that walks down the process timeline. Re-render these if you change the robot: `<Robot still />` (and `<HeroScene still bare />` for a cut-out) freezes him in a neutral pose for screenshots.
- **Portfolio:** every live project lives in **`src/content/portfolio.ts`** (projects added in Nov 2026 are in `portfolio-recent.ts`, spliced in after RestoBar OS) (ES + EN: problem, solution, highlights, cover colours, real headline). `Portfolio.tsx` renders a filterable grid (GSAP Flip) of screenshot thumbnails (`ProjectThumb.tsx`, served by `next/image`); each card opens the project's case-study page. "Try it live" there opens `PreviewProvider`, a full-screen window that loads the live site at true desktop or phone size. Sites that block iframes (`embed: false`) open in a new tab. Events: `project_preview`, `project_visit`, `project_filter`.
- **Service films:** every service page opens with a ~22 s, 4-chapter film right after the hero (`#como-funciona`): the pain, then the procedure shown in one of our real products, then the result. They are live HTML compositions (`src/components/films/`: `film-kit.tsx` is the player and the animation helpers, `service-films.tsx` holds the 8 scripts in ES/EN), not video files, so they are sharp at any size and cost nothing to download. They play while on screen, pause off screen, switch to a portrait layout on phones and show still chapters with reduced motion. The home service cards link straight to them and list the live projects that use each service (`serviceCases` in `pages.ts`). Event: `film_play` (`film: service-<key>`).
- **Narrated videos:** the home page opens with a 15 s promo after the marquee, and every service page has a ~30 s narrated explainer right after its hero (`VideoSection` → `VoicedVideo`: autoplays muted with burned-in captions while on screen, "Sound on" restarts it with the voice). They are rendered from code in `videos/` with the motion-graphics skills in `.claude/skills/` and an open-source local voice (Kokoro, no API key); see `videos/README.md`. Files: `public/media/videos/<promo|service-key>-<es|en>.{mp4,jpg}`. Event: `film_play` (`film: video-<name>`, `sound: true` when unmuted).
- **Featured films (Destacado):** the schools and restaurant sections each play a 25 s HyperFrames film (`public/media/films/`, sources in `films/`, see `films/README.md`). `FilmPlayer.tsx` autoplays muted while on screen, with clickable chapters. Event: `film_play`.
- **Services:** a dark bento grid (`ServiceCards.tsx`) where every card has its own animated scene (`ServiceVisuals.tsx`: building website, live WhatsApp chat, automation flow, app notification, dashboard, design canvas, AI content generation, social growth). The scenes are HTML/CSS/SVG, so nothing to download, and only animate while on screen.
- **Process:** a vertical timeline; the robot walks down it as you scroll, the line fills behind him and each step lights up as he reaches it (`[data-timeline]` in `MotionRoot.tsx`).
- **Safety nets:** content is server-rendered and visible without JavaScript. `prefers-reduced-motion` turns off smooth scroll, reveals, autoplay and 3D. The hero slideshow has a pause button and keyboard navigation (arrow keys, Home, End).
- **SEO:** per-locale metadata, `hreflang` alternates, generated Open Graph images, JSON-LD (`ProfessionalService` + `FAQPage`), `sitemap.xml` and `robots.txt`.

## Placeholders to fill before launch

Search the code for `TODO(launch)`. Most real content goes in **one file: `src/content/media.ts`**.

| # | Item | Where |
| --- | --- | --- |
| 1 | **Logo** (svg, plus a white version for dark backgrounds) | `public/brand/`, then swap the wordmark in `src/components/ui/Logo.tsx` |
| 2 | **Team photos** (same style, lighting and backdrop for all three, 4:5 portrait) | `public/team/`, then `teamPhotos` in `media.ts` |
| 3 | **Origin story** (3–4 sentences, ES + EN) | `originStory` in `media.ts` |
| 4 | **Daniel's and Alex's bios** | `about.team` in `es.ts` / `en.ts` (set `bioTodo: false`) |
| 5 | **Client testimonials** (real quotes and/or screenshots only) | `testimonials` in `media.ts` |
| 8 | **Domain (.com) and company email** | `NEXT_PUBLIC_SITE_URL` + `email` in `src/lib/site.ts` |
| 9 | **After-launch support details** (FAQ) | `supportDetails` in `media.ts` |
| 10 | **GA4 ID and lead webhook URL** | Vercel environment variables |
| 11 | **Confirm stats** ("17 live projects", "3 cities", "2–6 weeks", "100% ownership") | `stats` in `es.ts` / `en.ts` |

There are no social icons on purpose, because there are no social accounts yet. There are no prices anywhere on the page.
