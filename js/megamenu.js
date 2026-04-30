/* 2030B Ecosystem — Full hierarchical mega-menu.
 * Hierarchy: Home, Start Here, Ecosystem, Projects, Books, Journeys,
 * WebBooks, Programs, Community, Resources, About Maher, Contact/Join.
 * Top-level keeps it scannable: Ecosystem, Projects, Books, Learn, About.
 * Each top item opens a wide panel with grouped links.
 */
(function () {
  const NAV = {
    ecosystem: {
      title: 'Ecosystem',
      groups: [
        { heading: 'Start', items: [
          { i: 'home',      t: 'Home',         d: 'Welcome to 2030B.',                         href: 'index.html' },
          { i: 'flag',      t: 'Start Here',   d: 'Your 5-minute orientation.',                href: 'pages/start-here.html' },
          { i: 'compass',   t: 'Overview',     d: 'The whole ecosystem at a glance.',          href: 'pages/ecosystem.html' }
        ]},
        { heading: 'Foundations', items: [
          { i: 'eye',       t: 'Vision',       d: 'A complete human by 2030.',                 href: 'pages/vision.html' },
          { i: 'shield',    t: 'Principles',   d: '7 servant-not-repairer principles.',        href: 'pages/principles.html' },
          { i: 'map',       t: 'Map',          d: '10 dimensions, 10 tokens, one map.',        href: 'pages/map.html' },
          { i: 'route',     t: 'Roadmap',      d: '2025 → 2030 timeline.',                     href: 'pages/roadmap.html' }
        ]}
      ],
      promo: {
        tag: 'Equation',
        title: 'Complete Human = ∑(10 dimensions)',
        body: 'Smart + Honest + Healthy + Creative + Kind + Brave + Wise + Fair + Free + Grateful.',
        href: 'pages/vision.html'
      }
    },

    projects: {
      title: 'Projects',
      groups: [
        { heading: 'Operational & building', items: [
          { i: 'brain-circuit',  t: 'Be Smarter',   d: 'Mind · CTC · 2025',     href: 'pages/project-smarter.html' },
          { i: 'heart',          t: 'Be Honester',  d: 'Conscience · TIC · 2026', href: 'pages/project-honester.html' },
          { i: 'heart-pulse',    t: 'Be Healthier', d: 'Body · VTC · 2027',     href: 'pages/project-healthier.html' },
          { i: 'lightbulb',      t: 'Be Creater',   d: 'Imagination · INC · 2028', href: 'pages/project-creater.html' },
          { i: 'sparkles',       t: 'Be Kinder',    d: 'Spirit · SCC · 2029',   href: 'pages/project-kinder.html' }
        ]},
        { heading: 'In design (10-project edition)', items: [
          { i: 'mountain',       t: 'Be Braver',    d: 'Will · WPC',            href: 'pages/project-braver.html' },
          { i: 'feather',        t: 'Be Wiser',     d: 'Wisdom · WDC',          href: 'pages/project-wiser.html' },
          { i: 'scale',          t: 'Be Fairer',    d: 'Justice · JEC',         href: 'pages/project-fairer.html' },
          { i: 'bird',           t: 'Be Freer',     d: 'Freedom · FLC',         href: 'pages/project-freer.html' },
          { i: 'sun',            t: 'Be Grateful',  d: 'Gratitude · GRC',       href: 'pages/project-grateful.html' }
        ]},
        { heading: 'Index', items: [
          { i: 'layout-grid',    t: 'All 10 projects', d: 'Grid view + comparison table.', href: 'pages/projects.html' },
          { i: 'coins',          t: '10 Currencies',  d: 'CTC, TIC, VTC, INC, SCC, …',     href: 'pages/currencies.html' }
        ]}
      ],
      promo: {
        tag: 'Featured',
        title: 'Be Smarter — operational',
        body: 'CTC training credits. Daily reasoning exercises. SelfAI-S in production.',
        href: 'pages/project-smarter.html'
      }
    },

    books: {
      title: 'Books',
      groups: [
        { heading: 'The 30 Books', items: [
          { i: 'library',     t: 'All books',         d: 'Browse the full library.',     href: 'pages/books.html' },
          { i: 'list',        t: 'By project',        d: 'Books for each of the 10.',    href: 'pages/books.html#by-project' },
          { i: 'route',       t: 'By journey',        d: 'Reader / Builder / Educator.', href: 'pages/books.html#by-journey' },
          { i: 'book-open',   t: 'Sample chapter',    d: 'Read the opener of Book 1.',   href: 'pages/book.html' }
        ]},
        { heading: 'WebBooks', items: [
          { i: 'globe',       t: 'WebBooks home',     d: 'Living, evolving books.',      href: 'pages/webbooks.html' },
          { i: 'feather',     t: 'For authors',       d: 'Write once, update forever.',  href: 'pages/webbooks.html#authors' },
          { i: 'book-marked', t: 'For readers',       d: 'A new way to read deeply.',    href: 'pages/webbooks.html#readers' },
          { i: 'building',    t: 'For organizations', d: 'Knowledge bases that learn.',  href: 'pages/webbooks.html#orgs' }
        ]}
      ],
      promo: {
        tag: 'Living',
        title: 'WebBooks technology',
        body: 'Books as software. Versioned, cited, multilingual, accessible by design.',
        href: 'pages/webbooks.html'
      }
    },

    learn: {
      title: 'Learn',
      groups: [
        { heading: 'Journeys', items: [
          { i: 'book-open',   t: 'Reader',       d: 'For curious minds.',                href: 'pages/journey-reader.html' },
          { i: 'graduation-cap', t: 'Learner',   d: 'Daily exercises + SelfAI.',          href: 'pages/journey-learner.html' },
          { i: 'hammer',      t: 'Builder',      d: 'Build a project module.',           href: 'pages/journey-builder.html' },
          { i: 'school',      t: 'Educator',     d: 'Teach with the curriculum.',        href: 'pages/journey-educator.html' },
          { i: 'handshake',   t: 'Partner',      d: 'Bring 2030B to your org.',          href: 'pages/journey-partner.html' },
          { i: 'users',       t: 'Contributor',  d: 'Translate, code, mentor.',          href: 'pages/journey-contributor.html' }
        ]},
        { heading: 'Programs', items: [
          { i: 'rocket',      t: 'Learning',     d: '12-week guided journey.',           href: 'pages/program-learning.html' },
          { i: 'wrench',      t: 'Builder',      d: 'Ship a module in 90 days.',         href: 'pages/program-builder.html' },
          { i: 'school',      t: 'Educator',     d: 'Cohort-based teacher track.',       href: 'pages/program-educator.html' },
          { i: 'handshake',   t: 'Partner',      d: 'Pilot with your team.',             href: 'pages/program-partner.html' }
        ]},
        { heading: 'Library & tools', items: [
          { i: 'library',     t: 'Library',      d: 'Curated reading & viewing.',        href: 'pages/library.html' },
          { i: 'spell-check', t: 'Glossary',     d: 'Key terms, defined plainly.',       href: 'pages/glossary.html' },
          { i: 'help-circle', t: 'FAQs',         d: 'What everyone asks first.',         href: 'pages/faqs.html' },
          { i: 'rss',         t: 'News',         d: 'Field notes & releases.',           href: 'pages/news.html' }
        ]}
      ],
      promo: {
        tag: 'Cohort',
        title: 'Spring Learning cohort',
        body: '12 weeks · 5 dimensions · 1 small group · 0 noise.',
        href: 'pages/program-learning.html'
      }
    },

    community: {
      title: 'Community',
      groups: [
        { heading: 'People', items: [
          { i: 'users',       t: 'Community home', d: 'Who is building this with us.',   href: 'pages/community.html' },
          { i: 'message-square', t: 'Discussions', d: 'Open forums per project.',        href: 'pages/discussions.html' },
          { i: 'calendar',    t: 'Events',         d: 'Cohorts, talks, retreats.',       href: 'pages/events.html' },
          { i: 'medal',       t: 'Contributors',   d: 'Honour the people who help.',     href: 'pages/contributors.html' }
        ]},
        { heading: 'About & contact', items: [
          { i: 'user',        t: 'About Maher',  d: 'Author · founder · developer.',     href: 'pages/about-maher.html' },
          { i: 'mail',        t: 'Contact',      d: 'Reach the right person fast.',      href: 'pages/contact.html' },
          { i: 'log-in',      t: 'Join',         d: 'Pick the journey that fits you.',   href: 'pages/join.html' },
          { i: 'send',        t: 'Newsletter',   d: 'Monthly. No noise.',                href: 'pages/contact.html#newsletter' }
        ]},
        { heading: 'Build & ship', items: [
          { i: 'sparkles',    t: 'Heroes library',  d: '12 animated hero variants.',     href: 'pages/heros.html' },
          { i: 'layout-grid', t: 'Sections library',d: '28 ready sections.',             href: 'pages/sections.html' },
          { i: 'book-open',   t: 'Documentation',   d: 'Reuse the kit for new sites.',   href: 'pages/documentations.html' },
          { i: 'layout',      t: 'Blocks library',  d: 'Every block in one page.',       href: 'pages/blocks.html' }
        ]}
      ],
      promo: {
        tag: 'Open',
        title: 'Servants, not repairers',
        body: 'We build tools. Humans choose to use them, change them, or ignore them.',
        href: 'pages/principles.html'
      }
    }
  };

  function buildItem(it, prefix) {
    return `
      <a href="${prefix}${it.href}" class="group flex items-start gap-3 p-3 rounded-xl hover:bg-indigo-500/5 transition">
        <span class="mt-0.5 w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0 group-hover:bg-indigo-500 group-hover:text-white transition">
          <i data-lucide="${it.i}" class="w-4 h-4"></i>
        </span>
        <span>
          <span class="block text-sm font-semibold text-slate-900 dark:text-white">${it.t}</span>
          <span class="block text-xs text-slate-500 mt-0.5">${it.d}</span>
        </span>
      </a>`;
  }

  function buildPanel(key, def, prefix) {
    const cols = def.groups.map(g => `
      <div>
        <p class="text-[11px] uppercase tracking-widest text-slate-500 font-semibold mb-2 px-3">${g.heading}</p>
        <div class="space-y-1">${g.items.map(it => buildItem(it, prefix)).join('')}</div>
      </div>`).join('');

    const promo = def.promo ? `
      <a href="${prefix}${def.promo.href}" class="rounded-2xl p-5 bg-gradient-to-br from-indigo-600 via-cyan-500 to-pink-500 text-white block hover:brightness-110 transition relative overflow-hidden">
        <div class="absolute inset-0 grid-bg opacity-30"></div>
        <div class="relative">
          <span class="inline-block text-[11px] uppercase tracking-widest bg-white/20 rounded-full px-2 py-0.5">${def.promo.tag}</span>
          <h4 class="font-display font-bold text-lg mt-3">${def.promo.title}</h4>
          <p class="text-sm text-white/85 mt-1.5">${def.promo.body}</p>
          <span class="text-sm font-semibold mt-3 inline-flex items-center gap-1">Read more <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
        </div>
      </a>` : '';

    // pt-3 inside (instead of mt-3 outside) creates a transparent "bridge"
    // between the trigger and the visible card so the cursor never leaves
    // the hover area.
    return `
      <div data-mega-panel="${key}" class="hidden absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(1040px,calc(100vw-2rem))] z-50">
        <div class="glass rounded-2xl p-5 shadow-2xl shadow-indigo-500/10 border border-slate-200/60 dark:border-white/10 mega-panel-enter">
          <div class="grid lg:grid-cols-[1.6fr_1fr] gap-5">
            <div class="grid sm:grid-cols-${ Math.min(def.groups.length, 3) } gap-4">${cols}</div>
            ${promo}
          </div>
        </div>
      </div>`;
  }

  function buildTriggers(prefix) {
    return Object.entries(NAV).map(([key, def]) => `
      <li class="relative" data-mega-trigger="${key}">
        <button class="link-underline flex items-center gap-1 py-2">
          ${def.title} <i data-lucide="chevron-down" class="w-4 h-4 transition-transform"></i>
        </button>
        ${buildPanel(key, def, prefix)}
      </li>`).join('');
  }

  function buildMobile(prefix) {
    return Object.entries(NAV).map(([key, def]) => `
      <details class="border-b border-slate-200/60 dark:border-white/5 py-2">
        <summary class="font-semibold py-2 cursor-pointer flex items-center justify-between">
          ${def.title} <i data-lucide="chevron-down" class="w-4 h-4"></i>
        </summary>
        <div class="pl-2 pb-2 space-y-1">
          ${def.groups.flatMap(g => g.items).map(it =>
            `<a href="${prefix}${it.href}" class="block py-1.5 text-sm text-slate-600 dark:text-slate-400">${it.t}</a>`
          ).join('')}
        </div>
      </details>`).join('');
  }

  function buildMegaMenu() {
    const host = document.querySelector('[data-mega-host]');
    const mhost = document.querySelector('[data-mega-mobile]');
    if (!host) return false;
    if (host.dataset.megaBuilt === '1') return true; // already built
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

  // Try multiple times: shell may inject [data-mega-host] async
  function tryBuild(retry) {
    if (buildMegaMenu()) return;
    if (retry > 0) setTimeout(() => tryBuild(retry - 1), 80);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => tryBuild(20));
  } else {
    tryBuild(20);
  }
  // Also listen for shell-rendered event
  document.addEventListener('shell:rendered', () => tryBuild(5));

  window.B30Mega = { build: buildMegaMenu };
})();
