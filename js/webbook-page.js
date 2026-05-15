/* 2030B Ecosystem — Per-project WebBook reader page.
 *
 * Renders pages/webbook-<slug>.html into a full reading experience:
 *   - Hero (project chip, tagline, CTAs)
 *   - Embedded WebBook reader (iframe, with night/sepia/day modes)
 *   - Sidebar with TOC (one entry per book), companion, mode picker
 *   - Book details panel — 3 tiers from projects_content.<slug>.books[]
 *   - Bundle CTA (30 / 50 / 75 USDT) with Binance Pay deep-link
 *   - "A WebBook, not a PDF" promise section
 *   - Honest disclosure (payment verification disabled in static build)
 *
 * 100% i18n-driven via:
 *   - i18n/common.<lang>.json   (projects.<slug>.name, etc.)
 *   - i18n/project.<lang>.json  (projects_content.<slug>.books[])
 *   - i18n/webbook.<lang>.json  (all UI labels)
 *
 * The page HTML is just a thin shell:
 *   <body data-project="<slug>" data-i18n-bundles="common webbook project">
 *     <main id="webbook-root"></main>
 *
 * Notes:
 *   - The iframe src is the same shared reader used elsewhere
 *     (https://2030b.com/webbook/webbook-v6.html). A query string carries
 *     the project slug & book index so the upstream reader can switch.
 *   - Binance Pay link is a deep-link to the merchant portal; the disclosure
 *     section makes it clear that verification is manual for now.
 */
(function () {
  'use strict';

  // ---------- helpers (mirror project-page.js) ----------
  function t(key, vars) {
    if (window.B30I18n && typeof window.B30I18n.t === 'function') {
      return window.B30I18n.t(key, vars);
    }
    return key;
  }
  function tArr(key) {
    if (window.B30I18n && typeof window.B30I18n.t === 'function') {
      const v = window.B30I18n.t(key);
      if (Array.isArray(v)) return v;
    }
    return [];
  }
  function num(n) {
    if (window.B30I18n && typeof window.B30I18n.formatNumber === 'function') {
      return window.B30I18n.formatNumber(n);
    }
    return String(n);
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /** Build a Binance Pay deep-link with a clear note. We use the merchant
   *  app deep-link format. Verification is intentionally manual (see
   *  webbook.disclosure.body). */
  function payLink(slug, label, amountUsdt) {
    const note = encodeURIComponent(`2030B · ${slug} · ${label} · ${amountUsdt} USDT (BEP20)`);
    return `https://app.binance.com/payment/secpay?note=${note}&amount=${amountUsdt}&currency=USDT`;
  }

  // ---------- render ----------
  function render() {
    const slug = document.body.dataset.project;
    if (!slug || !window.B30Logos) return;

    const meta = window.B30Logos.PROJECTS.find(p => p.slug === slug);
    if (!meta) return;

    const root = document.getElementById('webbook-root');
    if (!root) return;

    // Translated copy
    const projectName  = t(`projects.${slug}.name`);
    const projectDim   = t(`projects.${slug}.dim`);
    const tagline      = t(`projects_content.${slug}.tagline`);
    const books        = tArr(`projects_content.${slug}.books`);

    const L = {
      titleSfx:       t('webbook.title_suffix'),
      heroChip:       t('webbook.hero.chip'),
      heroSubtitle:   t('webbook.hero.subtitle', { project: projectName }),
      openReader:     t('webbook.hero.open_reader'),
      backToProject:  t('webbook.hero.back_to_project'),

      nowReading:     t('webbook.aside.now_reading'),
      volumes:        t('webbook.aside.volumes'),
      version:        t('webbook.aside.version'),
      exit:           t('webbook.aside.exit'),
      contents:       t('webbook.aside.contents'),
      mode:           t('webbook.aside.mode'),
      modeNight:      t('webbook.aside.modes.night'),
      modeSepia:      t('webbook.aside.modes.sepia'),
      modeDay:        t('webbook.aside.modes.day'),
      companionTitle: t('webbook.aside.companion_title', { project: projectName }),
      companionHint:  t('webbook.aside.companion_hint'),
      companionOpen:  t('webbook.aside.companion_open'),
      bookmark:       t('webbook.aside.bookmark'),
      translate:      t('webbook.aside.translate'),
      listen:         t('webbook.aside.listen'),
      share:          t('webbook.aside.share'),

      booksChip:      t('webbook.books_section.chip'),
      booksTitle:     t('webbook.books_section.title'),
      booksBody:      t('webbook.books_section.body', { project: projectName }),
      whatInside:     t('webbook.books_section.what_inside'),
      whoFor:         t('webbook.books_section.who_for'),
      youGet:         t('webbook.books_section.you_get'),
      tierLabel:      t('webbook.books_section.tier_label'),
      priceLabel:     t('webbook.books_section.price_label'),
      ctaSample:      t('webbook.books_section.cta_sample'),
      ctaGet:         t('webbook.books_section.cta_get'),

      detChapters:    t('webbook.details.chapters'),
      detAudio:       t('webbook.details.audio'),
      detLangs:       t('webbook.details.languages'),
      detExercises:   t('webbook.details.exercises'),
      detSelfai:      t('webbook.details.selfai'),

      bundleChip:     t('webbook.bundle_section.chip'),
      bundleTitle:    t('webbook.bundle_section.title'),
      bundleBody:     t('webbook.bundle_section.body', { project: projectName }),
      tier1:          t('webbook.bundle_section.tier_one'),
      tier2:          t('webbook.bundle_section.tier_two'),
      tier3:          t('webbook.bundle_section.tier_three'),
      tier1Price:     t('webbook.bundle_section.tier_one_price'),
      tier2Price:     t('webbook.bundle_section.tier_two_price'),
      tier3Price:     t('webbook.bundle_section.tier_three_price'),
      tier3Badge:     t('webbook.bundle_section.tier_three_badge'),
      bundleCta:      t('webbook.bundle_section.cta'),

      promiseTitle:   t('webbook.promise_section.title'),
      pVersioned:     t('webbook.promise_section.lines.versioned'),
      pMultilingual:  t('webbook.promise_section.lines.multilingual'),
      pAccessible:    t('webbook.promise_section.lines.accessible'),
      pCitations:     t('webbook.promise_section.lines.citations'),
      pSelfai:        t('webbook.promise_section.lines.selfai'),

      discTitle:      t('webbook.disclosure.title'),
      discBody:       t('webbook.disclosure.body')
    };

    // Page title
    document.title = `${projectName} · ${L.titleSfx}`;

    // The iframe — pass slug for the upstream reader
    const readerUrl = `https://2030b.com/webbook/webbook-v6.html?project=${encodeURIComponent(slug)}`;

    // ---------- BUILD HTML ----------
    root.innerHTML = `
    <!-- HERO -->
    <section class="pt-28 pb-10 relative overflow-hidden">
      <div class="absolute inset-0 grid-bg opacity-50"></div>
      <div class="orb w-[420px] h-[420px] -top-20 -left-20" style="background:radial-gradient(circle, ${meta.color}, transparent 70%); opacity:.35;"></div>
      <div class="orb w-[360px] h-[360px] top-32 right-0"   style="background:radial-gradient(circle, ${meta.accent}, transparent 70%); opacity:.35;"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div class="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center">
          <div data-rv="up">
            <span class="chip chip-${slug}">
              <i data-lucide="book-open-text" class="w-3.5 h-3.5"></i> ${esc(L.heroChip)}
            </span>
            <h1 class="font-display font-bold text-4xl lg:text-6xl mt-4 tracking-tight leading-[1.05] text-slate-900 dark:text-white">
              ${esc(projectName)} <span class="gt-${slug}">WebBook</span>
            </h1>
            <p class="mt-4 text-xl gt-${slug} font-display">${esc(tagline)}</p>
            <p class="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-xl">${esc(L.heroSubtitle)}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a href="#reader" class="btn-primary rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2"
                 style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                <i data-lucide="book-open" class="w-4 h-4"></i>
                ${esc(L.openReader)}
              </a>
              <a href="project-${slug}.html" class="btn-ghost rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
                ${esc(L.backToProject)}
              </a>
            </div>
          </div>
          <div class="relative" data-rv="zoom">
            <div class="aspect-square max-w-[420px] mx-auto relative">
              <span data-b30-project="${slug}" data-size="340" class="block float-y"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- READER (iframe shell with aside) -->
    <section id="reader" class="relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <div class="b30-rb-shell rounded-3xl overflow-hidden border border-slate-200/60 dark:border-white/5 shadow-2xl"
             style="--rb-accent:${meta.color}; --rb-accent-2:${meta.accent};">
          <aside class="b30-rb-aside" id="rbAside" aria-label="Reader navigation">
            <div class="b30-rb-aside-head">
              <span class="chip chip-${slug}">${esc(projectDim)}</span>
              <h3 class="font-display font-bold text-base mt-2">${esc(projectName)} ${esc(L.heroChip)}</h3>
              <p class="text-xs opacity-70 mt-1">${esc(L.volumes)}</p>
            </div>
            <div class="b30-rb-aside-scroll">
              <section>
                <p class="b30-rb-section-title">${esc(L.nowReading)}</p>
                <div class="b30-rb-progress"><div class="b30-rb-progress-bar" style="background:linear-gradient(90deg, ${meta.color}, ${meta.accent});"></div></div>
                <p class="text-[11px] mt-1.5 opacity-60">${esc(L.version)}</p>
              </section>

              <section class="mt-5">
                <p class="b30-rb-section-title">${esc(L.mode)}</p>
                <div class="b30-rb-mode-row">
                  <button class="b30-rb-mode-btn" data-mode="night" data-active>${esc(L.modeNight)}</button>
                  <button class="b30-rb-mode-btn" data-mode="sepia">${esc(L.modeSepia)}</button>
                  <button class="b30-rb-mode-btn" data-mode="day">${esc(L.modeDay)}</button>
                </div>
              </section>

              <section class="mt-5">
                <p class="b30-rb-section-title">${esc(L.contents)}</p>
                <div class="space-y-1">
                  ${books.map((b, i) => `
                    <a class="b30-rb-toc-item${i === 0 ? ' is-current' : ''}"
                       href="#book-${i + 1}" data-book-index="${i + 1}">
                      <span class="b30-rb-toc-num" style="background:${meta.color}1a;color:${meta.color};">${String(i + 1).padStart(2, '0')}</span>
                      <span>${esc(b.t)}</span>
                    </a>`).join('')}
                </div>
              </section>

              <section class="mt-5">
                <p class="b30-rb-section-title">${esc(L.companionTitle)}</p>
                <div class="b30-rb-companion">
                  <p class="text-xs leading-relaxed opacity-80">"${esc(L.companionHint)}"</p>
                  <button class="b30-rb-companion-btn"
                          style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                    <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                    ${esc(L.companionOpen)}
                  </button>
                </div>
              </section>

              <section class="mt-5 grid grid-cols-2 gap-2">
                <button class="b30-rb-iconbtn"><i data-lucide="bookmark"  class="w-4 h-4"></i><span>${esc(L.bookmark)}</span></button>
                <button class="b30-rb-iconbtn"><i data-lucide="languages" class="w-4 h-4"></i><span>${esc(L.translate)}</span></button>
                <button class="b30-rb-iconbtn"><i data-lucide="volume-2"  class="w-4 h-4"></i><span>${esc(L.listen)}</span></button>
                <button class="b30-rb-iconbtn"><i data-lucide="share-2"   class="w-4 h-4"></i><span>${esc(L.share)}</span></button>
              </section>
            </div>
            <div class="b30-rb-aside-foot">
              <a href="project-${slug}.html" class="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100">
                <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${esc(L.exit)}
              </a>
              <span class="opacity-50">v6 · 2030B</span>
            </div>
          </aside>

          <div class="b30-rb-main">
            <div class="b30-rb-topbar">
              <div class="flex items-center gap-2">
                <span class="chip chip-${slug}"><i data-lucide="book-marked" class="w-3 h-3"></i> ${esc(L.heroChip)}</span>
                <span class="text-xs opacity-60 hidden sm:inline">${esc(projectName)}</span>
              </div>
              <button class="b30-rb-iconbtn-sm" id="rbFs-${slug}" title="Fullscreen" aria-label="Fullscreen">
                <i data-lucide="expand" class="w-4 h-4"></i>
              </button>
            </div>
            <div class="b30-rb-frame-wrap theme-night" id="rbWrap-${slug}">
              <div class="b30-rb-loading" id="rbLoad-${slug}">
                <div class="b30-rb-loading-mark" style="background:conic-gradient(from 0deg, ${meta.color}, ${meta.accent}, ${meta.color});"></div>
                <p class="text-sm font-display">${esc(L.openReader)}…</p>
              </div>
              <iframe class="b30-rb-frame"
                      id="rbFrame-${slug}"
                      src="${readerUrl}"
                      title="${esc(projectName)} WebBook"
                      loading="lazy"
                      referrerpolicy="no-referrer"
                      allow="fullscreen; accelerometer; gyroscope"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- BOOK DETAILS -->
    <section id="books" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div data-rv="up">
          <span class="chip chip-${slug}">${esc(L.booksChip)}</span>
          <h2 class="font-display font-bold text-3xl lg:text-4xl mt-3 text-slate-900 dark:text-white">${esc(L.booksTitle)}</h2>
          <p class="mt-3 text-slate-500 max-w-2xl">${esc(L.booksBody)}</p>
        </div>

        <div class="mt-10 grid md:grid-cols-3 gap-5 stagger" data-rv="up">
          ${books.map((b, idx) => `
            <article id="book-${idx + 1}"
                     class="b30-book-card glass rounded-2xl p-6 tilt shine relative overflow-hidden group flex flex-col"
                     data-rv="up"
                     style="--book-color:${meta.color}; --book-accent:${meta.accent}; animation-delay:${idx * 80}ms;">
              <span class="absolute left-0 top-0 bottom-0 w-1.5"
                    style="background:linear-gradient(180deg, ${meta.color}, ${meta.accent});"></span>
              <span class="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-20 group-hover:opacity-30 transition-opacity"
                    style="background:radial-gradient(circle, ${meta.accent}, transparent 70%);"></span>

              <div class="relative">
                <div class="flex items-center justify-between">
                  <span class="text-xs uppercase tracking-widest font-semibold"
                        style="color:${meta.color}">${esc(b.n)}</span>
                  <span class="b30-book-price inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full text-white"
                        style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                    ${num(b.price)} ${esc(L.priceLabel)}
                  </span>
                </div>
                <h3 class="font-display font-bold text-xl mt-3 text-slate-900 dark:text-white group-hover:gt-${slug} transition-colors">${esc(b.t)}</h3>
                <p class="mt-2 text-sm text-slate-500">${esc(b.d)}</p>

                <ul class="mt-4 space-y-1.5 text-xs text-slate-500">
                  <li class="flex items-center gap-2"><i data-lucide="list" class="w-3.5 h-3.5" style="color:${meta.color}"></i> ${esc(L.detChapters)}</li>
                  <li class="flex items-center gap-2"><i data-lucide="headphones" class="w-3.5 h-3.5" style="color:${meta.color}"></i> ${esc(L.detAudio)}</li>
                  <li class="flex items-center gap-2"><i data-lucide="languages" class="w-3.5 h-3.5" style="color:${meta.color}"></i> ${esc(L.detLangs)}</li>
                  <li class="flex items-center gap-2"><i data-lucide="check-circle" class="w-3.5 h-3.5" style="color:${meta.color}"></i> ${esc(L.detExercises)}</li>
                  <li class="flex items-center gap-2"><i data-lucide="sparkles" class="w-3.5 h-3.5" style="color:${meta.color}"></i> ${esc(L.detSelfai)}</li>
                </ul>

                <div class="mt-5 flex items-center justify-between gap-3 flex-wrap">
                  <a href="#reader" class="inline-flex items-center gap-1 text-sm font-semibold link-underline"
                     style="color:${meta.color}" data-book-jump="${idx + 1}">
                    ${esc(L.ctaSample)} <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </a>
                  <a href="${payLink(slug, b.t, b.price)}"
                     target="_blank" rel="noopener"
                     class="b30-book-cta inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-white shadow-sm hover:shadow-lg transition-all"
                     style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                    <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                    ${esc(L.ctaGet)}
                  </a>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- BUNDLE SECTION -->
    <section id="bundle" class="py-20 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
      <div class="absolute inset-0 mesh-bg opacity-20"></div>
      <div class="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div class="text-center" data-rv="up">
          <span class="chip chip-${slug}">${esc(L.bundleChip)}</span>
          <h2 class="font-display font-bold text-3xl lg:text-4xl mt-3 text-slate-900 dark:text-white">${esc(L.bundleTitle)}</h2>
          <p class="mt-3 text-slate-500 max-w-2xl mx-auto">${esc(L.bundleBody)}</p>
        </div>

        <div class="mt-10 grid md:grid-cols-3 gap-5 stagger" data-rv="up">
          ${[
            { tier: L.tier1, price: L.tier1Price, amt: 30, badge: '', books: 1 },
            { tier: L.tier2, price: L.tier2Price, amt: 50, badge: '', books: 2 },
            { tier: L.tier3, price: L.tier3Price, amt: 75, badge: L.tier3Badge, books: 3 }
          ].map((tier, i) => `
            <article class="b30-bundle-card glass rounded-2xl p-7 relative overflow-hidden flex flex-col${i === 2 ? ' is-featured' : ''}"
                     data-rv="up"
                     style="--book-color:${meta.color}; --book-accent:${meta.accent}; animation-delay:${i * 90}ms;">
              ${i === 2 ? `
                <span class="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full text-white"
                      style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                  ${esc(tier.badge)}
                </span>` : ''}
              <div class="text-xs uppercase tracking-widest font-semibold" style="color:${meta.color}">${esc(L.tierLabel)} ${i + 1}</div>
              <div class="font-display font-bold text-2xl mt-2 text-slate-900 dark:text-white">${esc(tier.tier)}</div>
              <div class="mt-4 flex items-baseline gap-1">
                <span class="font-display font-bold text-4xl text-slate-900 dark:text-white">${num(tier.amt)}</span>
                <span class="text-sm opacity-70 text-slate-500">${esc(L.priceLabel)}</span>
              </div>
              <ul class="mt-5 space-y-2 text-sm text-slate-500 flex-1">
                ${Array.from({ length: tier.books }, (_, k) => `
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-4 h-4" style="color:${meta.color}"></i>
                    ${esc((books[k] && books[k].t) || `Book ${k + 1}`)}
                  </li>`).join('')}
                <li class="flex items-center gap-2">
                  <i data-lucide="sparkles" class="w-4 h-4" style="color:${meta.color}"></i>
                  ${esc(L.detSelfai)}
                </li>
              </ul>
              <a href="${payLink(slug, tier.tier, tier.amt)}"
                 target="_blank" rel="noopener"
                 class="b30-book-cta mt-6 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white shadow-sm hover:shadow-lg transition-all"
                 style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                <i data-lucide="credit-card" class="w-4 h-4"></i>
                ${esc(L.bundleCta)}
              </a>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- PROMISE SECTION -->
    <section id="promise" class="py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <div class="text-center" data-rv="up">
          <h2 class="font-display font-bold text-3xl lg:text-4xl text-slate-900 dark:text-white">${esc(L.promiseTitle)}</h2>
        </div>
        <ul class="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4 stagger" data-rv="up">
          ${[
            { icon: 'git-branch',    line: L.pVersioned },
            { icon: 'languages',     line: L.pMultilingual },
            { icon: 'accessibility', line: L.pAccessible },
            { icon: 'quote',         line: L.pCitations },
            { icon: 'sparkles',      line: L.pSelfai }
          ].map(p => `
            <li class="glass rounded-2xl p-5 text-center">
              <span class="w-10 h-10 mx-auto rounded-xl flex items-center justify-center text-white"
                    style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                <i data-lucide="${p.icon}" class="w-5 h-5"></i>
              </span>
              <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">${esc(p.line)}</p>
            </li>`).join('')}
        </ul>
      </div>
    </section>

    <!-- DISCLOSURE -->
    <section id="disclosure" class="py-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6">
        <div class="rounded-2xl p-6 border-l-4 flex gap-4"
             style="border-color:${meta.color}; background:linear-gradient(135deg, ${meta.color}11, ${meta.accent}08);"
             data-rv="up">
          <i data-lucide="alert-circle" class="w-6 h-6 shrink-0 mt-0.5" style="color:${meta.color}"></i>
          <div>
            <div class="font-display font-bold text-base text-slate-900 dark:text-white">${esc(L.discTitle)}</div>
            <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${esc(L.discBody)}</p>
          </div>
        </div>
      </div>
    </section>
    `;

    // ---------- post-injection wiring ----------
    if (window.B30Logos && typeof window.B30Logos.renderAuto === 'function') {
      window.B30Logos.renderAuto();
    }
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    if (window.B30Reveal && typeof window.B30Reveal.observe === 'function') {
      window.B30Reveal.observe(root);
    } else {
      root.querySelectorAll('[data-rv]').forEach(el => el.classList.add('rv-in'));
    }
    if (window.B30I18n && typeof window.B30I18n.apply === 'function') {
      window.B30I18n.apply(root);
    }

    // ---------- reader interactions ----------
    // Hide loading once iframe loads (or after 4.5s as a safety net)
    const frame = root.querySelector(`#rbFrame-${slug}`);
    const load  = root.querySelector(`#rbLoad-${slug}`);
    if (frame && load) {
      frame.addEventListener('load', () => setTimeout(() => load.classList.add('hide'), 250));
      setTimeout(() => load.classList.add('hide'), 4500);
    }

    // Night/sepia/day mode toggle
    const wrap = root.querySelector(`#rbWrap-${slug}`);
    root.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('[data-mode]').forEach(b => b.removeAttribute('data-active'));
        btn.setAttribute('data-active', '');
        if (wrap) wrap.className = 'b30-rb-frame-wrap theme-' + btn.dataset.mode;
      });
    });

    // TOC current state on click
    root.querySelectorAll('.b30-rb-toc-item').forEach(a => {
      a.addEventListener('click', () => {
        root.querySelectorAll('.b30-rb-toc-item').forEach(x => x.classList.remove('is-current'));
        a.classList.add('is-current');
      });
    });

    // Fullscreen button
    const fs = root.querySelector(`#rbFs-${slug}`);
    if (fs && wrap) {
      fs.addEventListener('click', () => {
        if (!document.fullscreenElement) wrap.requestFullscreen && wrap.requestFullscreen();
        else document.exitFullscreen && document.exitFullscreen();
      });
    }
  }

  // ---------- boot ----------
  function boot() {
    if (window.B30I18n && window.B30I18n.ready && typeof window.B30I18n.ready.then === 'function') {
      window.B30I18n.ready.then(() => {
        render();
        if (typeof window.B30I18n.onChange === 'function') {
          window.B30I18n.onChange(render);
        }
      }).catch(() => render());
    } else {
      render();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
