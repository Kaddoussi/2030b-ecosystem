/* 2030B Ecosystem — Renders nav + footer + language drawer on every page.
 * Place <div data-shell></div> at top and <div data-shell-foot></div> at bottom.
 * Set <body data-prefix=""> for root pages, or data-prefix="../" for /pages/.
 * Every label is read from B30I18n.t(...) so changing language re-renders.
 */
(function () {
  function T() { return (window.B30I18n && window.B30I18n.t) || ((k) => k); }

  function navHTML(prefix) {
    const t = T();
    return `
    <header class="fixed top-0 inset-x-0 z-50" data-brand-id-hide>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-3">
        <nav class="glass rounded-2xl flex items-center justify-between px-4 sm:px-6 py-3 relative">
          <a href="${prefix}index.html" class="flex items-center gap-2 group" aria-label="${t('brand.name')}">
            <span class="relative inline-flex w-9 h-9 items-center justify-center">
              <span data-b30-logo="master" data-size="36" class="block b30-svg-anim"></span>
            </span>
            <span class="brand-id-text font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              2030<span class="bg-gradient-to-br from-indigo-500 via-cyan-500 to-pink-500 bg-clip-text text-transparent">B</span>
            </span>
          </a>

          <ul data-mega-host data-prefix="${prefix}" class="hidden lg:flex items-center gap-7 text-sm font-medium"></ul>

          <div class="flex items-center gap-1.5">
            <button class="nav-icon-btn btn-ghost text-slate-700 dark:text-slate-200" data-lang-toggle aria-label="${t('nav.language')}" title="${t('nav.language')}">
              <i data-lucide="languages" class="w-5 h-5"></i>
              <span class="ring-pulse"></span>
            </button>
            <button class="nav-icon-btn btn-ghost text-slate-700 dark:text-slate-200" data-aside-toggle="b30-aside-user" aria-label="${t('nav.account')}" title="${t('nav.account')}">
              <i data-lucide="user-circle" class="w-5 h-5"></i>
            </button>
            <button data-theme-toggle class="nav-icon-btn btn-ghost" aria-label="${t('nav.theme_toggle')}" title="${t('nav.theme_toggle')}">
              <i data-theme-icon="sun" data-lucide="sun" class="w-5 h-5"></i>
              <i data-theme-icon="moon" data-lucide="moon" class="w-5 h-5 hidden"></i>
            </button>
            <a href="${prefix}pages/join.html" class="hidden sm:inline-flex btn-primary rounded-lg px-4 py-2 text-sm font-semibold items-center gap-1 ml-1">
              ${t('nav.join')} <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            <button data-mobile-toggle class="lg:hidden btn-ghost rounded-lg w-10 h-10 flex items-center justify-center" aria-label="${t('nav.menu')}"><i data-lucide="menu" class="w-5 h-5"></i></button>
          </div>
        </nav>
        <div id="mobileMenu" class="hidden lg:hidden glass rounded-2xl mt-2 p-4 max-h-[80vh] overflow-y-auto">
          <div data-mega-mobile></div>
          <a href="${prefix}pages/join.html" class="btn-primary rounded-lg px-4 py-2 text-sm font-semibold inline-flex mt-3">${t('nav.join')}</a>
        </div>
      </div>
    </header>`;
  }

  function footHTML(prefix) {
    const t = T();
    const p = prefix;
    const inPages = p === '../';
    const link = (slug) => inPages ? slug : `pages/${slug}`;
    return `
    <footer class="border-t border-slate-200/60 dark:border-white/5 pt-16 pb-8 mt-16 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-6 gap-10">
        <div class="md:col-span-2">
          <a href="${p}index.html" class="flex items-center gap-2">
            <span data-b30-logo="master" data-size="40" class="block"></span>
            <span class="font-display font-bold text-lg text-slate-900 dark:text-white">2030<span class="bg-gradient-to-br from-indigo-500 via-cyan-500 to-pink-500 bg-clip-text text-transparent">B</span></span>
          </a>
          <p class="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-sm">${t('brand.description')}</p>
          <form data-newsletter class="mt-5 flex max-w-sm" aria-label="${t('nav.newsletter_button')}">
            <input type="email" required placeholder="${t('nav.newsletter_placeholder')}" class="flex-1 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-l-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
            <button type="submit" class="btn-primary rounded-r-lg px-4 text-sm font-semibold">${t('nav.newsletter_button')}</button>
          </form>
          <p class="mt-3 text-xs text-slate-500">${t('nav.newsletter_hint')}</p>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">${t('footer.ecosystem')}</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('ecosystem.html')}" class="hover:text-indigo-500">${t('footer.links.overview')}</a></li>
            <li><a href="${link('vision.html')}" class="hover:text-indigo-500">${t('footer.links.vision')}</a></li>
            <li><a href="${link('principles.html')}" class="hover:text-indigo-500">${t('footer.links.principles')}</a></li>
            <li><a href="${link('map.html')}" class="hover:text-indigo-500">${t('footer.links.map')}</a></li>
            <li><a href="${link('roadmap.html')}" class="hover:text-indigo-500">${t('footer.links.roadmap')}</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">${t('footer.projects')}</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400" data-footer-projects></ul>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">${t('footer.build_with_us')}</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('books.html')}" class="hover:text-indigo-500">${t('footer.links.books_30')}</a></li>
            <li><a href="${link('webbooks.html')}" class="hover:text-indigo-500">${t('footer.links.webbooks')}</a></li>
            <li><a href="${link('journeys.html')}" class="hover:text-indigo-500">${t('footer.links.journeys')}</a></li>
            <li><a href="${link('programs.html')}" class="hover:text-indigo-500">${t('footer.links.programs')}</a></li>
            <li><a href="${link('community.html')}" class="hover:text-indigo-500">${t('footer.links.community')}</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">${t('footer.resources')}</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('library.html')}" class="hover:text-indigo-500">${t('footer.links.library')}</a></li>
            <li><a href="${link('glossary.html')}" class="hover:text-indigo-500">${t('footer.links.glossary')}</a></li>
            <li><a href="${link('faqs.html')}" class="hover:text-indigo-500">${t('footer.links.faqs')}</a></li>
            <li><a href="${link('news.html')}" class="hover:text-indigo-500">${t('footer.links.news')}</a></li>
            <li><a href="${link('about-maher.html')}" class="hover:text-indigo-500">${t('footer.links.about')}</a></li>
            <li><a href="${link('contact.html')}" class="hover:text-indigo-500">${t('footer.links.contact')}</a></li>
          </ul>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-slate-200/60 dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
        <p class="text-xs text-slate-500">${t('nav.footer_copyright')}</p>
        <div class="flex items-center gap-3 text-slate-500">
          <a href="${link('library.html')}" class="hover:text-indigo-500" aria-label="${t('footer.links.library')}"><i data-lucide="book-open" class="w-4 h-4"></i></a>
          <a href="${link('community.html')}" class="hover:text-indigo-500" aria-label="${t('footer.links.community')}"><i data-lucide="users" class="w-4 h-4"></i></a>
          <a href="${link('news.html')}" class="hover:text-indigo-500" aria-label="${t('footer.links.news')}"><i data-lucide="rss" class="w-4 h-4"></i></a>
          <a href="${link('contact.html')}" class="hover:text-indigo-500" aria-label="${t('footer.links.contact')}"><i data-lucide="mail" class="w-4 h-4"></i></a>
        </div>
      </div>
    </footer>`;
  }

  // Language drawer (translated; reads B30I18n.LANGS)
  function langDrawerHTML() {
    const t = T();
    const current = (window.B30I18n && window.B30I18n.getLang()) || 'en';
    const items = (window.B30I18n ? window.B30I18n.LANGS : [{code:'en',native:'English'}]).map(l => `
      <button data-lang-pick="${l.code}" class="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border ${l.code === current ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-200/60 dark:border-white/10 hover:border-indigo-400/60'} text-left">
        <span>
          <span class="block text-sm font-semibold text-slate-900 dark:text-white">${l.native}</span>
          <span class="block text-xs text-slate-500 mt-0.5">${l.label} · ${l.dir.toUpperCase()}</span>
        </span>
        ${l.code === 'en' ? `<span class="text-[10px] uppercase tracking-widest bg-indigo-500/15 text-indigo-500 rounded-full px-2 py-0.5">${t('language_drawer.default_badge')}</span>` : ''}
      </button>
    `).join('');
    return `
      <div id="b30-lang-drawer" class="fixed inset-0 z-[100] hidden" aria-hidden="true">
        <div data-lang-close class="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"></div>
        <aside class="absolute top-0 bottom-0 ltr:right-0 rtl:left-0 w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200/60 dark:border-white/10 flex flex-col">
          <header class="flex items-start justify-between gap-4 p-5 border-b border-slate-200/60 dark:border-white/10">
            <div>
              <h2 class="font-display font-bold text-lg text-slate-900 dark:text-white">${t('language_drawer.title')}</h2>
              <p class="text-xs text-slate-500 mt-1">${t('language_drawer.subtitle')}</p>
            </div>
            <button data-lang-close class="btn-ghost rounded-lg w-9 h-9 inline-flex items-center justify-center" aria-label="${t('common.close')}">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </header>
          <div class="flex-1 overflow-y-auto p-4 space-y-2">${items}</div>
        </aside>
      </div>`;
  }

  function renderFooterProjects() {
    const ul = document.querySelector('[data-footer-projects]');
    if (!ul || !window.B30Logos || !window.B30I18n) return;
    const t = window.B30I18n.t;
    const prefix = (document.body.dataset.prefix === '../') ? '' : 'pages/';
    const list = window.B30Logos.PROJECTS.slice(0, 5);
    ul.innerHTML = `
      <li><a href="${prefix}projects.html" class="hover:text-indigo-500">${t('footer.links.all_projects')}</a></li>
      ${list.map(p => `<li><a href="${prefix}project-${p.slug}.html" class="hover:text-indigo-500">${t('projects.' + p.slug + '.name')}</a></li>`).join('')}
    `;
  }

  function bindLangDrawer() {
    const open  = () => { const d = document.getElementById('b30-lang-drawer'); if (d) { d.classList.remove('hidden'); d.setAttribute('aria-hidden','false'); } };
    const close = () => { const d = document.getElementById('b30-lang-drawer'); if (d) { d.classList.add('hidden'); d.setAttribute('aria-hidden','true'); } };
    document.querySelectorAll('[data-lang-toggle]').forEach(b => b.addEventListener('click', open));
    document.querySelectorAll('[data-lang-close]').forEach(b => b.addEventListener('click', close));
    document.querySelectorAll('[data-lang-pick]').forEach(b => b.addEventListener('click', async () => {
      const code = b.getAttribute('data-lang-pick');
      if (window.B30I18n) await window.B30I18n.setLang(code);
      close();
    }));
  }

  function loadOnce(src) {
    if (document.querySelector(`script[data-auto-src="${src}"]`)) return;
    const s = document.createElement('script');
    s.src = src; s.dataset.autoSrc = src; s.defer = true;
    document.head.appendChild(s);
  }
  function loadCssOnce(href) {
    if (document.querySelector(`link[data-auto-css="${href}"]`)) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href; l.dataset.autoCss = href;
    document.head.appendChild(l);
  }

  async function renderShell() {
    const prefix = document.body && document.body.dataset.prefix || '';
    loadCssOnce(`${prefix}css/enhancements.css`);
    loadOnce(`${prefix}js/enhancements.js`);

    // Wait for i18n to load common bundle so the very first paint is in the
    // chosen language (avoids the "key flicker" of un-translated strings).
    if (window.B30I18n) {
      try { await window.B30I18n.ready; } catch {}
    }

    const head = document.querySelector('[data-shell]');
    const foot = document.querySelector('[data-shell-foot]');
    if (head) {
      head.innerHTML = navHTML(prefix);
      head.dataset.shellRendered = '1';
    }
    if (foot) {
      foot.innerHTML = footHTML(prefix);
      foot.dataset.shellRendered = '1';
    }
    // Inject language drawer once
    if (!document.getElementById('b30-lang-drawer')) {
      const wrap = document.createElement('div');
      wrap.innerHTML = langDrawerHTML();
      document.body.appendChild(wrap.firstElementChild);
    }
    bindLangDrawer();
    renderFooterProjects();

    if (window.B30Logos) try { window.B30Logos.renderAuto(); } catch(e){}
    if (window.lucide) try { lucide.createIcons(); } catch(e){}

    document.dispatchEvent(new CustomEvent('shell:rendered'));
  }

  // Re-render whenever the language changes
  if (window.B30I18n) {
    window.B30I18n.onChange(() => renderShell());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderShell);
  } else {
    renderShell();
  }
})();
