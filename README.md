# 2030B Ecosystem — Static Site

A long-term educational and innovation platform: **10 projects · 30 books · 10 currencies**, one for each dimension of a complete human.

---

## Phase 3 — i18n, Book CTAs, Per-project WebBook Reader (current state)

This document tracks the Phase 3 work. Phases 1–2 are summarised at the bottom.

### ✅ Completed in Phase 3

1. **Hidden-content fix** (the `[data-rv]{opacity:0}` trap)
   - **CSS safety net** (`css/style.css`):
     ```css
     html.rv-ready [data-rv]:not(.rv-in) { opacity: 1 !important; }
     html.no-js [data-reveal], html.no-js [data-rv] { opacity: 1 !important; }
     .force-visible { opacity: 1 !important; transform: none !important; }
     ```
   - **JS safety net** (`js/main.js`):
     - Reveal observer wrapped in `observeRv(scope)`; exposed as `window.B30Reveal.observe(scope)`.
     - `MutationObserver` re-observes any dynamically injected `[data-rv]`.
     - `setTimeout(() => document.documentElement.classList.add('rv-ready'), 3500)` final fallback.
   - **Renderer hooks**: both `project-page.js` and `webbook-page.js` call `B30Reveal.observe(root)` after each `innerHTML` injection.

2. **Mega-menu opacity** — `[data-mega-panel] .glass` is now `rgba(...,0.95)` instead of glass-transparent:
   ```css
   [data-mega-panel] .glass {
     background: rgba(255,255,255,0.95) !important;
     backdrop-filter: blur(18px) saturate(1.1);
   }
   .dark [data-mega-panel] .glass { background: rgba(15,23,42,0.95) !important; }
   ```

3. **i18n engine** — `js/i18n.js` (10.7 KB), full public API:
   ```js
   window.B30I18n = {
     LANGS,                                 // 8 supported languages
     getLang(), setLang(code), onChange(fn),
     t(key, vars), loadBundles(names),
     apply(scope), formatNumber(n),
     ready                                  // Promise
   };
   ```
   - **Bundle pattern**: `i18n/<bundle>.<lang>.json` — bundles = `common`, `home`, `project`, `books`, `webbook`.
   - **8 languages** registered: `en` (default), `ar` (RTL), `fr`, `es`, `de`, `tr`, `id`, `ur`.
     - Currently translated: **en, ar, fr** (15 JSON files).
     - The other 5 fall back to English until their JSON files are added.
   - **IndexedDB cache** (db `b30-i18n`, store `bundles`) — instant boot on repeat visits.
   - **Cache-first + network-refresh-in-background** pattern.
   - **HTML attributes**:
     ```html
     <span data-i18n="home.hero.title"></span>
     <input data-i18n-attr="placeholder:forms.email" />
     <span data-i18n-html="home.hero.body_html"></span>
     <span data-i18n-num="stats.projects"></span>     <!-- Intl.NumberFormat -->
     ```
   - **`{var}` interpolation** in JSON strings.
   - **Auto-load via** `<body data-i18n-bundles="home common">`.
   - **`<html lang>` + `<html dir>`** auto-set; RTL handled correctly.

4. **JSON translation files** — 15 files in `i18n/`:
   ```
   i18n/common.en.json    common.ar.json    common.fr.json     (~10 KB each)
   i18n/home.en.json      home.ar.json      home.fr.json       (~4 KB each)
   i18n/project.en.json   project.ar.json   project.fr.json    (~13 KB each)
   i18n/books.en.json     books.ar.json     books.fr.json      (~1 KB each)
   i18n/webbook.en.json   webbook.ar.json   webbook.fr.json    (~3 KB each)
   ```
   - `project.<lang>.json` holds `projects_content.<slug>.{tagline, summary, disease, tools[], books[3]{n,t,d,price}, community}` for all 10 slugs.
   - `webbook.<lang>.json` covers hero / aside / books_section / details / bundle_section / promise / disclosure.

5. **JS files refactored to be 100% i18n-driven**:
   - **`js/megamenu.js`** — NAV array is structural only; every label flows through `B30I18n.t()`. Project items resolve `projects.<slug>.name/dim` dynamically. Awaits `B30I18n.ready`, re-renders on `B30I18n.onChange`.
   - **`js/shell.js`** — Nav + footer + dynamic footer-projects list read from i18n. Awaits ready before first paint to avoid key-flicker. Re-renders on language change.
   - **`js/project-page.js`** — All 10 project pages render through `B30I18n.t('projects_content.<slug>.*')` + `B30I18n.t('project_ui.labels.*')`. **No hardcoded English** anywhere.
   - **`js/webbook-page.js`** (new, 26 KB) — Per-project WebBook reader, fully i18n-driven.

6. **Animated book cards + CTA buttons** (in `project-page.js` and `webbook-page.js`):
   - Spine gradient on the left edge (`linear-gradient(180deg, color, accent)`).
   - Floating accent orb (top-right).
   - **Diagonal shine sweep** on hover (`.b30-book-card::before` with `transform: translateX(-110% → 110%)`).
   - **Pulsing price chip** `{price} USDT` (3.2 s ease-in-out animation).
   - **"Get this book" CTA** with gradient bg + shine-on-hover (`.b30-book-cta`).
   - CTAs link to `pages/webbook-<slug>.html?book=<idx>` (per-project reader).
   - Each card declares `data-rv="up"` for staggered scroll-in, and gets `animation-delay` per index.
   - Fully `prefers-reduced-motion` aware.

7. **10 per-project WebBook reader pages** (`pages/webbook-<slug>.html` for all 10 projects):
   - Cloned shell from `pages/read-webbook.html` but fully i18n-driven.
   - Each page is a 1.5 KB thin shell:
     ```html
     <body data-prefix="../" data-project="smarter"
           data-i18n-bundles="common webbook project">
       <main id="webbook-root"></main>
     ```
   - All rendering done by `js/webbook-page.js`. Sections:
     - **Hero** (project chip, tagline, Open-reader + Back-to-project CTAs)
     - **Embedded WebBook reader** — iframe to `https://2030b.com/webbook/webbook-v6.html?project=<slug>`, with custom sidebar (TOC from `books[]`, night/sepia/day modes, companion box, action grid)
     - **Book Details** — 3 animated cards with chapters / audio / languages / exercises / SelfAI bullets
     - **Bundle CTA** — 3 tiers (1 / 2 / 3 books · 30 / 50 / 75 USDT) with "Most chosen" badge on tier 3
     - **Promise section** — 5-pillar "A WebBook, not a PDF" grid
     - **Honest disclosure banner** — explains manual payment verification (Binance Pay deep-link is the only payment path)
   - All payment buttons emit a `https://app.binance.com/payment/secpay?...` deep-link with project · book · amount baked into the note.

8. **Language switcher UI** — in `shell.js`:
   - `<button data-lang-toggle>` in the nav opens `#b30-lang-drawer` (fixed-position aside).
   - Drawer lists all 8 `B30I18n.LANGS` with native names; current lang highlighted; "Default" badge on English.
   - Click → `B30I18n.setLang(code)` → IndexedDB cache + JSON reload + full shell + page re-render. No page reload.

9. **`index.html` wired to i18n**:
   - `<body data-i18n-bundles="home common">` added.
   - All hardcoded English replaced with `data-i18n` attributes (hero, equation strip, projects-section, principles-section, currencies-section, journeys-section, roadmap-section, CTA-section).
   - The 3 inline `<script>`s (hero-orbits, projects-grid, currencies-strip) now read translated names from `B30I18n.t('projects.<slug>.name')` and re-paint on `B30I18n.onChange`.
   - Principles list now renders from `home.principles_section.list[]`.

10. **`pages/projects.html` wired to i18n**:
    - `<body data-i18n-bundles="common">` + `data-i18n` on chip/title/body/table-headers.
    - Inline script reads `projects.<slug>.name/dim/verse_en` + `status_labels.<status>`.
    - Re-renders on language change.

### 🚀 Functional entry URIs

**Root pages**:
| Path | Description |
|------|-------------|
| `index.html` | Homepage (i18n: home + common bundles) |
| `home-2.html`, `home-3.html` | Alternate home layouts |

**Project pages** (all 10, i18n-driven via `js/project-page.js`):
- `pages/project-{smarter,honester,healthier,creater,kinder,braver,wiser,fairer,freer,grateful}.html`
- Body: `<body data-prefix="../" data-project="<slug>" data-i18n-bundles="common project">`

**WebBook reader pages** (all 10, new, i18n-driven via `js/webbook-page.js`):
- `pages/webbook-{smarter,honester,healthier,creater,kinder,braver,wiser,fairer,freer,grateful}.html`
- Body: `<body data-prefix="../" data-project="<slug>" data-i18n-bundles="common webbook project">`
- URL params: `?book=<1|2|3>` deep-links to a specific book card (`#book-N`).

**Ecosystem pages**:
- `pages/{projects,books,webbooks,currencies,journeys,programs,community,events,discussions,...}.html`
- `pages/projects.html` is wired to i18n. `books.html` and others still hold legacy English; ready for the same wiring pattern (see "Pending").

### 🌍 Adding a new language

To add e.g. Spanish (`es`):

1. Copy each English bundle and translate:
   ```
   cp i18n/common.en.json  i18n/common.es.json
   cp i18n/home.en.json    i18n/home.es.json
   cp i18n/project.en.json i18n/project.es.json
   cp i18n/books.en.json   i18n/books.es.json
   cp i18n/webbook.en.json i18n/webbook.es.json
   ```
2. Translate each `"value"` string. Keep keys, `{var}` placeholders, and arrays intact.
3. Refresh — `es` is already registered in `js/i18n.js LANGS` and will show up in the language drawer.

**No HTML or JS edits are required.** If a key is missing in a language, the engine falls back to English automatically.

### 📦 Data models

- **No tables / no DB**. All content is in:
  - `js/logos.js` → `B30Logos.PROJECTS[]` (visual/structural metadata: slug, color, accent, year, currency, status).
  - `i18n/<bundle>.<lang>.json` files (all text and numbers).
- **Storage services**:
  - IndexedDB (`b30-i18n` db, `bundles` store, keyPath `key`) — caches loaded JSON bundles.
  - localStorage (`b30-lang`) — current language code.
- **Payments**: Binance Pay deep-links (BEP-20 USDT). **Server-side verification is intentionally NOT wired** in this static build — disclosed in the `webbook.disclosure` banner on every webbook reader page.

### 🎨 New CSS (in `css/enhancements.css`)

- `.b30-book-card`, `.b30-book-price`, `.b30-book-cta` — animated book cards with shine + pulse.
- `.b30-rb-shell`, `.b30-rb-aside`, `.b30-rb-frame-wrap`, `.b30-rb-loading` — embedded WebBook reader layout.
- `.b30-bundle-card` — 3-tier bundle cards.
- `@keyframes b30BookEnter`, `b30PricePulse`, `rbSpin`.
- Full `prefers-reduced-motion` opt-out.

### ✅ Console-verified pages (PlaywrightConsoleCapture, 0 errors)

- `index.html` — 0 errors
- `pages/project-smarter.html` — 0 errors
- `pages/projects.html` — 0 errors
- `pages/webbook-smarter.html` — 0 errors *(the upstream iframe `https://2030b.com/webbook/webbook-v6.html` returns 404 from the sandbox; pre-existing condition, also seen on `read-webbook.html`)*

Only console message across all pages is the standard Tailwind CDN production notice.

---

## ⏳ Remaining work (Phase 3, not yet done)

| # | Task | Notes |
|---|------|-------|
| 1 | **Wire i18n into `pages/books.html`** | Add `<body data-i18n-bundles="common project">`. Replace local `BOOKS` const with `B30I18n.t('projects_content.<slug>.books[]')`. Translate headings using `books_page.*` keys (already in common.{en,ar,fr}.json). |
| 2 | **Wire i18n into other static pages** | `pages/{vision,principles,ecosystem,roadmap,start-here,community,events,...}.html` still have hardcoded English. Pattern is the same: `data-i18n-bundles` on body + sprinkle `data-i18n` attributes + add a new bundle (e.g. `vision.<lang>.json`) for page-specific copy. |
| 3 | **Fill the 5 remaining languages** | `es`, `de`, `tr`, `id`, `ur` — translate the 5 JSON files each. No code changes. |
| 4 | **Server-side payment verification** | Currently disclosed as manual; would need a backend (out of static-site scope). |
| 5 | **Per-project reader content** | The iframe still loads the generic `webbook-v6.html`. Upstream support for `?project=<slug>` query is assumed but not verified. |

### 💡 Recommended next steps

1. Run the same `data-i18n` wiring pattern across `books.html` first (the keys already exist).
2. Add bundle files for other pages (`vision.<lang>.json`, `principles.<lang>.json`, etc.) following the `home.<lang>.json` shape.
3. Translate the 5 remaining languages — pure JSON work, no HTML/JS touched.
4. PlaywrightConsoleCapture on every page after wiring, like the 4 already verified.

---

## File Modification Ledger (Phase 3)

### Created
- `js/i18n.js` (10,762 B) — i18n engine
- `js/webbook-page.js` (26,128 B) — per-project WebBook renderer
- `i18n/common.{en,ar,fr}.json`
- `i18n/home.{en,ar,fr}.json`
- `i18n/project.{en,ar,fr}.json`
- `i18n/books.{en,ar,fr}.json`
- `i18n/webbook.{en,ar,fr}.json`
- `pages/webbook-{smarter,honester,healthier,creater,kinder,braver,wiser,fairer,freer,grateful}.html` (10 files)

### Modified
- `css/style.css` — `.force-visible`, `html.rv-ready` safety net, mega-menu 0.95 opacity rules.
- `css/enhancements.css` — `.b30-book-card`, `.b30-rb-*` reader, `.b30-bundle-card`, new keyframes.
- `js/main.js` — `observeRv()`, `MutationObserver` for dynamic `[data-rv]`, `B30Reveal` export, 3.5 s safety timer.
- `js/megamenu.js` — full rewrite (i18n-driven).
- `js/shell.js` — full rewrite (i18n nav/footer + `#b30-lang-drawer`).
- `js/project-page.js` — full rewrite (i18n + animated book cards + CTAs → `webbook-<slug>.html`).
- `index.html` — `<body data-i18n-bundles>`, `data-i18n` attributes throughout, 3 inline scripts patched.
- `pages/projects.html` — full rewrite (i18n).
- `pages/project-{10 slugs}.html` — added `<link rel="stylesheet" href="../css/enhancements.css">`, added `<script src="../js/i18n.js"></script>`, added `data-i18n-bundles="common project"` on body.

---

## Phase 1 + 2 (previous sessions) — summary

- **Phase 1**: Foundation — `index.html`, 10 project pages, `B30Logos` mandala system, glass cards, megamenu, shell partials, theme toggle, reveal observer.
- **Phase 2**: `latest/ecosystem/` — 11 W5D-cloned landing pages (separate project, console-verified). NOT to be confused with `2030b-ecosystem/` (the project being edited in Phase 3).

---

*Built by Maher · 2030B Ecosystem · A complete human by 2030.*
