/* 2030B Ecosystem — Renders nav + footer on every page.
 * Place <div data-shell></div> at top and <div data-shell-foot></div> at bottom.
 * Set <body data-prefix=""> for root pages, or data-prefix="../" for /pages/.
 */
(function () {
  function navHTML(prefix) {
    return `
    <header class="fixed top-0 inset-x-0 z-50" data-brand-id-hide>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-3">
        <nav class="glass rounded-2xl flex items-center justify-between px-4 sm:px-6 py-3">
          <a href="${prefix}index.html" class="flex items-center gap-2 group" aria-label="2030B Ecosystem home">
            <span class="relative inline-flex w-9 h-9 items-center justify-center">
              <span data-b30-logo="master" data-size="36" class="block b30-svg-anim"></span>
            </span>
            <span class="brand-id-text font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              2030<span class="bg-gradient-to-br from-indigo-500 via-cyan-500 to-pink-500 bg-clip-text text-transparent">B</span>
            </span>
          </a>

          <ul data-mega-host data-prefix="${prefix}" class="hidden lg:flex items-center gap-7 text-sm font-medium"></ul>

          <div class="flex items-center gap-1.5">
            <button class="nav-icon-btn btn-ghost text-slate-700 dark:text-slate-200" data-aside-toggle="b30-aside-lang" aria-label="Choose language" title="Language">
              <i data-lucide="languages" class="w-5 h-5"></i>
              <span class="ring-pulse"></span>
            </button>
            <button class="nav-icon-btn btn-ghost text-slate-700 dark:text-slate-200" data-aside-toggle="b30-aside-user" aria-label="User account" title="Account">
              <i data-lucide="user-circle" class="w-5 h-5"></i>
            </button>
            <button data-theme-toggle class="nav-icon-btn btn-ghost" aria-label="Toggle theme">
              <i data-theme-icon="sun" data-lucide="sun" class="w-5 h-5"></i>
              <i data-theme-icon="moon" data-lucide="moon" class="w-5 h-5 hidden"></i>
            </button>
            <a href="${prefix}pages/join.html" class="hidden sm:inline-flex btn-primary rounded-lg px-4 py-2 text-sm font-semibold items-center gap-1 ml-1">
              Join us <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
            <button data-mobile-toggle class="lg:hidden btn-ghost rounded-lg w-10 h-10 flex items-center justify-center" aria-label="Menu"><i data-lucide="menu" class="w-5 h-5"></i></button>
          </div>
        </nav>
        <div id="mobileMenu" class="hidden lg:hidden glass rounded-2xl mt-2 p-4 max-h-[80vh] overflow-y-auto">
          <div data-mega-mobile></div>
          <a href="${prefix}pages/join.html" class="btn-primary rounded-lg px-4 py-2 text-sm font-semibold inline-flex mt-3">Join the ecosystem</a>
        </div>
      </div>
    </header>`;
  }

  function footHTML(prefix) {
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
          <p class="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-sm">
            A long-term educational and innovation ecosystem of <strong>10 projects, 30 books, 10 currencies</strong> — one for each dimension of a complete human. Tools not mandates. Servants, not repairers.
          </p>
          <form data-newsletter class="mt-5 flex max-w-sm" aria-label="Newsletter signup">
            <input type="email" required placeholder="you@domain.com" class="flex-1 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-l-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
            <button type="submit" class="btn-primary rounded-r-lg px-4 text-sm font-semibold">Subscribe</button>
          </form>
          <p class="mt-3 text-xs text-slate-500">Monthly field notes from the 10 projects. No noise.</p>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">Ecosystem</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('ecosystem.html')}" class="hover:text-indigo-500">Overview</a></li>
            <li><a href="${link('vision.html')}" class="hover:text-indigo-500">Vision</a></li>
            <li><a href="${link('principles.html')}" class="hover:text-indigo-500">Principles</a></li>
            <li><a href="${link('map.html')}" class="hover:text-indigo-500">Map</a></li>
            <li><a href="${link('roadmap.html')}" class="hover:text-indigo-500">Roadmap</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">Projects</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('projects.html')}" class="hover:text-indigo-500">All 10 projects</a></li>
            <li><a href="${link('project-smarter.html')}" class="hover:text-indigo-500">Be Smarter</a></li>
            <li><a href="${link('project-honester.html')}" class="hover:text-indigo-500">Be Honester</a></li>
            <li><a href="${link('project-healthier.html')}" class="hover:text-indigo-500">Be Healthier</a></li>
            <li><a href="${link('project-creater.html')}" class="hover:text-indigo-500">Be Creater</a></li>
            <li><a href="${link('project-kinder.html')}" class="hover:text-indigo-500">Be Kinder</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">Build with us</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('books.html')}" class="hover:text-indigo-500">The 30 Books</a></li>
            <li><a href="${link('webbooks.html')}" class="hover:text-indigo-500">WebBooks</a></li>
            <li><a href="${link('journeys.html')}" class="hover:text-indigo-500">Journeys</a></li>
            <li><a href="${link('programs.html')}" class="hover:text-indigo-500">Programs</a></li>
            <li><a href="${link('community.html')}" class="hover:text-indigo-500">Community</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold text-slate-900 dark:text-white text-sm">Resources</h4>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a href="${link('library.html')}" class="hover:text-indigo-500">Library</a></li>
            <li><a href="${link('glossary.html')}" class="hover:text-indigo-500">Glossary</a></li>
            <li><a href="${link('faqs.html')}" class="hover:text-indigo-500">FAQs</a></li>
            <li><a href="${link('news.html')}" class="hover:text-indigo-500">News</a></li>
            <li><a href="${link('about-maher.html')}" class="hover:text-indigo-500">About Maher</a></li>
            <li><a href="${link('contact.html')}" class="hover:text-indigo-500">Contact</a></li>
          </ul>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-slate-200/60 dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
        <p class="text-xs text-slate-500">© 2026 2030B Ecosystem · Founded by Maher · Open ideas, kind tools.</p>
        <div class="flex items-center gap-3 text-slate-500">
          <a href="${link('library.html')}" class="hover:text-indigo-500" aria-label="Library"><i data-lucide="book-open" class="w-4 h-4"></i></a>
          <a href="${link('community.html')}" class="hover:text-indigo-500" aria-label="Community"><i data-lucide="users" class="w-4 h-4"></i></a>
          <a href="${link('news.html')}" class="hover:text-indigo-500" aria-label="News"><i data-lucide="rss" class="w-4 h-4"></i></a>
          <a href="${link('contact.html')}" class="hover:text-indigo-500" aria-label="Contact"><i data-lucide="mail" class="w-4 h-4"></i></a>
        </div>
      </div>
    </footer>`;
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

  function renderShell() {
    const prefix = document.body && document.body.dataset.prefix || '';
    // Auto-load enhancements (loader, asides, active states, animated SVGs)
    loadCssOnce(`${prefix}css/enhancements.css`);
    loadOnce(`${prefix}js/enhancements.js`);

    const head = document.querySelector('[data-shell]');
    const foot = document.querySelector('[data-shell-foot]');
    if (head && !head.dataset.shellRendered) {
      head.innerHTML = navHTML(prefix);
      head.dataset.shellRendered = '1';
    }
    if (foot && !foot.dataset.shellRendered) {
      foot.innerHTML = footHTML(prefix);
      foot.dataset.shellRendered = '1';
    }
    // Render embedded SVG logos (after innerHTML insertion)
    if (window.B30Logos) try { window.B30Logos.renderAuto(); } catch(e){}
    if (window.lucide) try { lucide.createIcons(); } catch(e){}
    // Tell megamenu + enhancements the nav is now in the DOM
    document.dispatchEvent(new CustomEvent('shell:rendered'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderShell);
  } else {
    renderShell();
  }
})();
