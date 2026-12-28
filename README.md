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

Deploy: `npm run deploy` (Cloudflare Workers via OpenNext, config in `wrangler.jsonc`). Set the environment variables below as Worker variables or secrets.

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
| Home | `/[locale]` | offer-led landing page, copy in `src/content/landing.ts`: hero, stats, the deal, pains, services, case studies (problem → fix → result), AI assistants, guarantees and packages, comparison, process, FAQ, contact |
| Services | `/[locale]/servicios` | every service with the live projects that show it |
| Service detail | `/[locale]/servicios/[slug]` | `services.ts` + **case studies** from `serviceCases` in `src/content/pages.ts` |
| Projects | `/[locale]/proyectos` | filterable grid of all projects |
| Case study | `/[locale]/proyectos/[key]` | `portfolio.ts`: screenshots, challenge, solution, services used, related, next project |
| Schools / Restaurants | `/[locale]/colegios`, `/[locale]/restaurantes` | the featured films and their projects |
| About / Contact | `/[locale]/nosotros`, `/[locale]/contacto` | team, values, process / lead form, FAQ |

Copy for the inner pages is in **`src/content/pages.ts`**. Which projects appear as case studies on each service page is `serviceCases` in the same file.

## Project screenshots

Thumbnails and case-study images are real screenshots of each live site (`public/projects/<key>.webp` desktop, `<key>-m.webp` phone), listed in `src/content/screenshots.json`. Until a project has one, it shows the illustrated cover. They are captured by the **Project screenshots** GitHub Action (`.github/workflows/screenshots.yml` → `scripts/screenshots.cjs`), which captures projects without images when any `portfolio*.ts` changes and can be run by hand (Actions → Project screenshots → Run workflow, optionally with specific project keys). It commits the images back to the branch, which redeploys the site.

## Tests

```bash
npm run build && npm run test:e2e   # Playwright: every page in both languages, navigation, forms, freeze budgets
E2E_BASE_URL=https://elevated-tech.marvinmcv.workers.dev npm run test:e2e   # against a deployment
```

Functional tests (`tests/e2e/site.spec.ts`) run in parallel. The freeze budgets (`tests/e2e/perf.spec.ts`: no main-thread block over 250 ms while scrolling or 800 ms while starting up, and none during hero slide changes) run afterwards in their own `perf` project, one at a time, so parallel browsers don't skew the timings.

## How it works

- **Languages:** `/es` and `/en`. Visiting `/` redirects by saved choice (cookie from the ES/EN toggle), then browser language. Spanish browsers and crawlers get Spanish; everyone else gets English. All copy lives in `src/content/es.ts` (written natively) and `src/content/en.ts`.
- **Service pages:** `/[locale]/servicios/[slug]`, one per service (8 × ES/EN), statically generated with their own metadata, JSON-LD (Service, FAQ, breadcrumbs) and sitemap entries. All service copy lives in **`src/content/services.ts`**, which also feeds the home-page cards and El-IAs.
- **El-IAs (AI receptionist):** chat widget (`src/components/elias/Elias.tsx`) → `/api/chat`, which streams replies from Claude. His knowledge is generated from the site content (`src/lib/elias.ts`), so editing the copy updates what he knows. The system prompt is prompt-cached, refusals fall back server-side, and there's a basic per-IP rate limit. Events: `elias_open`, `elias_message`.
- **Lead funnel:** every "Cotiza gratis / Start your project" button opens a short form (name, business, need, optional budget/timeline). On submit it saves the lead to `/api/lead` → `LEAD_WEBHOOK_URL`, then opens WhatsApp (+591 77165787) with a prefilled message built from the answers.
- **Analytics events** (GA4 + `dataLayer`): `whatsapp_click` (with `location`), `lead_form_open`, `lead_form_submit`, `hero_slide_change`, `language_switch`.
- **Motion:** `src/components/motion/MotionRoot.tsx` drives every scroll animation through data attributes (`data-reveal`, `data-split`, `data-count`, `data-parallax`, `data-draw`, the process timeline). Lenis handles smooth scrolling.
- **3D robot ("El Camba"):** `src/components/three/Robot.tsx` is a fully procedural robot. He changes outfit with each hero slide (see `OUTFITS`), doing a quick hop-and-spin and swapping clothes while he faces away: **camba** (sombrero de paja, green neckerchief, white shirt and trousers, tari gourd at the waist), **AI receptionist** (headset, green tie, name badge, chat bubble), **web designer** (sideways cap, hoodie, jeans, floating browser window), **teacher** (glasses, bow tie, sweater vest, khakis, book) and **chef** (toque, double-breasted coat, apron, wooden spoon). He follows the pointer with head and eyes, blinks, breathes and gestures on each slide (`GESTURE_FOR_SLIDE`). Every 25–40 s, or when clicked, he breaks into a dance, taking turns through three (`DANCES`): the **Floss**, **Orange Justice** and the **Default Dance**. `HeroScene.tsx` is loaded only after the page has loaded and gone idle, on capable devices (hardware WebGL2, no software renderer, ≥4 cores/GB, no data saver, motion allowed), and pauses when off-screen. It compiles every shader once up front (all outfits visible) so slide changes never compile mid-animation, and falls back to the stills if the device can't hold ~24 fps. Everyone else sees still renders, `public/robot/el-camba-0…4.webp` (one per outfit, cross-faded with the slides). `public/robot/walker.webp` is the little robot that walks down the process timeline. Re-render these if you change the robot: `<Robot still />` (and `<HeroScene still bare />` for a cut-out) freezes him in a neutral pose for screenshots.
- **Portfolio:** projects live in `src/content/portfolio-new.ts` (newest launches, shown first), `portfolio-recent.ts` and **`portfolio.ts`** (type, first projects and the combined `projects` list). Mark a site that is down with `offline: true`: the case study stays, links to the site are hidden and counts drop. Each entry holds, in ES and EN, the problem, solution, highlights, cover colours, real headline. `Portfolio.tsx` renders a filterable grid (GSAP Flip) of screenshot thumbnails (`ProjectThumb.tsx`, served by `next/image`); each card opens the project's case-study page. "Try it live" there opens `PreviewProvider`, a full-screen window that loads the live site at true desktop or phone size. Sites that block iframes (`embed: false`) open in a new tab. Events: `project_preview`, `project_visit`, `project_filter`.
- **Logo:** the up-arrow roof. Every file (SVG, PNG, app icon, avatar) is in `public/brand/`, generated by `scripts/brand-logo.py`; `src/components/ui/Logo.tsx` draws it on the site.
- **Featured films (Destacado):** the schools and restaurant sections each open with a launch film with sound, and so do the home page (`brand`) and the web, UX, AI, automation, apps and systems service pages (`FilmSection.tsx`, `serviceFilm` in `portfolio.ts`). Videos are in `public/media/films/`, sources in `films/launch/`, see `films/README.md`. `FilmPlayer.tsx` autoplays muted while on screen, with a sound button and clickable chapters. Events: `film_play`, `film_sound`.
- **Services:** each service owns one colour (`src/content/service-colors.ts`, all text pairs meet AA) and one motion graphic (`src/components/services/ServiceScene.tsx`), built from our real client screenshots and El Camba. The same scene is used in the home grid (`ServiceCards.tsx`), the stacking panels on `/servicios` (`ServicePanels.tsx`) and the service page hero. The markup is the finished picture; `useScene.ts` adds a GSAP loop that is built just before the scene scrolls into view, runs only while visible, and is skipped for reduced motion.
- **Process:** a vertical timeline; the robot walks down it as you scroll, the line fills behind him and each step lights up as he reaches it (`[data-timeline]` in `MotionRoot.tsx`).
- **Safety nets:** content is server-rendered and visible without JavaScript. `prefers-reduced-motion` turns off smooth scroll, reveals, autoplay and 3D. The hero slideshow has a pause button and keyboard navigation (arrow keys, Home, End).
- **SEO:** per-locale metadata, `hreflang` alternates, generated Open Graph images, JSON-LD (`ProfessionalService` + `FAQPage`), `sitemap.xml` and `robots.txt`.

## Placeholders to fill before launch

Search the code for `TODO(launch)`. Most real content goes in **one file: `src/content/media.ts`**.

| # | Item | Where |
| --- | --- | --- |
| 2 | **Team photos** (same style, lighting and backdrop for all three, 4:5 portrait) | `public/team/`, then `teamPhotos` in `media.ts` |
| 3 | **Origin story** (3–4 sentences, ES + EN) | `originStory` in `media.ts` |
| 4 | **Daniel's and Alex's bios** | `about.team` in `es.ts` / `en.ts` (set `bioTodo: false`) |
| 5 | **Client testimonials** (real quotes and/or screenshots only) | `testimonials` in `media.ts` |
| 8 | **Domain (.com) and company email** | `NEXT_PUBLIC_SITE_URL` + `email` in `src/lib/site.ts` |
| 9 | **After-launch support details** (FAQ) | `supportDetails` in `media.ts` |
| 10 | **GA4 ID and lead webhook URL** | Vercel environment variables |
| 11 | **Confirm stats** (live projects is counted automatically; "3 cities", "2–6 weeks", "100% ownership") | `stats` in `es.ts` / `en.ts` |

There are no social icons on purpose, because there are no social accounts yet. There are no prices anywhere on the page.
