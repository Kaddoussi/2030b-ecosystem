/* 2030B Ecosystem — Full hierarchical mega-menu (i18n driven).
 *
 * Structure (5 top items) is defined here; every label/description comes
 * from the active language bundle (common.<lang>.json -> mega.*).
 * Drop a translated file in /i18n/common.<lang>.json and the menu speaks it.
 */
(function () {
  // Structural definition only — text is resolved via B30I18n.t().
  const NAV = [
    {
      key: 'ecosystem',
      titleKey: 'mega.ecosystem.title',
      promoTagKey: 'mega.ecosystem.promo_tag',
      promoTitleKey: 'mega.ecosystem.promo_title',
      promoBodyKey: 'mega.ecosystem.promo_body',
      promoHref: 'pages/vision.html',
      groups: [
        { headingKey: 'mega.ecosystem.start', items: [
          { i: 'home',    tKey: 'mega.ecosystem.items.home_t',    dKey: 'mega.ecosystem.items.home_d',    href: 'index.html' },
          { i: 'flag',    tKey: 'mega.ecosystem.items.start_t',   dKey: 'mega.ecosystem.items.start_d',   href: 'pages/start-here.html' },
          { i: 'compass', tKey: 'mega.ecosystem.items.overview_t',dKey: 'mega.ecosystem.items.overview_d',href: 'pages/ecosystem.html' }
        ]},
        { headingKey: 'mega.ecosystem.foundations', items: [
          { i: 'eye',    tKey: 'mega.ecosystem.items.vision_t',    dKey: 'mega.ecosystem.items.vision_d',    href: 'pages/vision.html' },
          { i: 'shield', tKey: 'mega.ecosystem.items.principles_t',dKey: 'mega.ecosystem.items.principles_d',href: 'pages/principles.html' },
          { i: 'map',    tKey: 'mega.ecosystem.items.map_t',       dKey: 'mega.ecosystem.items.map_d',       href: 'pages/map.html' },
          { i: 'route',  tKey: 'mega.ecosystem.items.roadmap_t',   dKey: 'mega.ecosystem.items.roadmap_d',   href: 'pages/roadmap.html' }
        ]}
      ]
    },
    {
      key: 'projects',
      titleKey: 'mega.projects.title',
      promoTagKey: 'mega.projects.promo_tag',
      promoTitleKey: 'mega.projects.promo_title',
      promoBodyKey: 'mega.projects.promo_body',
      promoHref: 'pages/project-smarter.html',
      groups: [
        { headingKey: 'mega.projects.building', items: [
          { i: 'brain-circuit', projectSlug: 'smarter',   year: 2025, href: 'pages/project-smarter.html' },
          { i: 'heart',         projectSlug: 'honester',  year: 2026, href: 'pages/project-honester.html' },
          { i: 'heart-pulse',   projectSlug: 'healthier', year: 2027, href: 'pages/project-healthier.html' },
          { i: 'lightbulb',     projectSlug: 'creater',   year: 2028, href: 'pages/project-creater.html' },
          { i: 'sparkles',      projectSlug: 'kinder',    year: 2029, href: 'pages/project-kinder.html' }
        ]},
        { headingKey: 'mega.projects.design', items: [
          { i: 'mountain',      projectSlug: 'braver',   href: 'pages/project-braver.html' },
          { i: 'feather',       projectSlug: 'wiser',    href: 'pages/project-wiser.html' },
          { i: 'scale',         projectSlug: 'fairer',   href: 'pages/project-fairer.html' },
          { i: 'bird',          projectSlug: 'freer',    href: 'pages/project-freer.html' },
          { i: 'sun',           projectSlug: 'grateful', href: 'pages/project-grateful.html' }
        ]},
        { headingKey: 'mega.projects.index', items: [
          { i: 'layout-grid', tKey: 'mega.projects.items.all_t', dKey: 'mega.projects.items.all_d', href: 'pages/projects.html' },
          { i: 'coins',       tKey: 'mega.projects.items.cur_t', dKey: 'mega.projects.items.cur_d', href: 'pages/currencies.html' }
        ]}
      ]
    },
    {
      key: 'books',
      titleKey: 'mega.books.title',
      promoTagKey: 'mega.books.promo_tag',
      promoTitleKey: 'mega.books.promo_title',
      promoBodyKey: 'mega.books.promo_body',
      promoHref: 'pages/webbooks.html',
      groups: [
        { headingKey: 'mega.books.all', items: [
          { i: 'library',   tKey: 'mega.books.items.all_t',        dKey: 'mega.books.items.all_d',        href: 'pages/books.html' },
          { i: 'list',      tKey: 'mega.books.items.by_proj_t',    dKey: 'mega.books.items.by_proj_d',    href: 'pages/books.html#by-project' },
          { i: 'route',     tKey: 'mega.books.items.by_journey_t', dKey: 'mega.books.items.by_journey_d', href: 'pages/books.html#by-journey' },
          { i: 'book-open', tKey: 'mega.books.items.sample_t',     dKey: 'mega.books.items.sample_d',     href: 'pages/book.html' }
        ]},
        { headingKey: 'mega.books.webbooks', items: [
          { i: 'globe',       tKey: 'mega.books.items.wb_home_t', dKey: 'mega.books.items.wb_home_d', href: 'pages/webbooks.html' },
          { i: 'feather',     tKey: 'mega.books.items.wb_auth_t', dKey: 'mega.books.items.wb_auth_d', href: 'pages/webbooks.html#authors' },
          { i: 'book-marked', tKey: 'mega.books.items.wb_read_t', dKey: 'mega.books.items.wb_read_d', href: 'pages/webbooks.html#readers' },
          { i: 'building',    tKey: 'mega.books.items.wb_org_t',  dKey: 'mega.books.items.wb_org_d',  href: 'pages/webbooks.html#orgs' }
        ]}
      ]
    },
    {
      key: 'learn',
      titleKey: 'mega.learn.title',
      promoTagKey: 'mega.learn.promo_tag',
      promoTitleKey: 'mega.learn.promo_title',
      promoBodyKey: 'mega.learn.promo_body',
      promoHref: 'pages/program-learning.html',
      groups: [
        { headingKey: 'mega.learn.journeys', items: [
          { i: 'book-open',     tKey: 'mega.learn.items.j_reader_t',     dKey: 'mega.learn.items.j_reader_d',     href: 'pages/journey-reader.html' },
          { i: 'graduation-cap',tKey: 'mega.learn.items.j_learner_t',    dKey: 'mega.learn.items.j_learner_d',    href: 'pages/journey-learner.html' },
          { i: 'hammer',        tKey: 'mega.learn.items.j_builder_t',    dKey: 'mega.learn.items.j_builder_d',    href: 'pages/journey-builder.html' },
          { i: 'school',        tKey: 'mega.learn.items.j_educator_t',   dKey: 'mega.learn.items.j_educator_d',   href: 'pages/journey-educator.html' },
          { i: 'handshake',     tKey: 'mega.learn.items.j_partner_t',    dKey: 'mega.learn.items.j_partner_d',    href: 'pages/journey-partner.html' },
          { i: 'users',         tKey: 'mega.learn.items.j_contributor_t',dKey: 'mega.learn.items.j_contributor_d',href: 'pages/journey-contributor.html' }
        ]},
        { headingKey: 'mega.learn.programs', items: [
          { i: 'rocket',    tKey: 'mega.learn.items.p_learning_t', dKey: 'mega.learn.items.p_learning_d', href: 'pages/program-learning.html' },
          { i: 'wrench',    tKey: 'mega.learn.items.p_builder_t',  dKey: 'mega.learn.items.p_builder_d',  href: 'pages/program-builder.html' },
          { i: 'school',    tKey: 'mega.learn.items.p_educator_t', dKey: 'mega.learn.items.p_educator_d', href: 'pages/program-educator.html' },
          { i: 'handshake', tKey: 'mega.learn.items.p_partner_t',  dKey: 'mega.learn.items.p_partner_d',  href: 'pages/program-partner.html' }
        ]},
        { headingKey: 'mega.learn.library_tools', items: [
          { i: 'library',     tKey: 'mega.learn.items.library_t',  dKey: 'mega.learn.items.library_d',  href: 'pages/library.html' },
          { i: 'spell-check', tKey: 'mega.learn.items.glossary_t', dKey: 'mega.learn.items.glossary_d', href: 'pages/glossary.html' },
          { i: 'help-circle', tKey: 'mega.learn.items.faqs_t',     dKey: 'mega.learn.items.faqs_d',     href: 'pages/faqs.html' },
          { i: 'rss',         tKey: 'mega.learn.items.news_t',     dKey: 'mega.learn.items.news_d',     href: 'pages/news.html' }
        ]}
      ]
    },
    {
      key: 'community',
      titleKey: 'mega.community.title',
      promoTagKey: 'mega.community.promo_tag',
      promoTitleKey: 'mega.community.promo_title',
      promoBodyKey: 'mega.community.promo_body',
      promoHref: 'pages/principles.html',
      groups: [
        { headingKey: 'mega.community.people', items: [
          { i: 'users',         tKey: 'mega.community.items.home_t',   dKey: 'mega.community.items.home_d',   href: 'pages/community.html' },
          { i: 'message-square',tKey: 'mega.community.items.disc_t',   dKey: 'mega.community.items.disc_d',   href: 'pages/discussions.html' },
          { i: 'calendar',      tKey: 'mega.community.items.evt_t',    dKey: 'mega.community.items.evt_d',    href: 'pages/events.html' },
          { i: 'medal',         tKey: 'mega.community.items.contrib_t',dKey: 'mega.community.items.contrib_d',href: 'pages/contributors.html' }
        ]},
        { headingKey: 'mega.community.about', items: [
          { i: 'user',  tKey: 'mega.community.items.maher_t',  dKey: 'mega.community.items.maher_d',  href: 'pages/about-maher.html' },
          { i: 'mail',  tKey: 'mega.community.items.contact_t',dKey: 'mega.community.items.contact_d',href: 'pages/contact.html' },
          { i: 'log-in',tKey: 'mega.community.items.join_t',   dKey: 'mega.community.items.join_d',   href: 'pages/join.html' },
          { i: 'send',  tKey: 'mega.community.items.news_t',   dKey: 'mega.community.items.news_d',   href: 'pages/contact.html#newsletter' }
        ]},
        { headingKey: 'mega.community.build', items: [
          { i: 'sparkles',    tKey: 'mega.community.items.heros_t',  dKey: 'mega.community.items.heros_d',  href: 'pages/heros.html' },
          { i: 'layout-grid', tKey: 'mega.community.items.sect_t',   dKey: 'mega.community.items.sect_d',   href: 'pages/sections.html' },
          { i: 'book-open',   tKey: 'mega.community.items.docs_t',   dKey: 'mega.community.items.docs_d',   href: 'pages/documentations.html' },
          { i: 'layout',      tKey: 'mega.community.items.blocks_t', dKey: 'mega.community.items.blocks_d', href: 'pages/blocks.html' }
        ]}
      ]
    }
  ];

  function T() { return (window.B30I18n && window.B30I18n.t) || ((k) => k); }

  function projectItemText(it) {
    const t = T();
    if (it.projectSlug) {
      const name = t(`projects.${it.projectSlug}.name`);
      const dim  = t(`projects.${it.projectSlug}.dim`);
      const cur  = (window.B30Logos && window.B30Logos.PROJECTS.find(p => p.slug === it.projectSlug)?.currency) || '';
      const year = it.year ? ` · ${it.year}` : '';
      return { title: name, desc: `${dim} · ${cur}${year}` };
    }
    return { title: t(it.tKey), desc: t(it.dKey) };
  }

  function buildItem(it, prefix) {
    const { title, desc } = projectItemText(it);
    return `
      <a href="${prefix}${it.href}" class="group flex items-start gap-3 p-3 rounded-xl hover:bg-indigo-500/5 transition">
        <span class="mt-0.5 w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0 group-hover:bg-indigo-500 group-hover:text-white transition">
          <i data-lucide="${it.i}" class="w-4 h-4"></i>
        </span>
        <span>
          <span class="block text-sm font-semibold text-slate-900 dark:text-white">${title}</span>
          <span class="block text-xs text-slate-500 mt-0.5">${desc}</span>
        </span>
      </a>`;
  }

  function buildPanel(def, prefix) {
    const t = T();
    const cols = def.groups.map(g => `
      <div>
        <p class="text-[11px] uppercase tracking-widest text-slate-500 font-semibold mb-2 px-3">${t(g.headingKey)}</p>
        <div class="space-y-1">${g.items.map(it => buildItem(it, prefix)).join('')}</div>
      </div>`).join('');

    const promo = def.promoHref ? `
      <a href="${prefix}${def.promoHref}" class="rounded-2xl p-5 bg-gradient-to-br from-indigo-600 via-cyan-500 to-pink-500 text-white block hover:brightness-110 transition relative overflow-hidden">
        <div class="absolute inset-0 grid-bg opacity-30"></div>
        <div class="relative">
          <span class="inline-block text-[11px] uppercase tracking-widest bg-white/20 rounded-full px-2 py-0.5">${t(def.promoTagKey)}</span>
          <h4 class="font-display font-bold text-lg mt-3">${t(def.promoTitleKey)}</h4>
          <p class="text-sm text-white/85 mt-1.5">${t(def.promoBodyKey)}</p>
          <span class="text-sm font-semibold mt-3 inline-flex items-center gap-1">${t('common.read_more')} <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </div>
      </a>` : '';

    return `
      <div data-mega-panel="${def.key}" class="hidden absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(1040px,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] z-50">
        <div class="glass rounded-2xl p-5 shadow-2xl shadow-indigo-500/10 border border-slate-200/60 dark:border-white/10 mega-panel-enter">
          <div class="grid lg:grid-cols-[1.6fr_1fr] gap-5">
            <div class="grid sm:grid-cols-${ Math.min(def.groups.length, 3) } gap-4">${cols}</div>
            ${promo}
          </div>
        </div>
      </div>`;
  }

  function buildTriggers(prefix) {
    const t = T();
    return NAV.map(def => `
      <li class="static" data-mega-trigger="${def.key}">
        <button class="link-underline flex items-center gap-1 py-2">
          ${t(def.titleKey)} <i data-lucide="chevron-down" class="w-4 h-4 transition-transform"></i>
        </button>
        ${buildPanel(def, prefix)}
      </li>`).join('');
  }

  function buildMobile(prefix) {
    const t = T();
    return NAV.map(def => `
      <details class="border-b border-slate-200/60 dark:border-white/5 py-2">
        <summary class="font-semibold py-2 cursor-pointer flex items-center justify-between">
          ${t(def.titleKey)} <i data-lucide="chevron-down" class="w-4 h-4"></i>
        </summary>
        <div class="pl-2 pb-2 space-y-1">
          ${def.groups.flatMap(g => g.items).map(it => {
            const { title } = projectItemText(it);
            return `<a href="${prefix}${it.href}" class="block py-1.5 text-sm text-slate-600 dark:text-slate-400">${title}</a>`;
          }).join('')}
        </div>
      </details>`).join('');
  }

  function buildMegaMenu() {
    const host = document.querySelector('[data-mega-host]');
    const mhost = document.querySelector('[data-mega-mobile]');
    if (!host) return false;
    const prefix = host.dataset.prefix || '';
    host.innerHTML = buildTriggers(prefix);
    if (mhost) mhost.innerHTML = buildMobile(prefix);
    host.dataset.megaBuilt = '1';

    const CLOSE_DELAY = 120;
    let closeTimer = null;
    let activeLi = null;

    function closeAll() {
      host.querySelectorAll('[data-mega-panel]').forEach(p => p.classList.add('hidden'));
      host.querySelectorAll('.lucide-chevron-down').forEach(c => c.classList.remove('rotate-180'));
      host.querySelectorAll('[data-mega-trigger]').forEach(li => li.removeAttribute('data-open'));
      activeLi = null;
    }

    host.querySelectorAll('[data-mega-trigger]').forEach(li => {
      const panel  = li.querySelector('[data-mega-panel]');
      const chev   = li.querySelector('.lucide-chevron-down');
      const button = li.querySelector('button');

      const open = () => {
        clearTimeout(closeTimer);
        if (activeLi && activeLi !== li) {
          activeLi.querySelector('[data-mega-panel]')?.classList.add('hidden');
          activeLi.querySelector('.lucide-chevron-down')?.classList.remove('rotate-180');
          activeLi.removeAttribute('data-open');
        }
        panel.classList.remove('hidden');
        chev?.classList.add('rotate-180');
        li.setAttribute('data-open', '');
        button?.setAttribute('aria-expanded', 'true');
        activeLi = li;
      };
      const scheduleClose = () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          panel.classList.add('hidden');
          chev?.classList.remove('rotate-180');
          li.removeAttribute('data-open');
          button?.setAttribute('aria-expanded', 'false');
          if (activeLi === li) activeLi = null;
        }, CLOSE_DELAY);
      };

      li.addEventListener('mouseenter', open);
      li.addEventListener('mouseleave', scheduleClose);
      panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      panel.addEventListener('mouseleave', scheduleClose);

      button?.setAttribute('aria-haspopup', 'true');
      button?.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', e => {
        e.preventDefault();
        panel.classList.contains('hidden') ? open() : scheduleClose();
      });
      li.addEventListener('focusin', open);
      li.addEventListener('focusout', (e) => {
        if (!li.contains(e.relatedTarget)) scheduleClose();
      });
    });

    document.addEventListener('click', (e) => { if (!host.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

    if (window.lucide) try { lucide.createIcons(); } catch(e){}
    document.dispatchEvent(new CustomEvent('megamenu:rendered'));
    return true;
  }

  // Build once i18n + shell are both ready
  async function tryBuild(retry) {
    if (window.B30I18n) {
      try { await window.B30I18n.ready; } catch {}
    }
    if (buildMegaMenu()) return;
    if (retry > 0) setTimeout(() => tryBuild(retry - 1), 80);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => tryBuild(20));
  } else {
    tryBuild(20);
  }
  document.addEventListener('shell:rendered', () => tryBuild(5));
  // Rebuild whenever language changes
  if (window.B30I18n) window.B30I18n.onChange(() => buildMegaMenu());
  else document.addEventListener('DOMContentLoaded', () => {
    if (window.B30I18n) window.B30I18n.onChange(() => buildMegaMenu());
  });

  window.B30Mega = { build: buildMegaMenu };
})();
