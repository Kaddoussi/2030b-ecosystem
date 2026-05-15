/* 2030B Ecosystem — Lightweight i18n engine.
 *
 * Goal: every page's text + numbers come from JSON files (one per language).
 * Default language is English. Switching language only requires translating
 * the matching JSON files — no HTML/JS changes.
 *
 * Storage strategy:
 *  - The chosen language is stored in localStorage('b30-lang').
 *  - Every loaded JSON file is cached in IndexedDB (db: 'b30-i18n', store: 'bundles')
 *    so subsequent visits are instant and work offline.
 *  - On every page boot, the cache is consulted first; the network is consulted
 *    in parallel and the cache is refreshed when a newer version arrives.
 *
 * Supported languages (extend by dropping JSON files in /i18n/<bundle>.<lang>.json):
 *   en (default), ar (RTL), fr, es, de, tr, id, ur
 *
 * Public API (window.B30I18n):
 *   getLang()                          -> 'en' | 'ar' | …
 *   setLang(code)                      -> sets, persists, reloads bundles, re-renders
 *   onChange(fn)                       -> register a callback (lang, t, bundles)
 *   t(key, vars?)                      -> resolves dotted key against merged bundles
 *   loadBundles(names)                 -> Promise<bundles> (also fills cache)
 *   ready                              -> Promise resolved once first paint is done
 *   apply(scope?)                      -> applies translations to a DOM subtree
 *   formatNumber(n)                    -> locale-aware number
 *   LANGS                              -> [{code,label,native,dir}]
 *
 * HTML usage:
 *   <span data-i18n="home.hero.title"></span>
 *   <input data-i18n-attr="placeholder:forms.email" placeholder="…" />
 *   <span data-i18n-html="home.hero.body_html"></span>
 *   <span data-i18n-num="stats.projects"></span>     // formatted in locale
 *
 * JS usage:
 *   await window.B30I18n.ready;
 *   const t = window.B30I18n.t;
 *   document.title = t('home.title');
 */
(function () {
  if (window.B30I18n) return;

  const STORAGE_KEY = 'b30-lang';
  const DB_NAME = 'b30-i18n';
  const STORE = 'bundles';
  const DB_VERSION = 1;

  const LANGS = [
    { code: 'en', label: 'English',    native: 'English',    dir: 'ltr' },
    { code: 'ar', label: 'Arabic',     native: 'العربية',    dir: 'rtl' },
    { code: 'fr', label: 'French',     native: 'Français',   dir: 'ltr' },
    { code: 'es', label: 'Spanish',    native: 'Español',    dir: 'ltr' },
    { code: 'de', label: 'German',     native: 'Deutsch',    dir: 'ltr' },
    { code: 'tr', label: 'Turkish',    native: 'Türkçe',     dir: 'ltr' },
    { code: 'id', label: 'Indonesian', native: 'Bahasa',     dir: 'ltr' },
    { code: 'ur', label: 'Urdu',       native: 'اردو',       dir: 'rtl' }
  ];
  const DEFAULT_LANG = 'en';

  // ---------- IndexedDB helpers (best-effort, falls back silently) ----------
  function openDb() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('no-idb'));
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror   = () => reject(req.error);
    });
  }
  async function idbGet(key) {
    try {
      const db = await openDb();
      return await new Promise((res, rej) => {
        const tx = db.transaction(STORE, 'readonly');
        const r  = tx.objectStore(STORE).get(key);
        r.onsuccess = () => res(r.result ? r.result.value : null);
        r.onerror   = () => rej(r.error);
      });
    } catch { return null; }
  }
  async function idbPut(key, value) {
    try {
      const db = await openDb();
      await new Promise((res, rej) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put({ key, value, ts: Date.now() });
        tx.oncomplete = res; tx.onerror = () => rej(tx.error);
      });
    } catch {}
  }

  // ---------- Bundle loader ----------
  // Each bundle = one JSON file, e.g. `common`, `home`, `project`, `books`, `webbook`.
  // Filename pattern: /i18n/<bundle>.<lang>.json
  const bundles = Object.create(null); // { common: {…}, home: {…}, … } for active language
  const listeners = new Set();
  let activeLang = DEFAULT_LANG;
  let readyResolve;
  const readyPromise = new Promise(r => { readyResolve = r; });

  function prefix() {
    // Pages under /pages/ set <body data-prefix="../">; root pages use "".
    return (document.body && document.body.dataset.prefix) || '';
  }
  function urlFor(bundle, lang) {
    return `${prefix()}i18n/${bundle}.${lang}.json`;
  }
  function cacheKey(bundle, lang) { return `${bundle}::${lang}`; }

  async function fetchBundle(bundle, lang) {
    // 1) Cache first (instant paint)
    const cached = await idbGet(cacheKey(bundle, lang));
    // 2) Network in parallel
    const netPromise = fetch(urlFor(bundle, lang), { cache: 'no-cache' })
      .then(r => r.ok ? r.json() : null)
      .catch(() => null);

    if (cached) {
      // Refresh in the background
      netPromise.then(fresh => {
        if (fresh) idbPut(cacheKey(bundle, lang), fresh);
      });
      return cached;
    }
    const fresh = await netPromise;
    if (fresh) idbPut(cacheKey(bundle, lang), fresh);
    return fresh;
  }

  async function loadBundles(names) {
    const lang = activeLang;
    const tasks = names.map(async (name) => {
      let data = await fetchBundle(name, lang);
      if (!data && lang !== DEFAULT_LANG) {
        // Fall back to English if the requested language file is missing
        data = await fetchBundle(name, DEFAULT_LANG);
      }
      if (data) bundles[name] = data;
    });
    await Promise.all(tasks);
    return bundles;
  }

  // ---------- Key resolution ----------
  function get(obj, path) {
    if (!obj) return undefined;
    const parts = String(path).split('.');
    let cur = obj;
    for (let i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }
  function tryAll(path) {
    // Search every loaded bundle (common is searched too)
    for (const name in bundles) {
      const v = get(bundles[name], path);
      if (v !== undefined) return v;
    }
    return undefined;
  }
  function interpolate(str, vars) {
    if (!vars) return str;
    return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? String(vars[k]) : `{${k}}`));
  }
  function t(key, vars) {
    if (key == null) return '';
    const raw = tryAll(key);
    if (raw == null) return key; // missing key → return the key so it's obvious
    if (typeof raw === 'string') return interpolate(raw, vars);
    return raw;
  }

  // ---------- Number formatting ----------
  let numberFormatter = null;
  function rebuildFormatter() {
    try { numberFormatter = new Intl.NumberFormat(activeLang); }
    catch { numberFormatter = { format: (n) => String(n) }; }
  }
  rebuildFormatter();
  function formatNumber(n) {
    const num = typeof n === 'number' ? n : parseFloat(n);
    if (!isFinite(num)) return String(n ?? '');
    return numberFormatter.format(num);
  }

  // ---------- DOM application ----------
  function apply(scope) {
    const root = scope || document;
    // 1) Text content via data-i18n
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });
    // 2) HTML content (use with trusted strings — JSON only)
    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (typeof val === 'string') el.innerHTML = val;
    });
    // 3) Attributes — "attr1:key1;attr2:key2"
    root.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const spec = el.getAttribute('data-i18n-attr');
      spec.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s && s.trim());
        if (!attr || !key) return;
        const val = t(key);
        if (typeof val === 'string') el.setAttribute(attr, val);
      });
    });
    // 4) Numbers — formatted in the active locale
    root.querySelectorAll('[data-i18n-num]').forEach(el => {
      const key = el.getAttribute('data-i18n-num');
      const v = t(key);
      el.textContent = formatNumber(v);
      // Counter compatibility: hand the target to main.js if it has [data-counter]
      if (el.hasAttribute('data-counter')) el.setAttribute('data-counter', String(v));
    });
    // Notify listeners (page-specific renderers re-run)
    listeners.forEach(fn => { try { fn(activeLang, t, bundles); } catch {} });
  }

  // ---------- Public API ----------
  function getLang() { return activeLang; }
  async function setLang(code) {
    if (!LANGS.some(l => l.code === code)) return;
    if (code === activeLang) return;
    activeLang = code;
    try { localStorage.setItem(STORAGE_KEY, code); } catch {}
    document.documentElement.lang = code;
    const lang = LANGS.find(l => l.code === code);
    document.documentElement.dir = lang ? lang.dir : 'ltr';
    rebuildFormatter();
    // Reload all bundles that were already loaded
    const names = Object.keys(bundles);
    for (const k of names) delete bundles[k];
    await loadBundles(names);
    apply();
  }
  function onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // ---------- Boot ----------
  function detectInitial() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && LANGS.some(l => l.code === stored)) return stored;
    } catch {}
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (LANGS.some(l => l.code === nav)) return nav;
    return DEFAULT_LANG;
  }

  activeLang = detectInitial();
  document.documentElement.lang = activeLang;
  const langMeta = LANGS.find(l => l.code === activeLang);
  document.documentElement.dir = langMeta ? langMeta.dir : 'ltr';
  rebuildFormatter();

  // Auto-load: every page declares its bundles via <body data-i18n-bundles="home common">
  async function boot() {
    const list = (document.body && document.body.dataset.i18nBundles) || 'common';
    const names = list.split(/\s+/).filter(Boolean);
    if (!names.includes('common')) names.unshift('common');
    await loadBundles(names);
    apply();
    readyResolve(bundles);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.B30I18n = {
    LANGS, getLang, setLang, onChange,
    t, loadBundles, apply, formatNumber,
    ready: readyPromise
  };
})();
