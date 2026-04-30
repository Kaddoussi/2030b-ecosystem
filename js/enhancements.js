/* 2030B Ecosystem — UX enhancements
 * 1) Page loader (animated 10-petal mandala) — injected SYNCHRONOUSLY (early)
 * 2) Active states for top-level + sub-menu items based on current URL
 * 3) User & Language icons with animated aside panels
 * 4) Hooks for animated SVGs
 *
 * IMPORTANT: This file may be loaded twice (once early in <head>, once via shell.js).
 * It uses window.__b30Enhanced flag to avoid double-init.
 */
(function () {
  if (window.__b30Enhanced) return;
  window.__b30Enhanced = true;

  // ========== 1. PAGE LOADER ==========
  function injectLoader() {
    if (document.getElementById('b30-loader')) return;
    if (!document.body) {
      // Body not ready yet — try again on DOMContentLoaded
      document.addEventListener('DOMContentLoaded', injectLoader, { once: true });
      return;
    }
    const loader = document.createElement('div');
    loader.id = 'b30-loader';
    loader.setAttribute('aria-hidden', 'true');
    const colors = ['#6366f1','#06b6d4','#10b981','#f59e0b','#ec4899','#ef4444','#8b5cf6','#0ea5e9','#14b8a6','#eab308'];
    const petals = colors.map((c, i) => {
      const angle = (i * 36) - 90;
      return `<g class="loader-petal" transform="rotate(${angle} 100 100)">
        <ellipse cx="100" cy="38" rx="14" ry="28" fill="${c}" opacity="0.85"/>
      </g>`;
    }).join('');
    loader.innerHTML = `
      <div class="loader-inner">
        <svg class="loader-mandala" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="b30LoaderCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
              <stop offset="60%" stop-color="#6366f1"/>
              <stop offset="100%" stop-color="#1e1b4b"/>
            </radialGradient>
          </defs>
          <g style="mix-blend-mode: screen">${petals}</g>
          <circle class="loader-core" cx="100" cy="100" r="36" fill="url(#b30LoaderCore)"/>
          <text x="100" y="108" text-anchor="middle" font-family="Space Grotesk, Inter, sans-serif" font-weight="700" font-size="24" fill="#ffffff" letter-spacing="-1">2030B</text>
        </svg>
        <div class="loader-text">Loading the ecosystem…</div>
        <div class="loader-bar" role="progressbar" aria-label="Loading"></div>
      </div>`;
    document.body.appendChild(loader);
  }

  function hideLoader() {
    const l = document.getElementById('b30-loader');
    if (!l) return;
    // Show loader at least 600ms so users see the animation
    setTimeout(() => l.classList.add('is-hidden'), 200);
    setTimeout(() => l.parentNode && l.parentNode.removeChild(l), 1100);
  }

  // Inject loader as early as possible (body may exist if script in body bottom)
  injectLoader();

  // Hide on full load + safety timeout
  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 700);
  } else {
    window.addEventListener('load', () => setTimeout(hideLoader, 400));
  }
  setTimeout(hideLoader, 6000); // hard safety

  // ========== 2. ACTIVE NAV STATES ==========
  function currentPageKey() {
    const path = location.pathname.split('/').pop() || 'index.html';
    return (path || 'index.html').toLowerCase();
  }

  function applyActiveStates() {
    const here = currentPageKey();
    document.querySelectorAll('[data-mega-host] [data-mega-trigger]').forEach(li => {
      let hasActive = false;
      li.querySelectorAll('[data-mega-panel] a').forEach(a => {
        const href = (a.getAttribute('href') || '').split('/').pop().split('#')[0].toLowerCase();
        if (!href) return;
        if (href === here) {
          a.setAttribute('data-active-link', '');
          hasActive = true;
        }
      });
      if (hasActive) li.setAttribute('data-active', '');
    });
    document.querySelectorAll('[data-mega-mobile] a').forEach(a => {
      const href = (a.getAttribute('href') || '').split('/').pop().split('#')[0].toLowerCase();
      if (href === here) a.setAttribute('data-active-link', '');
    });
  }

  // ========== 3. USER & LANGUAGE ASIDES ==========
  const LANGS = [
    { code:'en', flag:'🇬🇧', name:'English' },
    { code:'fr', flag:'🇫🇷', name:'Français' },
    { code:'ar', flag:'🇸🇦', name:'العربية' },
    { code:'es', flag:'🇪🇸', name:'Español' },
    { code:'de', flag:'🇩🇪', name:'Deutsch' },
    { code:'pt', flag:'🇵🇹', name:'Português' },
    { code:'tr', flag:'🇹🇷', name:'Türkçe' },
    { code:'zh', flag:'🇨🇳', name:'中文' }
  ];

  function buildAsides() {
    if (!document.body) return;
    if (document.getElementById('b30-aside-host')) return;
    const host = document.createElement('div');
    host.id = 'b30-aside-host';
    host.innerHTML = `
      <div class="b30-aside-backdrop" data-aside-close></div>

      <aside class="b30-aside" id="b30-aside-user" role="dialog" aria-label="User account" aria-hidden="true">
        <header>
          <h3>Your account</h3>
          <button class="btn-ghost rounded-lg w-9 h-9 flex items-center justify-center" data-aside-close aria-label="Close">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </header>
        <div class="aside-body">
          <div class="flex items-center gap-3">
            <span class="user-avatar" id="b30-user-avatar">G</span>
            <div>
              <p class="font-semibold" id="b30-user-name">Guest reader</p>
              <p class="text-xs opacity-70" id="b30-user-email">Sign in to track your journey</p>
            </div>
          </div>
          <div class="mt-5 space-y-2">
            <button class="aside-action" data-aside-act="signin">
              <i data-lucide="log-in" class="w-4 h-4 text-indigo-400"></i><span>Sign in</span>
            </button>
            <button class="aside-action" data-aside-act="signup">
              <i data-lucide="user-plus" class="w-4 h-4 text-cyan-400"></i><span>Create account</span>
            </button>
            <a class="aside-action" href="#"><i data-lucide="layout-dashboard" class="w-4 h-4 text-pink-400"></i><span>My journey & books</span></a>
            <a class="aside-action" href="#"><i data-lucide="coins" class="w-4 h-4 text-amber-400"></i><span>10-currency wallet</span></a>
            <a class="aside-action" href="#"><i data-lucide="settings" class="w-4 h-4 text-emerald-400"></i><span>Preferences</span></a>
          </div>
          <p class="mt-6 text-xs opacity-60">New to 2030B? Start with the 5-minute orientation, then pick the journey that fits you.</p>
        </div>
      </aside>

      <aside class="b30-aside" id="b30-aside-lang" role="dialog" aria-label="Choose language" aria-hidden="true">
        <header>
          <h3>Choose your language</h3>
          <button class="btn-ghost rounded-lg w-9 h-9 flex items-center justify-center" data-aside-close aria-label="Close">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </header>
        <div class="aside-body">
          <p class="text-sm opacity-70 mb-4">2030B WebBooks are designed to be multilingual by default. Pick the language you prefer for the interface.</p>
          <div class="lang-grid">
            ${LANGS.map(l => `
              <button class="lang-item" data-lang="${l.code}" aria-selected="false">
                <span class="lang-flag">${l.flag}</span>
                <span class="font-medium">${l.name}</span>
              </button>
            `).join('')}
          </div>
          <p class="mt-5 text-xs opacity-60">Translation status varies by page. Contributors welcome.</p>
        </div>
      </aside>`;
    document.body.appendChild(host);
  }

  function openAside(id) {
    const aside = document.getElementById(id);
    const backdrop = document.querySelector('.b30-aside-backdrop');
    if (!aside) return;
    document.querySelectorAll('.b30-aside').forEach(a => { a.classList.remove('is-open'); a.setAttribute('aria-hidden','true'); });
    aside.classList.add('is-open');
    aside.setAttribute('aria-hidden','false');
    backdrop && backdrop.classList.add('is-open');
  }
  function closeAsides() {
    document.querySelectorAll('.b30-aside').forEach(a => { a.classList.remove('is-open'); a.setAttribute('aria-hidden','true'); });
    document.querySelectorAll('.b30-aside-backdrop').forEach(b => b.classList.remove('is-open'));
  }

  function wireAsides() {
    document.querySelectorAll('[data-aside-toggle]').forEach(btn => {
      if (btn.dataset.asideWired) return;
      btn.dataset.asideWired = '1';
      btn.addEventListener('click', () => openAside(btn.dataset.asideToggle));
    });
    if (!window.__b30AsideGlobal) {
      window.__b30AsideGlobal = true;
      document.addEventListener('click', (e) => { if (e.target.closest('[data-aside-close]')) closeAsides(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAsides(); });
    }

    const stored = localStorage.getItem('b30-lang') || 'en';
    document.querySelectorAll('[data-lang]').forEach(item => {
      if (item.dataset.lang === stored) item.setAttribute('aria-selected','true');
      if (item.dataset.langWired) return;
      item.dataset.langWired = '1';
      item.addEventListener('click', () => {
        document.querySelectorAll('[data-lang]').forEach(x => x.setAttribute('aria-selected','false'));
        item.setAttribute('aria-selected','true');
        localStorage.setItem('b30-lang', item.dataset.lang);
        document.documentElement.setAttribute('lang', item.dataset.lang);
        if (item.dataset.lang === 'ar') document.documentElement.setAttribute('dir','rtl');
        else document.documentElement.removeAttribute('dir');
      });
    });

    document.querySelectorAll('[data-aside-act]').forEach(b => {
      if (b.dataset.actWired) return;
      b.dataset.actWired = '1';
      b.addEventListener('click', () => {
        const act = b.dataset.asideAct;
        if (act === 'signin' || act === 'signup') {
          const prefix = document.body.dataset.prefix || '';
          location.href = prefix + 'pages/join.html';
        }
      });
    });
  }

  // ========== 4. INIT + RE-INIT (after shell renders) ==========
  function initOnce() {
    buildAsides();
    applyActiveStates();
    wireAsides();
    if (window.lucide) try { lucide.createIcons(); } catch(e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(initOnce, 50));
  } else {
    setTimeout(initOnce, 50);
  }

  // Listen for shell-rendered event (fired by shell.js after nav inserted)
  document.addEventListener('shell:rendered', () => setTimeout(initOnce, 30));
  // Listen for megamenu-rendered event
  document.addEventListener('megamenu:rendered', () => setTimeout(applyActiveStates, 30));

  window.B30Enhance = { applyActiveStates, openAside, closeAsides, hideLoader };
})();
