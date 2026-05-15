/* 2030B Ecosystem — Renders a complete project page from <body data-project="slug">.
 *
 * The HTML page is just a thin shell. This script paints all sections.
 *
 * 100% i18n-driven:
 *   - All copy comes from B30I18n.t('projects_content.<slug>.*')
 *     and B30I18n.t('project_ui.labels.*').
 *   - Adding a new language only requires translating the JSON files
 *     in i18n/  (project.<lang>.json + common.<lang>.json).
 *
 * Each "Books" card now ships with:
 *   - Tier badge + title + description
 *   - Animated "shine" hover overlay
 *   - Price chip ("{price} USDT")
 *   - CTA button -> pages/webbook-<slug>.html
 *
 * The WebBook section CTA also points at the per-project reader:
 *   pages/webbook-<slug>.html
 *
 * After every render we trigger window.B30Reveal.observe(root) so the
 * freshly-injected [data-rv] elements get picked up by the IntersectionObserver
 * (otherwise they would stay invisible — the same "hidden content trap"
 * that the Phase 3 safety net guards against).
 */
(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // Utilities
  // -------------------------------------------------------------------------

  /** Safe i18n getter — returns the key path itself when i18n is unavailable
   *  so the page still has *something* to show before the bundles load. */
  function t(key, vars) {
    if (window.B30I18n && typeof window.B30I18n.t === 'function') {
      const v = window.B30I18n.t(key, vars);
      // B30I18n returns the key when missing; that's fine as a last resort.
      if (typeof v === 'string') return v;
      return v;
    }
    return key;
  }

  /** Resolve an array of strings/objects under a key. */
  function tArr(key) {
    if (window.B30I18n && typeof window.B30I18n.t === 'function') {
      const v = window.B30I18n.t(key);
      if (Array.isArray(v)) return v;
    }
    return [];
  }

  /** Number formatting (uses Intl on the active lang). */
  function num(n) {
    if (window.B30I18n && typeof window.B30I18n.formatNumber === 'function') {
      return window.B30I18n.formatNumber(n);
    }
    return String(n);
  }

  /** Escape HTML for safe injection of user-translated strings. */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  function render() {
    const slug = document.body.dataset.project;
    if (!slug || !window.B30Logos) return;

    const meta = window.B30Logos.PROJECTS.find(p => p.slug === slug);
    if (!meta) return;

    const root = document.getElementById('project-root');
    if (!root) return;

    // ---- All translated strings ------------------------------------------
    // Project meta name from common bundle (so the H1 itself is localized).
    const projectName       = t(`projects.${slug}.name`);
    const projectDim        = t(`projects.${slug}.dim`);
    const verseAr           = t(`projects.${slug}.verse`);          // arabic verse
    const verseEn           = t(`projects.${slug}.verse_en`);       // english/translated gloss
    const verseRef          = t(`projects.${slug}.verse_ref`);
    const statusLabel       = t(`status_labels.${meta.status}`);
    const currencyName      = t(`projects.${slug}.currency_name`);

    // Per-project narrative content
    const tagline           = t(`projects_content.${slug}.tagline`);
    const summary           = t(`projects_content.${slug}.summary`);
    const disease           = t(`projects_content.${slug}.disease`);
    const tools             = tArr(`projects_content.${slug}.tools`);
    const books             = tArr(`projects_content.${slug}.books`);
    const community         = t(`projects_content.${slug}.community`);

    // UI labels
    const L = {
      // submenu
      smOverview:  t('project_ui.submenu.overview'),
      smVision:    t('project_ui.submenu.vision'),
      smBooks:     t('project_ui.submenu.books'),
      smWebbook:   t('project_ui.submenu.webbook'),
      smTools:     t('project_ui.submenu.tools'),
      smPath:      t('project_ui.submenu.path'),
      smCommunity: t('project_ui.submenu.community'),
      smRoadmap:   t('project_ui.submenu.roadmap'),
      smJoin:      t('project_ui.submenu.join'),

      // hero
      heroJoin:        t('project_ui.labels.hero_join_prefix') !== 'project_ui.labels.hero_join_prefix'
        ? t('project_ui.labels.hero_join_prefix')
        : t('project_ui.labels.join_button_prefix'),
      readBooks:       t('project_ui.labels.read_books') !== 'project_ui.labels.read_books'
        ? t('project_ui.labels.read_books')
        : t('project_ui.submenu.books'),

      // overview
      tool:            t('project_ui.labels.tool'),
      currency:        t('project_ui.labels.currency'),
      year:            t('project_ui.labels.year'),
      diseaseAddr:     t('project_ui.labels.disease_addressed'),

      // vision
      visionChip:      t('project_ui.labels.vision_chip'),
      anchorTitle:     t('project_ui.labels.anchor_title'),

      // books
      booksChip:       t('project_ui.labels.books_chip'),
      booksTitleSfx:   t('project_ui.labels.books_title_suffix'),
      allBooksCta:     t('project_ui.labels.all_books_cta'),
      readSample:      t('project_ui.labels.read_sample'),
      buyBook:         t('project_ui.labels.buy_book'),
      bookPriceUnit:   t('project_ui.labels.book_price'),

      // webbook
      webbookChip:     t('project_ui.labels.webbook_chip'),
      webbookTitleSfx: t('project_ui.labels.webbook_title_prefix'),
      webbookAbout:    t('project_ui.labels.webbook_about'),
      webbookCta:      t('project_ui.labels.webbook_cta', { project: projectName }),
      wbVersioned:     t('project_ui.labels.webbook_lines.versioned'),
      wbMultilingual:  t('project_ui.labels.webbook_lines.multilingual'),
      wbAccessible:    t('project_ui.labels.webbook_lines.accessible'),
      wbCitations:     t('project_ui.labels.webbook_lines.citations'),
      wbMarginalia:    t('project_ui.labels.webbook_lines.marginalia'),

      // tools
      toolsChip:       t('project_ui.labels.tools_chip'),
      toolsTitlePre:   t('project_ui.labels.tools_title_prefix'),
      toolsTitleSfx:   t('project_ui.labels.tools_title_suffix'),

      // path
      pathChip:        t('project_ui.labels.path_chip'),
      pathTitle:       t('project_ui.labels.path_title'),
      l1t: t('project_ui.labels.path_levels.l1_t'), l1d: t('project_ui.labels.path_levels.l1_d'),
      l2t: t('project_ui.labels.path_levels.l2_t'), l2d: t('project_ui.labels.path_levels.l2_d'),
      l3t: t('project_ui.labels.path_levels.l3_t'), l3d: t('project_ui.labels.path_levels.l3_d'),
      l4t: t('project_ui.labels.path_levels.l4_t'), l4d: t('project_ui.labels.path_levels.l4_d'),

      // community
      communityChip:   t('project_ui.labels.community_chip'),
      communityTitle:  t('project_ui.labels.community_title'),
      discussions:     t('project_ui.labels.discussions'),
      events:          t('project_ui.labels.events'),
      testimonial:     t('project_ui.labels.testimonial'),
      testAttrPre:     t('project_ui.labels.testimonial_attr_prefix'),
      testAttrSfx:     t('project_ui.labels.testimonial_attr_suffix'),

      // roadmap
      roadmapChip:     t('project_ui.labels.roadmap_chip'),
      roadmapTitlePre: t('project_ui.labels.roadmap_title_prefix'),
      roadmapTitleSfx: t('project_ui.labels.roadmap_title_suffix'),
      y0t: t('project_ui.labels.roadmap_steps.y0_t'), y0d: t('project_ui.labels.roadmap_steps.y0_d'),
      y1t: t('project_ui.labels.roadmap_steps.y1_t'), y1d: t('project_ui.labels.roadmap_steps.y1_d'),
      y2t: t('project_ui.labels.roadmap_steps.y2_t'), y2d: t('project_ui.labels.roadmap_steps.y2_d'),
      y3t: t('project_ui.labels.roadmap_steps.y3_t'), y3d: t('project_ui.labels.roadmap_steps.y3_d'),

      // join
      joinChip:        t('project_ui.labels.join_chip'),
      joinTitlePre:    t('project_ui.labels.join_title_prefix'),
      joinTitleSfx:    t('project_ui.labels.join_title_suffix'),
      joinBody:        t('project_ui.labels.join_body'),
      joinNamePh:      t('project_ui.labels.join_name_ph'),
      joinEmailPh:     t('project_ui.labels.join_email_ph'),
      joinMotivPre:    t('project_ui.labels.join_motivation_ph_prefix'),
      joinBtnPre:      t('project_ui.labels.join_button_prefix')
    };

    // Page title
    document.title = `${projectName} · 2030B Ecosystem`;

    // SelfAI letter from slug (e.g. "S" for smarter, "Br" for braver)
    const selfAILetter = (() => {
      if (slug === 'braver') return 'Br';
      if (slug === 'freer')  return 'Fr';
      return slug.charAt(0).toUpperCase();
    })();

    // -------------------------------------------------------------------
    // Build the page HTML
    // -------------------------------------------------------------------
    root.innerHTML = `
    <!-- HERO -->
    <section class="pt-32 pb-16 relative overflow-hidden">
      <div class="absolute inset-0 grid-bg"></div>
      <div class="orb w-[420px] h-[420px] -top-20 -left-20" style="background:radial-gradient(circle, ${meta.color}, transparent 70%); opacity:.4;"></div>
      <div class="orb w-[360px] h-[360px] top-32 right-0" style="background:radial-gradient(circle, ${meta.accent}, transparent 70%); opacity:.4;"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div class="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center">
          <div data-rv="up">
            <span class="chip chip-${slug}">${esc(projectDim)}</span>
            <h1 class="font-display font-bold text-5xl lg:text-7xl mt-4 tracking-tight leading-[1.05] text-slate-900 dark:text-white">
              ${esc(projectName)}.
            </h1>
            <p class="mt-4 text-2xl gt-${slug} font-display">${esc(tagline)}</p>
            <p class="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-xl">${esc(summary)}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="join.html?journey=learner&project=${slug}" class="btn-primary rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                ${esc(L.heroJoin)} · ${esc(projectName)}
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <a href="#books" class="btn-ghost rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                <i data-lucide="book-open" class="w-4 h-4"></i>
                ${esc(L.readBooks)}
              </a>
            </div>
          </div>
          <div class="relative" data-rv="zoom">
            <div class="aspect-square max-w-[460px] mx-auto relative">
              <span data-b30-project="${slug}" data-size="380" class="block float-y"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SUB-MENU strip -->
    <nav class="border-y border-slate-200/60 dark:border-white/5 bg-white/60 dark:bg-slate-950/60 backdrop-blur sticky top-20 z-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 flex gap-6 overflow-x-auto no-scrollbar text-sm py-3">
        <a href="#overview"  class="link-underline whitespace-nowrap">${esc(L.smOverview)}</a>
        <a href="#vision"    class="link-underline whitespace-nowrap">${esc(L.smVision)}</a>
        <a href="#books"     class="link-underline whitespace-nowrap">${esc(L.smBooks)}</a>
        <a href="#webbook"   class="link-underline whitespace-nowrap">${esc(L.smWebbook)}</a>
        <a href="#tools"     class="link-underline whitespace-nowrap">${esc(L.smTools)}</a>
        <a href="#path"      class="link-underline whitespace-nowrap">${esc(L.smPath)}</a>
        <a href="#community" class="link-underline whitespace-nowrap">${esc(L.smCommunity)}</a>
        <a href="#roadmap"   class="link-underline whitespace-nowrap">${esc(L.smRoadmap)}</a>
        <a href="#join"      class="link-underline whitespace-nowrap">${esc(L.smJoin)}</a>
      </div>
    </nav>

    <!-- OVERVIEW -->
    <section id="overview" class="py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <div class="grid sm:grid-cols-3 gap-4 stagger" data-rv="up">
          <div class="glass rounded-2xl p-5">
            <div class="text-xs uppercase tracking-widest text-slate-500">${esc(L.tool)}</div>
            <div class="mt-1 font-semibold text-slate-900 dark:text-white">${esc(meta.tool)}</div>
          </div>
          <div class="glass rounded-2xl p-5">
            <div class="text-xs uppercase tracking-widest text-slate-500">${esc(L.currency)}</div>
            <div class="mt-1 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <span data-b30-currency="${meta.currency}" data-size="32"></span>
              ${esc(meta.currency)} — ${esc(currencyName)}
            </div>
          </div>
          <div class="glass rounded-2xl p-5">
            <div class="text-xs uppercase tracking-widest text-slate-500">${esc(L.year)}</div>
            <div class="mt-1 font-semibold text-slate-900 dark:text-white">${esc(meta.year)} · ${esc(statusLabel)}</div>
          </div>
        </div>
        <div class="glass rounded-2xl p-6 mt-6" data-rv="up">
          <div class="text-xs uppercase tracking-widest text-slate-500">${esc(L.diseaseAddr)}</div>
          <div class="mt-2 text-slate-700 dark:text-slate-300">${esc(disease)}</div>
        </div>
      </div>
    </section>

    <!-- VISION + VERSE -->
    <section id="vision" class="py-20 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
      <div class="absolute inset-0 mesh-bg opacity-30"></div>
      <div class="max-w-4xl mx-auto px-4 sm:px-6 text-center relative" data-rv="up">
        <span class="chip chip-${slug}">${esc(L.visionChip)}</span>
        <h2 class="font-display font-bold text-3xl lg:text-4xl mt-4 text-slate-900 dark:text-white">${esc(L.anchorTitle)}</h2>
        <blockquote class="verse mt-8 text-3xl text-slate-900 dark:text-white">${esc(verseAr)}</blockquote>
        <p class="verse-en mt-3 text-lg">"${esc(verseEn)}" — ${esc(verseRef)}</p>
      </div>
    </section>

    <!-- BOOKS -->
    <section id="books" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="flex items-end justify-between flex-wrap gap-3">
          <div data-rv="up">
            <span class="chip chip-${slug}">${esc(L.booksChip)}</span>
            <h2 class="font-display font-bold text-3xl lg:text-4xl mt-3 text-slate-900 dark:text-white">
              ${esc(projectName)} ${esc(L.booksTitleSfx)}
            </h2>
          </div>
          <a href="books.html" class="btn-ghost rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">
            ${esc(L.allBooksCta)} <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>

        <div class="mt-10 grid md:grid-cols-3 gap-5 stagger" data-rv="up">
          ${books.map((b, idx) => `
            <article class="b30-book-card glass rounded-2xl p-6 tilt shine relative overflow-hidden group flex flex-col"
                     data-rv="up"
                     style="--book-color:${meta.color}; --book-accent:${meta.accent}; animation-delay:${idx * 80}ms;">
              <!-- decorative spine -->
              <span class="absolute left-0 top-0 bottom-0 w-1.5"
                    style="background:linear-gradient(180deg, ${meta.color}, ${meta.accent});"></span>

              <!-- floating book glyph -->
              <span class="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-20 group-hover:opacity-30 transition-opacity"
                    style="background:radial-gradient(circle, ${meta.accent}, transparent 70%);"></span>

              <div class="relative">
                <div class="flex items-center justify-between">
                  <span class="text-xs uppercase tracking-widest font-semibold"
                        style="color:${meta.color}">${esc(b.n)}</span>
                  <span class="b30-book-price inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full text-white"
                        style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                    ${num(b.price)} ${esc(L.bookPriceUnit)}
                  </span>
                </div>

                <h3 class="font-display font-bold text-xl mt-3 text-slate-900 dark:text-white group-hover:gt-${slug} transition-colors">
                  ${esc(b.t)}
                </h3>
                <p class="mt-2 text-sm text-slate-500 flex-1">${esc(b.d)}</p>

                <div class="mt-5 flex items-center justify-between gap-3 flex-wrap">
                  <a href="webbook-${slug}.html#book-${idx + 1}"
                     class="inline-flex items-center gap-1 text-sm font-semibold link-underline"
                     style="color:${meta.color}">
                    ${esc(L.readSample)} <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </a>
                  <a href="webbook-${slug}.html?book=${idx + 1}"
                     class="b30-book-cta inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold text-white shadow-sm hover:shadow-lg transition-all"
                     style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent});">
                    <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                    ${esc(L.buyBook)}
                  </a>
                </div>
              </div>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <!-- WEBBOOK -->
    <section id="webbook" class="py-16 bg-slate-50 dark:bg-slate-900/40">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div data-rv="right">
          <span class="chip chip-${slug}">${esc(L.webbookChip)}</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">
            ${esc(projectName)} ${esc(L.webbookTitleSfx)}
          </h2>
          <p class="mt-3 text-slate-500">${esc(L.wbVersioned)} · ${esc(L.wbMultilingual)} · ${esc(L.wbAccessible)}.</p>
          <div class="mt-5 flex flex-wrap gap-3">
            <a href="webbook-${slug}.html"
               class="btn-primary rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
              <i data-lucide="book-open-text" class="w-4 h-4"></i>
              ${esc(L.webbookCta)}
            </a>
            <a href="webbooks.html"
               class="btn-ghost rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
              ${esc(L.webbookAbout)} <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
        <div class="glass rounded-2xl p-6 space-y-3 text-sm" data-rv="left">
          <div class="flex items-center gap-3"><i data-lucide="git-branch"    class="w-4 h-4 text-slate-500"></i> ${esc(L.wbVersioned)}</div>
          <div class="flex items-center gap-3"><i data-lucide="languages"     class="w-4 h-4 text-slate-500"></i> ${esc(L.wbMultilingual)}</div>
          <div class="flex items-center gap-3"><i data-lucide="accessibility" class="w-4 h-4 text-slate-500"></i> ${esc(L.wbAccessible)}</div>
          <div class="flex items-center gap-3"><i data-lucide="quote"         class="w-4 h-4 text-slate-500"></i> ${esc(L.wbCitations)}</div>
          <div class="flex items-center gap-3"><i data-lucide="users"         class="w-4 h-4 text-slate-500"></i> ${esc(L.wbMarginalia)}</div>
        </div>
      </div>
    </section>

    <!-- TOOLS -->
    <section id="tools" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div data-rv="up">
          <span class="chip chip-${slug}">${esc(L.toolsChip)}</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">
            ${esc(L.toolsTitlePre)} ${esc(projectName)} ${esc(L.toolsTitleSfx)}
          </h2>
        </div>
        <ul class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger" data-rv="up">
          ${tools.map(toolName => `
            <li class="glass rounded-xl p-5 flex items-start gap-3">
              <span class="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                    style="background:${meta.color}">
                <i data-lucide="wrench" class="w-4 h-4"></i>
              </span>
              <div class="font-medium text-slate-900 dark:text-white">${esc(toolName)}</div>
            </li>`).join('')}
        </ul>
      </div>
    </section>

    <!-- LEARNING PATH -->
    <section id="path" class="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <div data-rv="up">
          <span class="chip chip-${slug}">${esc(L.pathChip)}</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">${esc(L.pathTitle)}</h2>
        </div>
        <ol class="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 stagger" data-rv="up">
          <li class="glass rounded-2xl p-5">
            <div class="font-display font-bold text-2xl" style="color:${meta.color}">L1</div>
            <div class="font-semibold mt-1 text-slate-900 dark:text-white">${esc(L.l1t)}</div>
            <div class="text-sm text-slate-500 mt-1">${esc(L.l1d)}</div>
          </li>
          <li class="glass rounded-2xl p-5">
            <div class="font-display font-bold text-2xl" style="color:${meta.color}">L2</div>
            <div class="font-semibold mt-1 text-slate-900 dark:text-white">${esc(L.l2t)}</div>
            <div class="text-sm text-slate-500 mt-1">${esc(L.l2d).replace('SelfAI-' + 'X', 'SelfAI-' + selfAILetter)}</div>
          </li>
          <li class="glass rounded-2xl p-5">
            <div class="font-display font-bold text-2xl" style="color:${meta.color}">L3</div>
            <div class="font-semibold mt-1 text-slate-900 dark:text-white">${esc(L.l3t)}</div>
            <div class="text-sm text-slate-500 mt-1">${esc(L.l3d)}</div>
          </li>
          <li class="glass rounded-2xl p-5">
            <div class="font-display font-bold text-2xl" style="color:${meta.color}">L4</div>
            <div class="font-semibold mt-1 text-slate-900 dark:text-white">${esc(L.l4t)}</div>
            <div class="text-sm text-slate-500 mt-1">${esc(L.l4d)}</div>
          </li>
        </ol>
      </div>
    </section>

    <!-- COMMUNITY -->
    <section id="community" class="py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div data-rv="right">
          <span class="chip chip-${slug}">${esc(L.communityChip)}</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">${esc(L.communityTitle)}</h2>
          <p class="mt-3 text-slate-500">${esc(community)}</p>
          <div class="mt-6 flex gap-3">
            <a href="discussions.html" class="btn-ghost rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">
              <i data-lucide="message-square" class="w-4 h-4"></i> ${esc(L.discussions)}
            </a>
            <a href="events.html" class="btn-ghost rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">
              <i data-lucide="calendar" class="w-4 h-4"></i> ${esc(L.events)}
            </a>
          </div>
        </div>
        <div class="glass rounded-2xl p-6 relative overflow-hidden" data-rv="left">
          <div class="absolute inset-0 aurora opacity-30"></div>
          <div class="relative">
            <div class="flex -space-x-2">
              ${[1,2,3,4,5].map(() => `<span class="w-10 h-10 rounded-full" style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent}); border:2px solid var(--bg);"></span>`).join('')}
            </div>
            <p class="mt-4 italic text-slate-600 dark:text-slate-300">"${esc(L.testimonial)}"</p>
            <p class="text-xs text-slate-500 mt-2">${esc(L.testAttrPre)} ${esc(projectName)} ${esc(L.testAttrSfx)}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ROADMAP -->
    <section id="roadmap" class="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <div data-rv="up">
          <span class="chip chip-${slug}">${esc(L.roadmapChip)}</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">
            ${esc(L.roadmapTitlePre)} ${esc(projectName)} ${esc(L.roadmapTitleSfx)}
          </h2>
        </div>
        <ol class="mt-8 space-y-3 stagger" data-rv="up">
          <li class="glass rounded-xl p-5 flex gap-4">
            <span class="font-display font-bold text-xl" style="color:${meta.color}">${esc(meta.year)}</span>
            <div>
              <div class="font-semibold text-slate-900 dark:text-white">${esc(L.y0t)}</div>
              <div class="text-sm text-slate-500">${esc(L.y0d)}</div>
            </div>
          </li>
          <li class="glass rounded-xl p-5 flex gap-4">
            <span class="font-display font-bold text-xl" style="color:${meta.color}">+1</span>
            <div>
              <div class="font-semibold text-slate-900 dark:text-white">${esc(L.y1t)}</div>
              <div class="text-sm text-slate-500">${esc(L.y1d)}</div>
            </div>
          </li>
          <li class="glass rounded-xl p-5 flex gap-4">
            <span class="font-display font-bold text-xl" style="color:${meta.color}">+2</span>
            <div>
              <div class="font-semibold text-slate-900 dark:text-white">${esc(L.y2t)}</div>
              <div class="text-sm text-slate-500">${esc(L.y2d)}</div>
            </div>
          </li>
          <li class="glass rounded-xl p-5 flex gap-4">
            <span class="font-display font-bold text-xl" style="color:${meta.color}">2030</span>
            <div>
              <div class="font-semibold text-slate-900 dark:text-white">${esc(L.y3t)}</div>
              <div class="text-sm text-slate-500">${esc(L.y3d)}</div>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- JOIN -->
    <section id="join" class="py-20">
      <div class="max-w-3xl mx-auto px-4 sm:px-6">
        <div class="glass rounded-3xl p-8 sm:p-12 relative overflow-hidden" data-rv="up">
          <div class="absolute inset-0" style="background:linear-gradient(135deg, ${meta.color}22, ${meta.accent}22);"></div>
          <div class="relative">
            <span class="chip chip-${slug}">${esc(L.joinChip)}</span>
            <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">
              ${esc(L.joinTitlePre)} ${esc(projectName)} ${esc(L.joinTitleSfx)}
            </h2>
            <p class="mt-3 text-slate-500">${esc(L.joinBody)}</p>
            <form data-join class="mt-6 grid sm:grid-cols-2 gap-3">
              <input name="name" required placeholder="${esc(L.joinNamePh)}"
                     class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input name="email" type="email" required placeholder="${esc(L.joinEmailPh)}"
                     class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input type="hidden" name="journey" value="learner" />
              <input type="hidden" name="project_interest" value="${slug}" />
              <textarea name="motivation" rows="3"
                        placeholder="${esc(L.joinMotivPre)} ${esc(projectName)}?"
                        class="sm:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"></textarea>
              <button type="submit"
                      class="sm:col-span-2 btn-primary rounded-lg px-4 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2">
                ${esc(L.joinBtnPre)} ${esc(projectName)}
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
    `;

    // ---- Post-injection wiring ------------------------------------------
    // 1. Re-render auto logos (project glyphs, currency badges)
    if (window.B30Logos && typeof window.B30Logos.renderAuto === 'function') {
      window.B30Logos.renderAuto();
    }

    // 2. Re-create lucide icons inside the new DOM
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // 3. Re-observe [data-rv] elements with the IntersectionObserver
    //    so the freshly-injected sections actually fade in. Without this,
    //    the [data-rv]{opacity:0} CSS rule keeps everything hidden.
    if (window.B30Reveal && typeof window.B30Reveal.observe === 'function') {
      window.B30Reveal.observe(root);
    } else {
      // Hard fallback: if the observer module isn't ready yet, force visibility.
      root.querySelectorAll('[data-rv]').forEach(el => {
        el.classList.add('rv-in');
      });
    }

    // 4. Apply any [data-i18n] attributes that we *did* leave declarative
    //    (safety in case translators add some via partials).
    if (window.B30I18n && typeof window.B30I18n.apply === 'function') {
      window.B30I18n.apply(root);
    }
  }

  // -------------------------------------------------------------------------
  // Boot
  // -------------------------------------------------------------------------

  function boot() {
    // Wait for i18n to be ready (so the first paint already has translations).
    if (window.B30I18n && window.B30I18n.ready && typeof window.B30I18n.ready.then === 'function') {
      window.B30I18n.ready.then(() => {
        render();
        // Re-render whenever the user switches language.
        if (typeof window.B30I18n.onChange === 'function') {
          window.B30I18n.onChange(render);
        }
      }).catch(() => {
        // Even if i18n boot fails, draw something (keys will leak but the
        // page will not be blank).
        render();
      });
    } else {
      // i18n not present at all — degrade gracefully.
      render();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
