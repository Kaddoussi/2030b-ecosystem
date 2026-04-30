/* 2030B Ecosystem — SVG asset library
 * Exposes window.B30Logos with helpers:
 *   B30Logos.master(size)            -> <svg> for the ecosystem icon/logo
 *   B30Logos.project(slug,size)      -> project SVG (one of 10)
 *   B30Logos.currency(symbol,size)   -> currency token SVG (one of 10)
 *   B30Logos.PROJECTS                -> metadata array (slug, name, color, etc.)
 *   B30Logos.CURRENCIES              -> currency metadata array
 *
 * Auto-renders on DOMContentLoaded:
 *   <span data-b30-logo="master" data-size="40"></span>
 *   <span data-b30-project="smarter"></span>
 *   <span data-b30-currency="ctc"></span>
 *
 * BOOT LOADER: This file is loaded earliest on every page, so we use it as
 * the boot vehicle for the page loader (so the loader shows BEFORE the page
 * paints — not after).
 */
(function bootLoader() {
  if (window.__b30Boot) return;
  window.__b30Boot = true;
  var css = "#b30-loader{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#0f172a 0%,#020617 100%);transition:opacity .55s ease,visibility .55s ease;font-family:'Space Grotesk',Inter,system-ui,sans-serif}#b30-loader.is-hidden{opacity:0;visibility:hidden;pointer-events:none}#b30-loader .loader-inner{display:flex;flex-direction:column;align-items:center;gap:1.25rem}#b30-loader .loader-mandala{width:120px;height:120px;animation:b30Spin 6s linear infinite}#b30-loader .loader-mandala .loader-petal ellipse{transform-origin:center;transform-box:fill-box;animation:b30Pulse 2.4s ease-in-out infinite}#b30-loader .loader-mandala .loader-petal:nth-child(1) ellipse{animation-delay:0s}#b30-loader .loader-mandala .loader-petal:nth-child(2) ellipse{animation-delay:.12s}#b30-loader .loader-mandala .loader-petal:nth-child(3) ellipse{animation-delay:.24s}#b30-loader .loader-mandala .loader-petal:nth-child(4) ellipse{animation-delay:.36s}#b30-loader .loader-mandala .loader-petal:nth-child(5) ellipse{animation-delay:.48s}#b30-loader .loader-mandala .loader-petal:nth-child(6) ellipse{animation-delay:.6s}#b30-loader .loader-mandala .loader-petal:nth-child(7) ellipse{animation-delay:.72s}#b30-loader .loader-mandala .loader-petal:nth-child(8) ellipse{animation-delay:.84s}#b30-loader .loader-mandala .loader-petal:nth-child(9) ellipse{animation-delay:.96s}#b30-loader .loader-mandala .loader-petal:nth-child(10) ellipse{animation-delay:1.08s}#b30-loader .loader-core{animation:b30Breathe 1.8s ease-in-out infinite;transform-origin:center}#b30-loader .loader-text{font-weight:700;font-size:1.05rem;letter-spacing:-.01em;background:linear-gradient(90deg,#6366f1,#06b6d4,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% 100%;animation:b30Slide 2.2s linear infinite}#b30-loader .loader-bar{width:200px;height:3px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;position:relative}#b30-loader .loader-bar::after{content:\"\";position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,#6366f1,#ec4899,transparent);animation:b30Bar 1.4s ease-in-out infinite}@keyframes b30Spin{to{transform:rotate(360deg)}}@keyframes b30Pulse{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}@keyframes b30Breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}@keyframes b30Slide{0%{background-position:0 0}100%{background-position:200% 0}}@keyframes b30Bar{0%{transform:translateX(-100%)}100%{transform:translateX(350%)}}@media(prefers-reduced-motion:reduce){#b30-loader *{animation:none!important}}";
  var s = document.createElement('style'); s.id = 'b30-loader-css'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);

  function build() {
    if (document.getElementById('b30-loader')) return;
    if (!document.body) return setTimeout(build, 10);
    var colors = ['#6366f1','#06b6d4','#10b981','#f59e0b','#ec4899','#ef4444','#8b5cf6','#0ea5e9','#14b8a6','#eab308'];
    var petals = '';
    for (var i = 0; i < 10; i++) {
      petals += '<g class="loader-petal" transform="rotate(' + ((i*36)-90) + ' 100 100)">' +
                '<ellipse cx="100" cy="38" rx="14" ry="28" fill="' + colors[i] + '" opacity="0.85"/></g>';
    }
    var l = document.createElement('div');
    l.id = 'b30-loader'; l.setAttribute('aria-hidden','true');
    l.innerHTML = '<div class="loader-inner">' +
      '<svg class="loader-mandala" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><radialGradient id="b30LC" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff" stop-opacity=".95"/><stop offset="60%" stop-color="#6366f1"/><stop offset="100%" stop-color="#1e1b4b"/></radialGradient></defs>' +
        '<g style="mix-blend-mode:screen">' + petals + '</g>' +
        '<circle class="loader-core" cx="100" cy="100" r="36" fill="url(#b30LC)"/>' +
        '<text x="100" y="108" text-anchor="middle" font-weight="700" font-size="24" fill="#fff" letter-spacing="-1">2030B</text>' +
      '</svg>' +
      '<div class="loader-text">Loading the ecosystem…</div>' +
      '<div class="loader-bar" role="progressbar" aria-label="Loading"></div></div>';
    document.body.appendChild(l);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build, { once:true });

  function hide() {
    var l = document.getElementById('b30-loader'); if (!l) return;
    setTimeout(function(){ l.classList.add('is-hidden'); }, 200);
    setTimeout(function(){ l.parentNode && l.parentNode.removeChild(l); }, 1200);
  }
  if (document.readyState === 'complete') setTimeout(hide, 700);
  else window.addEventListener('load', function(){ setTimeout(hide, 400); });
  setTimeout(hide, 6000);
})();

(function () {
  const PROJECTS = [
    { slug: 'smarter',   name: 'Be Smarter',   dim: 'Mind / Reason',           tool: 'Human Minds',        currency: 'CTC', currencyName: 'Cognition / Training Credit', color: '#6366f1', accent: '#3b82f6', verse: 'أَفَلَا يَعْقِلُونَ',                           verseEn: 'Do they not reason?',                                              verseRef: 'Qur’an 36:68',  status: 'operational',  year: 2025 },
    { slug: 'honester',  name: 'Be Honester',  dim: 'Heart / Conscience',      tool: 'Human Consciences',  currency: 'TIC', currencyName: 'Truth / Integrity Credit',     color: '#06b6d4', accent: '#0891b2', verse: 'وَكُونُوا مَعَ الصَّادِقِينَ',                  verseEn: 'And be with the truthful.',                                       verseRef: 'Qur’an 9:119',  status: 'building',     year: 2026 },
    { slug: 'healthier', name: 'Be Healthier', dim: 'Body / Vitality',         tool: 'Human Bodies',       currency: 'VTC', currencyName: 'Vitality / Health Credit',     color: '#10b981', accent: '#059669', verse: 'وَلَا تُسْرِفُوا',                              verseEn: 'And do not waste.',                                                verseRef: 'Qur’an 7:31',   status: 'design',       year: 2027 },
    { slug: 'creater',   name: 'Be Creater',   dim: 'Imagination / Innovation',tool: 'Human Imagination',  currency: 'INC', currencyName: 'Imagination / Innovation Credit',color: '#f59e0b', accent: '#f97316', verse: 'الَّذِي أَحْسَنَ كُلَّ شَيْءٍ خَلَقَهُ',         verseEn: 'Who perfected everything He created.',                            verseRef: 'Qur’an 32:7',   status: 'design',       year: 2028 },
    { slug: 'kinder',    name: 'Be Kinder',    dim: 'Spirit / Mercy',          tool: 'Human Spirits',      currency: 'SCC', currencyName: 'Spirit / Compassion Credit',   color: '#ec4899', accent: '#db2777', verse: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ',     verseEn: 'Cooperate in righteousness and piety.',                            verseRef: 'Qur’an 5:2',    status: 'design',       year: 2029 },
    { slug: 'braver',    name: 'Be Braver',    dim: 'Will / Courage',          tool: 'Human Will-power',   currency: 'WPC', currencyName: 'Will-Power Credit',            color: '#ef4444', accent: '#dc2626', verse: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا',               verseEn: 'Do not be weak nor sad.',                                          verseRef: 'Qur’an 3:139',  status: 'concept',      year: 2029 },
    { slug: 'wiser',     name: 'Be Wiser',     dim: 'Wisdom / Discernment',    tool: 'Human Wisdom',       currency: 'WDC', currencyName: 'Wisdom / Discernment Credit',  color: '#8b5cf6', accent: '#7c3aed', verse: 'وَمَن يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا', verseEn: 'Whoever is given wisdom has been given much good.',          verseRef: 'Qur’an 2:269',  status: 'concept',      year: 2030 },
    { slug: 'fairer',    name: 'Be Fairer',    dim: 'Justice / Equity',        tool: 'Human Sense of Justice', currency: 'JEC', currencyName: 'Justice / Equity Credit',  color: '#0ea5e9', accent: '#0284c7', verse: 'اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ',           verseEn: 'Be just; that is closer to piety.',                                verseRef: 'Qur’an 5:8',    status: 'concept',      year: 2030 },
    { slug: 'freer',     name: 'Be Freer',     dim: 'Inner Freedom / Liberty', tool: 'Human Free Will',    currency: 'FLC', currencyName: 'Freedom / Liberty Credit',     color: '#14b8a6', accent: '#0d9488', verse: 'لَا إِكْرَاهَ فِي الدِّينِ',                    verseEn: 'There is no compulsion in religion.',                              verseRef: 'Qur’an 2:256',  status: 'concept',      year: 2030 },
    { slug: 'grateful',  name: 'Be Grateful',  dim: 'Gratitude / Thankfulness',tool: 'Human Gratitude',    currency: 'GRC', currencyName: 'Gratitude Credit',             color: '#eab308', accent: '#ca8a04', verse: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',             verseEn: 'If you are grateful, I will surely increase you.',                 verseRef: 'Qur’an 14:7',   status: 'concept',      year: 2030 }
  ];

  const CURRENCIES = PROJECTS.map(p => ({
    symbol: p.currency,
    name: p.currencyName,
    color: p.color,
    accent: p.accent,
    project: p.slug,
    projectName: p.name
  }));

  // ----------- MASTER LOGO -----------
  // A 10-petal mandala (one for each project) wrapped around a "30B" core.
  // Colors flow through the full palette to communicate plurality + unity.
  function master(size = 48) {
    const colors = PROJECTS.map(p => p.color);
    const petals = colors.map((c, i) => {
      const angle = (i * 36) - 90; // 360/10 = 36
      return `<g class="petal" transform="rotate(${angle} 100 100)">
        <ellipse cx="100" cy="38" rx="14" ry="28" fill="${c}" opacity="0.85"/>
      </g>`;
    }).join('');
    return `
<svg viewBox="0 0 200 200" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2030B Ecosystem">
  <defs>
    <radialGradient id="b30Core" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="#6366f1"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </radialGradient>
    <linearGradient id="b30Ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6366f1"/>
      <stop offset="50%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="98" fill="url(#b30Ring)" opacity="0.10"/>
  <g style="mix-blend-mode: screen">${petals}</g>
  <circle cx="100" cy="100" r="42" fill="url(#b30Core)"/>
  <text x="100" y="108" text-anchor="middle" font-family="Space Grotesk, Inter, sans-serif" font-weight="700" font-size="26" fill="#ffffff" letter-spacing="-1">2030B</text>
</svg>`;
  }

  // Compact wordmark variant (used in nav)
  function wordmark(size = 36) {
    return `
<span style="display:inline-flex; align-items:center; gap:.5rem;">
  ${master(size)}
  <span style="font-family:'Space Grotesk', Inter, sans-serif; font-weight:700; letter-spacing:-.02em; font-size:1.1rem;">2030<span style="background:linear-gradient(135deg,#6366f1,#ec4899); -webkit-background-clip:text; background-clip:text; color:transparent;">B</span></span>
</span>`;
  }

  // ----------- PROJECT LOGOS -----------
  // Each project has a distinct, symbolic glyph + brand color gradient.
  function projectFrame(slug, size, glyphSvg) {
    const p = PROJECTS.find(x => x.slug === slug);
    if (!p) return '';
    const id = `pg-${slug}`;
    return `
<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.name}">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.color}"/>
      <stop offset="100%" stop-color="${p.accent}"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="96" height="96" rx="22" fill="url(#${id})"/>
  <g data-glyph fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${glyphSvg}</g>
</svg>`;
  }

  const PROJECT_GLYPHS = {
    // Brain network — Smarter
    smarter:   `<path d="M50 22c-9 0-17 6-17 16 0 5 2 8 4 11-2 2-3 5-3 8 0 8 7 13 16 13s16-5 16-13c0-3-1-6-3-8 2-3 4-6 4-11 0-10-8-16-17-16z"/>
                <circle cx="42" cy="42" r="3" fill="#fff"/><circle cx="58" cy="42" r="3" fill="#fff"/>
                <circle cx="36" cy="58" r="3" fill="#fff"/><circle cx="64" cy="58" r="3" fill="#fff"/>
                <path d="M42 42L58 42M42 42L36 58M58 42L64 58M36 58L64 58" stroke-width="2"/>`,
    // Heart with pulse line — Honester (truth/integrity)
    honester:  `<path d="M50 75 C 25 60, 22 38, 35 32 C 43 28, 48 32, 50 38 C 52 32, 57 28, 65 32 C 78 38, 75 60, 50 75 Z"/>
                <path d="M28 52 L40 52 L44 44 L50 60 L56 48 L60 52 L72 52" stroke-width="3" fill="none"/>`,
    // Vitruvian-ish body — Healthier
    healthier: `<circle cx="50" cy="28" r="8"/>
                <path d="M50 36 L50 60"/>
                <path d="M30 44 L70 44"/>
                <path d="M50 60 L36 80 M50 60 L64 80"/>
                <circle cx="50" cy="50" r="22" stroke-dasharray="3 4"/>`,
    // Spark / lightbulb — Creater
    creater:   `<path d="M50 18 C 36 18, 28 28, 28 40 C 28 50, 34 56, 38 62 L 38 70 L 62 70 L 62 62 C 66 56, 72 50, 72 40 C 72 28, 64 18, 50 18 Z"/>
                <path d="M44 78 L56 78 M46 84 L54 84"/>
                <path d="M50 30 L50 50 M42 38 L58 38" stroke-width="2"/>`,
    // Two doves / hands — Kinder
    kinder:    `<path d="M30 60 C 30 48, 40 40, 50 50 C 60 40, 70 48, 70 60 C 70 70, 60 76, 50 78 C 40 76, 30 70, 30 60 Z"/>
                <path d="M40 56 L46 62 M60 56 L54 62" stroke-width="2"/>
                <circle cx="50" cy="38" r="4"/>`,
    // Mountain peak / flag — Braver
    braver:    `<path d="M22 76 L42 38 L50 52 L60 30 L78 76 Z"/>
                <path d="M60 30 L60 18 L72 22 L60 26"/>`,
    // Owl / compass — Wiser
    wiser:     `<circle cx="50" cy="50" r="28"/>
                <circle cx="50" cy="50" r="3" fill="#fff"/>
                <path d="M50 26 L54 50 L50 74 L46 50 Z" fill="#fff" stroke="none"/>
                <path d="M26 50 L40 48 M74 50 L60 48" stroke-width="2"/>`,
    // Balanced scales — Fairer
    fairer:    `<path d="M50 22 L50 78"/>
                <path d="M30 78 L70 78"/>
                <path d="M30 36 L70 36"/>
                <path d="M30 36 L22 56 A 8 8 0 0 0 38 56 Z"/>
                <path d="M70 36 L62 56 A 8 8 0 0 0 78 56 Z"/>`,
    // Open cage / freed bird — Freer
    freer:     `<path d="M30 30 L30 70 M40 30 L40 64 M50 30 L50 60 M60 30 L60 64 M70 30 L70 70"/>
                <path d="M28 30 L72 30 M28 70 L72 70"/>
                <path d="M62 22 C 70 18, 78 22, 80 28 L 74 30 L 70 26 Z" fill="#fff" stroke="none"/>`,
    // Sun rays / open hands — Grateful
    grateful:  `<circle cx="50" cy="50" r="14"/>
                <path d="M50 22 L50 32 M50 68 L50 78 M22 50 L32 50 M68 50 L78 50 M30 30 L37 37 M63 63 L70 70 M30 70 L37 63 M63 37 L70 30"/>`
  };

  function project(slug, size = 64) {
    return projectFrame(slug, size, PROJECT_GLYPHS[slug] || '');
  }

  // ----------- CURRENCY ICONS -----------
  // Each currency = a coin-style token with the symbol letters.
  function currency(sym, size = 48) {
    const c = CURRENCIES.find(x => x.symbol === sym.toUpperCase());
    if (!c) return '';
    const id = `cg-${sym.toLowerCase()}`;
    return `
<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${c.symbol} — ${c.name}">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c.color}"/>
      <stop offset="100%" stop-color="${c.accent}"/>
    </linearGradient>
    <radialGradient id="${id}-shine" cx="30%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".55"/>
      <stop offset="60%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <circle cx="50" cy="50" r="46" fill="url(#${id})"/>
  <circle cx="50" cy="50" r="38" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="2 3" data-svg-rotate/>
  <circle cx="50" cy="50" r="46" fill="url(#${id}-shine)" data-shine/>
  <text x="50" y="58" text-anchor="middle" font-family="Space Grotesk, Inter, sans-serif" font-weight="800" font-size="26" fill="#ffffff" letter-spacing="-.5">${c.symbol}</text>
</svg>`;
  }

  // ----------- AUTO-RENDER -----------
  function renderAuto() {
    document.querySelectorAll('[data-b30-logo]').forEach(el => {
      const kind = el.dataset.b30Logo;
      const size = parseInt(el.dataset.size || '48', 10);
      el.innerHTML = kind === 'wordmark' ? wordmark(size) : master(size);
    });
    document.querySelectorAll('[data-b30-project]').forEach(el => {
      const slug = el.dataset.b30Project;
      const size = parseInt(el.dataset.size || '64', 10);
      el.innerHTML = project(slug, size);
    });
    document.querySelectorAll('[data-b30-currency]').forEach(el => {
      const sym = el.dataset.b30Currency;
      const size = parseInt(el.dataset.size || '48', 10);
      el.innerHTML = currency(sym, size);
    });
  }

  window.B30Logos = { master, wordmark, project, currency, PROJECTS, CURRENCIES, renderAuto };

  document.addEventListener('DOMContentLoaded', renderAuto);
})();
