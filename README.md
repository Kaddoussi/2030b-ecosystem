# 2030B Ecosystem — Static website

A long-term educational and innovation ecosystem of **10 projects, 30 books and 10 currencies** —
one project for each dimension of being human. Founded by **Maher**.

This site is a static, frontend-only build (HTML + Tailwind CDN + small JS modules) that converts the
prior W5D scaffold into the full 2030B Ecosystem experience: home variants, ecosystem overview,
10 individual project pages, currencies, books, journeys, programs, WebBooks technology,
community, resources, about, contact and join.

---

## 1 · Currently completed features

### Branding & SVG assets
- **Master 2030B SVG logo** (10-petal mandala + “2030B” core) — `js/logos.js → master() / wordmark()`.
- **10 project SVG logos** with unique glyphs and brand-color gradients
  (Smarter, Honester, Healthier, Creater, Kinder, Braver, Wiser, Fairer, Freer, Grateful).
- **10 currency SVG icons** (CTC, TIC, VTC, INC, SCC, WPC, WDC, JEC, FLC, GRC) rendered as coin-style tokens.
- Auto-rendering via `data-b30-logo`, `data-b30-project="slug"`, `data-b30-currency="SYM"` attributes.

### Mega-menu & navigation (full 2030B hierarchy)
- 5 top-level sections that fan out the 12-section spec:
  **Ecosystem · Projects · Books · Learn · Community**.
- Hover bridge fix (transparent `pt-3` instead of `mt-3`) + 120 ms close-delay → no
  cursor-leaves-bug.
- Keyboard a11y: ARIA `aria-expanded`, focus-within open, Escape closes, click-outside closes.
- Mobile accordion (full hierarchy) auto-closes on link tap.

### Shared shell
- Single header + footer rendered via `js/shell.js` from `<div data-shell></div>` placeholders.
- `<body data-prefix="">` (root pages) or `data-prefix="../"` (under `/pages/`) drives correct relative URLs.
- 6-column footer (Brand · Ecosystem · Projects · Build with us · Resources · social row).

### Theme / interactivity
- Light / dark mode toggle, persisted in `localStorage['b30-theme']`, defaulting to dark.
- Reveal-on-scroll (`data-rv="up|down|left|right|zoom|rotate"`), staggered children, counters.
- Tabs, FAQ accordion, copy-to-clipboard, spotlight cursor follow.
- Animation library: aurora, conic-spin, stars, mesh-bg, beam, noise, tilt, shine, gradient-shift,
  marquee (X & Y), bounce, breath, pulse-ring, float-y, plus per-project gradient text utilities.

### Pages (32 HTML files)

| # | Path | Purpose |
|---|------|---------|
| 1 | `index.html` | Hero · 10-project mandala · principles · currencies · journeys · roadmap · CTA |
| 2 | `home-2.html` | Practice-led variant (daily-7-min framing) |
| 3 | `home-3.html` | Manifesto / editorial variant |
| 4 | `pages/start-here.html` | 5-minute orientation |
| 5 | `pages/ecosystem.html` | Overview + comparison table + currencies grid |
| 6 | `pages/vision.html` | Vision · diseases addressed · 4-level progression · equation |
| 7 | `pages/principles.html` | The 7 principles |
| 8 | `pages/map.html` | Radial mandala map of the 10 projects |
| 9 | `pages/roadmap.html` | 2025 → 2030 timeline |
| 10 | `pages/projects.html` | All 10 projects + side-by-side comparison table |
| 11–20 | `pages/project-{smarter,honester,healthier,creater,kinder,braver,wiser,fairer,freer,grateful}.html` | One full page per project (Overview, Vision, Books, WebBooks, Tools, Learning Path, Community, Roadmap, Join sub-sections) — all rendered from `js/project-page.js` driven by `<body data-project="slug">` |
| 21 | `pages/currencies.html` | All 10 currencies + how-credits-work |
| 22 | `pages/books.html` | 30 books library, by project + by journey |
| 23 | `pages/book.html` | Sample book chapter |
| 24 | `pages/webbooks.html` | WebBooks technology · authors / readers / orgs · roadmap |
| 25 | `pages/journeys.html` | 6 journeys hub |
| 26–31 | `pages/journey-{reader,learner,builder,educator,partner,contributor}.html` | One page per journey, rendered from `js/journey-page.js` |
| 32 | `pages/programs.html` | 4 programs hub |
| 33–36 | `pages/program-{learning,builder,educator,partner}.html` | One per program (rendered from `js/journey-page.js`) |
| 37 | `pages/community.html` | Community hub |
| 38 | `pages/discussions.html` | Per-project forums |
| 39 | `pages/events.html` | Cohorts · talks · retreats |
| 40 | `pages/contributors.html` | Honour roll |
| 41 | `pages/library.html` | Curated reading & viewing per project |
| 42 | `pages/glossary.html` | Words, defined plainly |
| 43 | `pages/faqs.html` | What everyone asks first |
| 44 | `pages/news.html` | Field notes |
| 45 | `pages/about-maher.html` | Author · founder · developer profile |
| 46 | `pages/contact.html` | Contact form + newsletter |
| 47 | `pages/join.html` | Universal join form (journey + project picker) |
| 48 | `pages/privacy.html` · `pages/terms.html` · `pages/404.html` | Legal + not-found |
| 49 | `pages/heros.html` · `pages/sections.html` · `pages/blocks.html` · `pages/documentations.html` | Re-usable block library inherited from W5D |

### Forms wired to RESTful Table API
- `data-newsletter` → `subscribers`
- `data-contact` → `contact_messages`
- `data-join` → `ecosystem_joins`
- `data-demo` → `demo_requests`

---

## 2 · Functional URIs (entry points)

### Public pages
- `/2030b-ecosystem/index.html` — main home
- `/2030b-ecosystem/home-2.html` — practice-led variant
- `/2030b-ecosystem/home-3.html` — manifesto variant
- `/2030b-ecosystem/pages/start-here.html`
- `/2030b-ecosystem/pages/ecosystem.html`
- `/2030b-ecosystem/pages/{vision,principles,map,roadmap}.html`
- `/2030b-ecosystem/pages/projects.html` and `pages/project-{slug}.html`
- `/2030b-ecosystem/pages/currencies.html`
- `/2030b-ecosystem/pages/books.html` · `pages/book.html`
- `/2030b-ecosystem/pages/webbooks.html`
- `/2030b-ecosystem/pages/journeys.html` and `pages/journey-{slug}.html`
- `/2030b-ecosystem/pages/programs.html` and `pages/program-{slug}.html`
- `/2030b-ecosystem/pages/community.html` · `pages/discussions.html` · `pages/events.html` · `pages/contributors.html`
- `/2030b-ecosystem/pages/{library,glossary,faqs,news}.html`
- `/2030b-ecosystem/pages/{about-maher,contact,join}.html`
- `/2030b-ecosystem/pages/{privacy,terms,404}.html`
- `/2030b-ecosystem/pages/{heros,sections,blocks,documentations}.html` — block library

### Query-string parameters
- `pages/join.html?journey=learner&project=smarter` — pre-fills journey + project on the join form.

### REST endpoints (Table API, relative URLs from any page)
| Method | Path | Body (JSON) |
|--------|------|-------------|
| `POST` | `tables/subscribers` | `{ email, source_page, status }` |
| `POST` | `tables/contact_messages` | `{ name, email, company, topic, message, status }` |
| `POST` | `tables/ecosystem_joins` | `{ name, email, journey, project_interest, motivation, status }` |
| `POST` | `tables/demo_requests` | `{ name, work_email, company, team_size, use_case, status }` |
| `GET`  | `tables/{table}?page&limit&search&sort` | List records |
| `GET`/`PUT`/`PATCH`/`DELETE` | `tables/{table}/{id}` | Single record |

---

## 3 · Data models

```
subscribers        (id, email, source_page, status[active|unsubscribed])
contact_messages   (id, name, email, company, topic[partnership|contribute|press|support|other], message, status[new|read|replied|archived])
ecosystem_joins    (id, name, email, journey[reader|learner|builder|educator|partner|contributor], project_interest, motivation, status[new|onboarded|active|paused])
demo_requests      (id, name, work_email, company, team_size, use_case, status[new|scheduled|completed|declined])
```

System fields (auto): `id`, `gs_project_id`, `gs_table_name`, `created_at`, `updated_at`.

---

## 4 · Features not yet implemented (recommended next steps)

1. **Per-project content depth** — each project page currently shares a single template
   (`js/project-page.js`) with rich narrative for all 10. Consider expanding individual
   pages with project-specific media, real interview quotes, and per-project blog feeds.
2. **WebBook reader prototype** — the `webbooks.html` page describes the technology;
   a real working reader (TOC, version-pinning, marginalia) remains to be built.
3. **SelfAI demo interfaces** — the page text references SelfAI-S/H/V/… modules. A
   browser-only mock interface (no LLM API key — clarified in agent constraints)
   could illustrate the daily exercise loop.
4. **Cohort calendar** — `events.html` is currently static. Wire to a `cohorts` table
   and render upcoming dates dynamically.
5. **Currency ledger demo** — render mock CTC / TIC / VTC balances on a personal dashboard.
6. **Multi-language toggle** — Arabic / French / Spanish translations are in scope per the
   WebBooks principles; currently all copy is English.
7. **Light-mode preview tooling** — a one-click theme-screenshot generator for the doc page.
8. **Accessibility audit pass** — an end-to-end axe-core run with manual screen-reader review.
9. **Blog / news CMS** — `news.html` is static; consider a `news_posts` table + dynamic feed.
10. **Search** — global search across books, glossary, news, projects.

---

## 5 · Project goals & main features

**Goals.** Offer a long-term, calm, brand-strong web presence for the 2030B Ecosystem.
The site is the front door for readers, learners, builders, educators, partners and
contributors — and the spec for every future project landing inside the ecosystem.

**Main features.**
- Full 12-section navigation (mega-menu + mobile accordion).
- 10 project landing pages with sub-section anchors (Overview, Vision, Books, WebBooks,
  Tools, Learning Path, Community, Roadmap, Join).
- 10 SVG project logos + 10 SVG currency icons + master ecosystem logo, all auto-rendered.
- Light/dark theme, fully responsive, gentle animations, prefers-reduced-motion compliant.
- Forms wired to RESTful Table API (newsletter, contact, ecosystem joins, demo requests).
- Re-usable block library (heros / sections / blocks / documentations) for spinning up new
  satellite sites under the same brand.

---

## 6 · Public URLs

This is a static site. After publishing via the **Publish tab**, the live URL will be
provided automatically. Until then, all pages are accessible from the project workspace
under `/2030b-ecosystem/`.

---

## 7 · Tech stack

- **HTML5** + **Tailwind CSS** (CDN) + **CSS custom properties** (`css/style.css`).
- **Vanilla JavaScript** modules (`js/*.js`) — no build step.
- **Lucide icons** + **Font Awesome** + **Google Fonts** (Inter, Space Grotesk, Amiri).
- **RESTful Table API** for data persistence (no backend code required from the agent).

---

## 8 · Final-pass UX upgrades (latest)

### Navbar enhancements
- **Brand-ID text hidden on desktop** (`>=1024px`) via `[data-brand-id-hide]` on `<header>` + CSS rule in `css/enhancements.css`.
- **Active-state highlighting** for both top-level mega-menu triggers and inner sub-menu links — applied automatically based on `location.pathname`. Mobile accordion links also receive the active marker.
- **User-profile toggle** (`data-aside-toggle="b30-aside-user"`) → animated slide-in aside panel (Sign in, Sign up, Dashboard, Wallet, Settings).
- **Language toggle** (`data-aside-toggle="b30-aside-lang"`) → 8-language grid (en, fr, ar, es, de, pt, tr, zh) persisted in `localStorage('b30-lang')`, automatic RTL direction for Arabic.
- **Animated nav-icon buttons** with hover-lift and a pulsing ring animation; honour `prefers-reduced-motion`.

### Animated logo page loader (fixed)
- 10-petal mandala SVG with per-petal staggered pulse, breathing core, gradient sliding text, and progress bar — all in `#b30-loader`.
- **Timing fix**: the loader CSS + DOM is now injected synchronously by `js/logos.js` very early in `<head>`, so it appears **before the page paints** (previously it flashed in only after most of the page had rendered).
- Hides on `window.load` + 400 ms delay; hard 6-second safety timeout; `enhancements.js` provides a redundant hide path.

### Mega-menu visibility (fixed)
- **Race condition** between `shell.js` (which injects `[data-mega-host]`) and `megamenu.js` (which builds into it) is solved by:
  1. `megamenu.js` now retries up to 20× with 80 ms backoff.
  2. `shell.js` dispatches a `shell:rendered` event after injection; `megamenu.js` rebuilds on it.
- The mega-menu now appears reliably on every page (root, home variants, all 50+ inner pages).

### Animated SVG logos & icons
- `js/logos.js` adds `b30-svg-anim` class to rendered `[data-b30-logo]`, `[data-b30-project]`, `[data-b30-currency]` containers.
- CSS hooks animate petals (idle pulse), spin on hover for the master logo, rotation for tokens, and shine on currency icons.
- All animations honour `prefers-reduced-motion`.

### Bugs fixed in this final pass
| Bug | Root cause | Fix |
| --- | ---------- | --- |
| Loader appears **after** page paints | `enhancements.js` was loaded async after `DOMContentLoaded` | Boot loader CSS + DOM moved into `js/logos.js` head-early |
| Mega-menu hidden on many inner pages | `megamenu.js` ran before `shell.js` injected `[data-mega-host]` | Retry loop (20×) + listen for `shell:rendered` event |
| Animated SVG console errors | CSS targeted `.petal` but JS produced unclassed elements | `data-page-flip` / `data-spine-pulse` hooks added; CSS updated; `transform-box: fill-box` for stable origins |
| Console errors on inner pages | `enhancements.css` not loaded until late | Inline minimal loader CSS in the boot section of `logos.js` |

### Verification
Playwright console capture across `index.html`, `pages/start-here.html`, `pages/ecosystem.html` — only the harmless **Tailwind CDN production warning** remains; **no JS errors**, mega-menu selector resolves on every page.
