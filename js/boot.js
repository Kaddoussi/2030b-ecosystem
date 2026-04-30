/* 2030B Ecosystem — Boot loader (place EARLY in <head>)
 * Injects the page loader immediately so it shows BEFORE the page paints.
 * The loader is removed once enhancements.js fires hideLoader on window load.
 */
(function () {
  // Inline minimal CSS so loader shows even before stylesheets load
  var css = `
  #b30-loader{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(ellipse at center,#0f172a 0%,#020617 100%);
    transition:opacity .55s ease,visibility .55s ease;font-family:'Space Grotesk',Inter,system-ui,sans-serif}
  #b30-loader.is-hidden{opacity:0;visibility:hidden;pointer-events:none}
  #b30-loader .loader-inner{display:flex;flex-direction:column;align-items:center;gap:1.25rem}
  #b30-loader .loader-mandala{width:120px;height:120px;animation:b30Spin 6s linear infinite}
  #b30-loader .loader-mandala .loader-petal{transform-origin:100px 100px;animation:b30Pulse 2.4s ease-in-out infinite}
  #b30-loader .loader-mandala .loader-petal:nth-child(1){animation-delay:0s}
  #b30-loader .loader-mandala .loader-petal:nth-child(2){animation-delay:.12s}
  #b30-loader .loader-mandala .loader-petal:nth-child(3){animation-delay:.24s}
  #b30-loader .loader-mandala .loader-petal:nth-child(4){animation-delay:.36s}
  #b30-loader .loader-mandala .loader-petal:nth-child(5){animation-delay:.48s}
  #b30-loader .loader-mandala .loader-petal:nth-child(6){animation-delay:.6s}
  #b30-loader .loader-mandala .loader-petal:nth-child(7){animation-delay:.72s}
  #b30-loader .loader-mandala .loader-petal:nth-child(8){animation-delay:.84s}
  #b30-loader .loader-mandala .loader-petal:nth-child(9){animation-delay:.96s}
  #b30-loader .loader-mandala .loader-petal:nth-child(10){animation-delay:1.08s}
  #b30-loader .loader-core{animation:b30Breathe 1.8s ease-in-out infinite;transform-origin:center}
  #b30-loader .loader-text{font-weight:700;font-size:1.05rem;color:#e2e8f0;letter-spacing:-.01em;
    background:linear-gradient(90deg,#6366f1,#06b6d4,#ec4899);-webkit-background-clip:text;background-clip:text;color:transparent;
    background-size:200% 100%;animation:b30Slide 2.2s linear infinite}
  #b30-loader .loader-bar{width:200px;height:3px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;position:relative}
  #b30-loader .loader-bar::after{content:"";position:absolute;inset:0;width:40%;
    background:linear-gradient(90deg,transparent,#6366f1,#ec4899,transparent);animation:b30Bar 1.4s ease-in-out infinite}
  @keyframes b30Spin{to{transform:rotate(360deg)}}
  @keyframes b30Pulse{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
  @keyframes b30Breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
  @keyframes b30Slide{0%{background-position:0 0}100%{background-position:200% 0}}
  @keyframes b30Bar{0%{transform:translateX(-100%)}100%{transform:translateX(350%)}}
  @media(prefers-reduced-motion:reduce){
    #b30-loader .loader-mandala,#b30-loader .loader-mandala .loader-petal,
    #b30-loader .loader-core,#b30-loader .loader-text,#b30-loader .loader-bar::after{animation:none!important}
  }`;
  var style = document.createElement('style');
  style.id = 'b30-loader-css';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function build() {
    if (document.getElementById('b30-loader')) return;
    if (!document.body) {
      // body not yet — write into documentElement temporarily? We'll wait.
      return setTimeout(build, 10);
    }
    var colors = ['#6366f1','#06b6d4','#10b981','#f59e0b','#ec4899','#ef4444','#8b5cf6','#0ea5e9','#14b8a6','#eab308'];
    var petals = '';
    for (var i = 0; i < 10; i++) {
      var angle = (i * 36) - 90;
      petals += '<g class="loader-petal" transform="rotate(' + angle + ' 100 100)">' +
                '<ellipse cx="100" cy="38" rx="14" ry="28" fill="' + colors[i] + '" opacity="0.85"/></g>';
    }
    var loader = document.createElement('div');
    loader.id = 'b30-loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML =
      '<div class="loader-inner">' +
        '<svg class="loader-mandala" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><radialGradient id="b30LoaderCore" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>' +
            '<stop offset="60%" stop-color="#6366f1"/>' +
            '<stop offset="100%" stop-color="#1e1b4b"/>' +
          '</radialGradient></defs>' +
          '<g style="mix-blend-mode:screen">' + petals + '</g>' +
          '<circle class="loader-core" cx="100" cy="100" r="36" fill="url(#b30LoaderCore)"/>' +
          '<text x="100" y="108" text-anchor="middle" font-weight="700" font-size="24" fill="#fff" letter-spacing="-1">2030B</text>' +
        '</svg>' +
        '<div class="loader-text">Loading the ecosystem…</div>' +
        '<div class="loader-bar" role="progressbar" aria-label="Loading"></div>' +
      '</div>';
    document.body.appendChild(loader);
  }
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build, { once: true });

  // hide on full load (enhancements.js will also try)
  function hide() {
    var l = document.getElementById('b30-loader');
    if (!l) return;
    setTimeout(function () { l.classList.add('is-hidden'); }, 200);
    setTimeout(function () { l.parentNode && l.parentNode.removeChild(l); }, 1200);
  }
  if (document.readyState === 'complete') setTimeout(hide, 700);
  else window.addEventListener('load', function () { setTimeout(hide, 400); });
  setTimeout(hide, 6000); // hard safety
})();
