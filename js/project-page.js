/* 2030B Ecosystem — Renders a complete project page from <body data-project="slug">.
 * The HTML page is just a thin shell. This script paints all sections.
 */
(function () {
  // Per-project narrative content (kept here so each project page stays minimal)
  const CONTENT = {
    smarter: {
      tagline: 'Train the mind. Reason like a craftsman.',
      summary: 'Be Smarter is the operational arm of the ecosystem: a daily training ground for human reasoning. Books, exercises, SelfAI-S and CTC credits walk you from awareness of your thought patterns to the mastery of careful argument.',
      disease: 'Knowledge neglect. Minds that stop reasoning.',
      tools: ['Daily reasoning prompts', 'CTC credit ledger', 'SelfAI-S coach', 'Thinking-tools toolbox', 'Cohort study circles'],
      books: [
        { n: 'Book 01', t: 'The Reasoning Mind', d: 'Why your mind needs training, and how to start.' },
        { n: 'Book 02', t: 'Tools of Thought',   d: 'The 30 mental moves great thinkers reuse.' },
        { n: 'Book 03', t: 'Thinking in Public', d: 'Reasoning shared, sharpened and survived.' }
      ],
      community: 'Open weekly circles. Share a chain of reasoning, get gentle critique, leave with a sharper mind.'
    },
    honester: {
      tagline: 'Train the conscience. Mean what you say.',
      summary: 'Be Honester is about restoring trust — first inside the self, then between people. TIC tokens reward consistent integrity, and SelfAI-H walks you through truth-tests of daily life.',
      disease: 'Trust crisis. Words that no longer mean what they say.',
      tools: ['Daily integrity check-in', 'TIC trust ledger', 'SelfAI-H mirror', 'Conflict-honesty templates', 'Promise tracker'],
      books: [
        { n: 'Book 04', t: 'The Inner Witness', d: 'Listening to the quiet voice that knows.' },
        { n: 'Book 05', t: 'Promises We Keep', d: 'A small economy of trust, kept by hand.' },
        { n: 'Book 06', t: 'Honest Conflict',  d: 'How to fight without lying, and stay friends.' }
      ],
      community: 'Honesty circles where the cost of truth is shared and the practice is gentle.'
    },
    healthier: {
      tagline: 'Train the body. Honor the vessel.',
      summary: 'Be Healthier reclaims the body as a partner in living, not a thing to be optimized. VTC credits track quiet daily care; SelfAI-V personalizes practice to your real life.',
      disease: 'Physical neglect. Bodies treated like accessories.',
      tools: ['Daily body check-in', 'VTC vitality ledger', 'SelfAI-V coach', 'Sleep / move / eat journal', 'Recovery protocols'],
      books: [
        { n: 'Book 07', t: 'Bodies Are Not Machines', d: 'The end of optimization, the start of partnership.' },
        { n: 'Book 08', t: 'A Smaller Day', d: 'Small daily practices that compound across decades.' },
        { n: 'Book 09', t: 'Resting Well', d: 'The forgotten skill of restoration.' }
      ],
      community: 'Movement-friendly community spaces, asynchronous and non-judgmental.'
    },
    creater: {
      tagline: 'Train the imagination. Make new things kindly.',
      summary: 'Be Creater wakes up the dormant gift of imagination — without making it a performance. INC credits reward making, sharing, and helping others make.',
      disease: 'Death of imagination. Copy-paste lives.',
      tools: ['Daily imagination prompts', 'INC innovation ledger', 'SelfAI-C muse', 'Project-in-public templates', 'Critique without cruelty kit'],
      books: [
        { n: 'Book 10', t: 'The Idle Imagination', d: 'Why daydreaming is a discipline, not a distraction.' },
        { n: 'Book 11', t: 'Make a Tiny Thing',    d: 'A 30-day path from blank page to shipped piece.' },
        { n: 'Book 12', t: 'Critique Without Cruelty', d: 'How to give and receive feedback that grows people.' }
      ],
      community: 'Make-and-share circles, not show-and-tell. Process is honored, not just the polish.'
    },
    kinder: {
      tagline: 'Train the spirit. Love is a practice.',
      summary: 'Be Kinder treats compassion as a craft. SCC credits flow when you accompany someone in difficulty. SelfAI-K helps you notice the moments where kindness is possible.',
      disease: 'Loneliness epidemic. Spirits without contact.',
      tools: ['Daily kindness prompt', 'SCC compassion ledger', 'SelfAI-K listener', 'Witnessing protocols', 'Boundaries with mercy'],
      books: [
        { n: 'Book 13', t: 'Kindness Is a Skill', d: 'Why love must be practiced, not assumed.' },
        { n: 'Book 14', t: 'How to Sit With Someone', d: 'The lost art of being present.' },
        { n: 'Book 15', t: 'Mercy Without Burnout', d: 'Loving people without losing yourself.' }
      ],
      community: 'Quiet listening circles, hospice-light practice groups, kind-language clinics.'
    },
    braver: {
      tagline: 'Train the will. Move when it is hard.',
      summary: 'Be Braver is a long-term practice of doing the right thing while afraid. WPC credits track tiny acts of courage. SelfAI-Br helps you scale fear down to a doable size.',
      disease: 'Quiet despair. Wills without courage.',
      tools: ['Daily fear inventory', 'WPC courage ledger', 'SelfAI-Br coach', 'Tiny-courage protocols', 'Recovery-after-failure kit'],
      books: [
        { n: 'Book 16', t: 'The Smallest Brave Thing', d: 'Why courage is built one tiny step at a time.' },
        { n: 'Book 17', t: 'After Failure',           d: 'The 7-day return to action.' },
        { n: 'Book 18', t: 'Brave Together',           d: 'How groups carry courage when individuals run dry.' }
      ],
      community: 'Pact partners, fear-naming circles, bravery sponsors.'
    },
    wiser: {
      tagline: 'Train the wisdom. See further than information.',
      summary: 'Be Wiser is the slow companion of the fast Smarter. WDC credits reward depth, patience, and the integration of knowledge into life. SelfAI-W invites pause.',
      disease: 'Information without wisdom. Speed without depth.',
      tools: ['Weekly reflection prompt', 'WDC wisdom ledger', 'SelfAI-W elder voice', 'Long-arc journaling', 'Wisdom interviews'],
      books: [
        { n: 'Book 19', t: 'The Slow Knower',  d: 'How wisdom grows under conditions of patience.' },
        { n: 'Book 20', t: 'Asking Better Questions', d: 'The questions that change everything.' },
        { n: 'Book 21', t: 'Wisdom in Public', d: 'How to lead with depth in a fast world.' }
      ],
      community: 'Elder–learner pairings, slow-reading circles, wisdom interviews archive.'
    },
    fairer: {
      tagline: 'Train the sense of justice. Stand the smallest up.',
      summary: 'Be Fairer is justice as daily practice — at home, at work, in the public square. JEC credits reward standing for those without leverage.',
      disease: 'Injustice fatigue. The powerful protected, the small ignored.',
      tools: ['Daily fairness audit', 'JEC justice ledger', 'SelfAI-F advocate', 'Power-mapping templates', 'Repair protocols'],
      books: [
        { n: 'Book 22', t: 'A Smaller Justice',  d: 'Justice in the room you are in, today.' },
        { n: 'Book 23', t: 'Repair Before Reform', d: 'Why repair must precede reform.' },
        { n: 'Book 24', t: 'Power, Honestly',     d: 'Naming power without weaponizing it.' }
      ],
      community: 'Power-mapping clinics, mediator pools, repair circles.'
    },
    freer: {
      tagline: 'Train the inner freedom. Choose, don\'t react.',
      summary: 'Be Freer untangles the chains we mistake for identity. FLC credits track moments of conscious choice. SelfAI-Fr gently reveals automatic patterns.',
      disease: 'Inner unfreedom. Chains we mistake for identity.',
      tools: ['Pattern noticing prompt', 'FLC freedom ledger', 'SelfAI-Fr observer', 'Trigger-to-choice maps', 'Unbinding rituals'],
      books: [
        { n: 'Book 25', t: 'The Quiet Cage',  d: 'How freedom is lost without anyone locking the door.' },
        { n: 'Book 26', t: 'From Reaction to Choice', d: 'Practical steps for the in-between moment.' },
        { n: 'Book 27', t: 'Free People, Free Systems', d: 'Inner freedom and outer institutions.' }
      ],
      community: 'Pattern-naming groups, choice-coaches, unbinding retreats.'
    },
    grateful: {
      tagline: 'Train gratitude. Notice what is already given.',
      summary: 'Be Grateful trains the eye to see what is already present. GRC credits track the practice. SelfAI-G whispers reminders of the daily abundance most of us walk past.',
      disease: 'Insatiability. Eyes always on what is missing.',
      tools: ['Daily gratitude prompt', 'GRC gratitude ledger', 'SelfAI-G witness', 'Letter-of-thanks templates', 'Sufficiency journal'],
      books: [
        { n: 'Book 28', t: 'Already Given', d: 'A theology of attention.' },
        { n: 'Book 29', t: 'Letters of Thanks', d: 'A practice that changes both writer and receiver.' },
        { n: 'Book 30', t: 'Enough', d: 'How sufficiency becomes a public good.' }
      ],
      community: 'Letter-writing circles, daily-thanks pods, sufficiency salons.'
    }
  };

  function render() {
    const slug = document.body.dataset.project;
    if (!slug || !window.B30Logos) return;
    const meta = window.B30Logos.PROJECTS.find(p => p.slug === slug);
    const c = CONTENT[slug] || {};
    if (!meta) return;

    // Page title
    document.title = `${meta.name} · 2030B Ecosystem`;

    const root = document.getElementById('project-root');
    if (!root) return;

    root.innerHTML = `
    <!-- HERO -->
    <section class="pt-32 pb-16 relative overflow-hidden">
      <div class="absolute inset-0 grid-bg"></div>
      <div class="orb w-[420px] h-[420px] -top-20 -left-20" style="background:radial-gradient(circle, ${meta.color}, transparent 70%); opacity:.4;"></div>
      <div class="orb w-[360px] h-[360px] top-32 right-0" style="background:radial-gradient(circle, ${meta.accent}, transparent 70%); opacity:.4;"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div class="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-center">
          <div data-rv="up">
            <span class="chip chip-${slug}">${meta.dim}</span>
            <h1 class="font-display font-bold text-5xl lg:text-7xl mt-4 tracking-tight leading-[1.05] text-slate-900 dark:text-white">
              ${meta.name}.
            </h1>
            <p class="mt-4 text-2xl gt-${slug} font-display">${c.tagline || ''}</p>
            <p class="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-xl">${c.summary || ''}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="join.html?journey=learner&project=${slug}" class="btn-primary rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">Join · ${meta.name} <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
              <a href="#books" class="btn-ghost rounded-xl px-5 py-3 text-sm font-semibold inline-flex items-center gap-2"><i data-lucide="book-open" class="w-4 h-4"></i> Read the books</a>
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
        <a href="#overview" class="link-underline whitespace-nowrap">Overview</a>
        <a href="#vision"   class="link-underline whitespace-nowrap">Vision</a>
        <a href="#books"    class="link-underline whitespace-nowrap">Books</a>
        <a href="#webbooks" class="link-underline whitespace-nowrap">WebBooks</a>
        <a href="#tools"    class="link-underline whitespace-nowrap">Tools</a>
        <a href="#path"     class="link-underline whitespace-nowrap">Learning path</a>
        <a href="#community" class="link-underline whitespace-nowrap">Community</a>
        <a href="#roadmap"  class="link-underline whitespace-nowrap">Roadmap</a>
        <a href="#join"     class="link-underline whitespace-nowrap">Join</a>
      </div>
    </nav>

    <!-- OVERVIEW -->
    <section id="overview" class="py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <div class="grid sm:grid-cols-3 gap-4">
          <div class="glass rounded-2xl p-5"><div class="text-xs uppercase tracking-widest text-slate-500">Tool</div><div class="mt-1 font-semibold text-slate-900 dark:text-white">${meta.tool}</div></div>
          <div class="glass rounded-2xl p-5"><div class="text-xs uppercase tracking-widest text-slate-500">Currency</div><div class="mt-1 font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <span data-b30-currency="${meta.currency}" data-size="32"></span> ${meta.currency} — ${meta.currencyName}
          </div></div>
          <div class="glass rounded-2xl p-5"><div class="text-xs uppercase tracking-widest text-slate-500">Year</div><div class="mt-1 font-semibold text-slate-900 dark:text-white">${meta.year} · ${meta.status}</div></div>
        </div>
        <div class="glass rounded-2xl p-6 mt-6">
          <div class="text-xs uppercase tracking-widest text-slate-500">Disease addressed</div>
          <div class="mt-2 text-slate-700 dark:text-slate-300">${c.disease || ''}</div>
        </div>
      </div>
    </section>

    <!-- VISION + VERSE -->
    <section id="vision" class="py-20 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden">
      <div class="absolute inset-0 mesh-bg opacity-30"></div>
      <div class="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
        <span class="chip chip-${slug}">Vision</span>
        <h2 class="font-display font-bold text-3xl lg:text-4xl mt-4 text-slate-900 dark:text-white">A quiet anchor.</h2>
        <blockquote class="verse mt-8 text-3xl text-slate-900 dark:text-white">${meta.verse}</blockquote>
        <p class="verse-en mt-3 text-lg">"${meta.verseEn}" — ${meta.verseRef}</p>
      </div>
    </section>

    <!-- BOOKS -->
    <section id="books" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="flex items-end justify-between flex-wrap gap-3">
          <div>
            <span class="chip chip-${slug}">3 Books</span>
            <h2 class="font-display font-bold text-3xl lg:text-4xl mt-3 text-slate-900 dark:text-white">The ${meta.name} library.</h2>
          </div>
          <a href="books.html" class="btn-ghost rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">All 30 books <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
        </div>
        <div class="mt-10 grid md:grid-cols-3 gap-5 stagger" data-rv="up">
          ${(c.books || []).map(b => `
            <a href="book.html" class="glass rounded-2xl p-6 tilt block group">
              <div class="text-xs uppercase tracking-widest text-slate-500">${b.n}</div>
              <h3 class="font-display font-bold text-xl mt-2 text-slate-900 dark:text-white group-hover:gt-${slug}">${b.t}</h3>
              <p class="mt-2 text-sm text-slate-500">${b.d}</p>
              <span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold link-underline" style="color:${meta.color}">Read sample <i data-lucide="arrow-right" class="w-4 h-4"></i></span>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <!-- WEBBOOKS -->
    <section id="webbooks" class="py-16 bg-slate-50 dark:bg-slate-900/40">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div data-rv="right">
          <span class="chip chip-${slug}">WebBook</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">${meta.name} as a living book.</h2>
          <p class="mt-3 text-slate-500">Every project ships a WebBook — a versioned, multilingual, accessible-by-default web edition that updates with the field.</p>
          <a href="webbooks.html" class="mt-5 inline-flex items-center gap-2 link-underline font-semibold" style="color:${meta.color}">About WebBooks <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
        </div>
        <div class="glass rounded-2xl p-6 space-y-3 text-sm" data-rv="left">
          <div class="flex items-center gap-3"><i data-lucide="git-branch" class="w-4 h-4 text-slate-500"></i> Versioned releases</div>
          <div class="flex items-center gap-3"><i data-lucide="languages" class="w-4 h-4 text-slate-500"></i> Multilingual by design</div>
          <div class="flex items-center gap-3"><i data-lucide="accessibility" class="w-4 h-4 text-slate-500"></i> Accessible-first reading</div>
          <div class="flex items-center gap-3"><i data-lucide="quote" class="w-4 h-4 text-slate-500"></i> Citations + change log</div>
          <div class="flex items-center gap-3"><i data-lucide="users" class="w-4 h-4 text-slate-500"></i> Reader marginalia</div>
        </div>
      </div>
    </section>

    <!-- TOOLS -->
    <section id="tools" class="py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <span class="chip chip-${slug}">Tools</span>
        <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">What's in the ${meta.name} toolbox.</h2>
        <ul class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger" data-rv="up">
          ${(c.tools || []).map(t => `
            <li class="glass rounded-xl p-5 flex items-start gap-3">
              <span class="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0" style="background:${meta.color}">
                <i data-lucide="wrench" class="w-4 h-4"></i>
              </span>
              <div class="font-medium text-slate-900 dark:text-white">${t}</div>
            </li>`).join('')}
        </ul>
      </div>
    </section>

    <!-- LEARNING PATH -->
    <section id="path" class="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <span class="chip chip-${slug}">Learning path</span>
        <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">The four-level walk.</h2>
        <ol class="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <li class="glass rounded-2xl p-5"><div class="font-display font-bold text-2xl" style="color:${meta.color}">L1</div><div class="font-semibold mt-1 text-slate-900 dark:text-white">Awareness</div><div class="text-sm text-slate-500 mt-1">Notice the dimension in your daily life.</div></li>
          <li class="glass rounded-2xl p-5"><div class="font-display font-bold text-2xl" style="color:${meta.color}">L2</div><div class="font-semibold mt-1 text-slate-900 dark:text-white">Practice</div><div class="text-sm text-slate-500 mt-1">Daily exercises with SelfAI-${slug.charAt(0).toUpperCase()}.</div></li>
          <li class="glass rounded-2xl p-5"><div class="font-display font-bold text-2xl" style="color:${meta.color}">L3</div><div class="font-semibold mt-1 text-slate-900 dark:text-white">Mastery</div><div class="text-sm text-slate-500 mt-1">Apply in real systems with reciprocity.</div></li>
          <li class="glass rounded-2xl p-5"><div class="font-display font-bold text-2xl" style="color:${meta.color}">L4</div><div class="font-semibold mt-1 text-slate-900 dark:text-white">Service</div><div class="text-sm text-slate-500 mt-1">Walk beside others without judgment.</div></li>
        </ol>
      </div>
    </section>

    <!-- COMMUNITY -->
    <section id="community" class="py-20">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_1fr] gap-10 items-center">
        <div data-rv="right">
          <span class="chip chip-${slug}">Community</span>
          <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">Walk with others.</h2>
          <p class="mt-3 text-slate-500">${c.community || ''}</p>
          <div class="mt-6 flex gap-3">
            <a href="discussions.html" class="btn-ghost rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2"><i data-lucide="message-square" class="w-4 h-4"></i> Discussions</a>
            <a href="events.html" class="btn-ghost rounded-xl px-4 py-2 text-sm font-semibold inline-flex items-center gap-2"><i data-lucide="calendar" class="w-4 h-4"></i> Events</a>
          </div>
        </div>
        <div class="glass rounded-2xl p-6 relative overflow-hidden" data-rv="left">
          <div class="absolute inset-0 aurora opacity-30"></div>
          <div class="relative">
            <div class="flex -space-x-2">
              ${[1,2,3,4,5].map(i => `<span class="w-10 h-10 rounded-full bg-gradient-to-br" style="background:linear-gradient(135deg, ${meta.color}, ${meta.accent}); border:2px solid var(--bg);"></span>`).join('')}
            </div>
            <p class="mt-4 italic text-slate-600 dark:text-slate-300">"The most generous, least pushy community I've ever joined."</p>
            <p class="text-xs text-slate-500 mt-2">— Practitioner, ${meta.name} circle</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ROADMAP -->
    <section id="roadmap" class="py-20 bg-slate-50 dark:bg-slate-900/40">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <span class="chip chip-${slug}">Roadmap</span>
        <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">Where ${meta.name} is going.</h2>
        <ol class="mt-8 space-y-3">
          <li class="glass rounded-xl p-5 flex gap-4"><span class="font-display font-bold text-xl" style="color:${meta.color}">${meta.year}</span><div><div class="font-semibold text-slate-900 dark:text-white">Launch year</div><div class="text-sm text-slate-500">Foundational books, tools, SelfAI baseline.</div></div></li>
          <li class="glass rounded-xl p-5 flex gap-4"><span class="font-display font-bold text-xl" style="color:${meta.color}">+1</span><div><div class="font-semibold text-slate-900 dark:text-white">Cohort waves</div><div class="text-sm text-slate-500">Public learning + builder cohorts in 4-month arcs.</div></div></li>
          <li class="glass rounded-xl p-5 flex gap-4"><span class="font-display font-bold text-xl" style="color:${meta.color}">+2</span><div><div class="font-semibold text-slate-900 dark:text-white">Educator track</div><div class="text-sm text-slate-500">Teacher curriculum + classroom materials.</div></div></li>
          <li class="glass rounded-xl p-5 flex gap-4"><span class="font-display font-bold text-xl" style="color:${meta.color}">2030</span><div><div class="font-semibold text-slate-900 dark:text-white">Integration</div><div class="text-sm text-slate-500">Cross-project SelfAI fusion + global cohorts.</div></div></li>
        </ol>
      </div>
    </section>

    <!-- JOIN -->
    <section id="join" class="py-20">
      <div class="max-w-3xl mx-auto px-4 sm:px-6">
        <div class="glass rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div class="absolute inset-0" style="background:linear-gradient(135deg, ${meta.color}22, ${meta.accent}22);"></div>
          <div class="relative">
            <span class="chip chip-${slug}">Join</span>
            <h2 class="font-display font-bold text-3xl mt-3 text-slate-900 dark:text-white">Begin ${meta.name} today.</h2>
            <p class="mt-3 text-slate-500">No commitments. One tiny daily practice. Pause anytime.</p>
            <form data-join class="mt-6 grid sm:grid-cols-2 gap-3">
              <input name="name" required placeholder="Your name" class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input name="email" type="email" required placeholder="you@domain.com" class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input type="hidden" name="journey" value="learner" />
              <input type="hidden" name="project_interest" value="${slug}" />
              <textarea name="motivation" rows="3" placeholder="(Optional) What draws you to ${meta.name}?" class="sm:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"></textarea>
              <button type="submit" class="sm:col-span-2 btn-primary rounded-lg px-4 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2">Join ${meta.name} <i data-lucide="arrow-right" class="w-4 h-4"></i></button>
            </form>
          </div>
        </div>
      </div>
    </section>
    `;

    if (window.B30Logos) window.B30Logos.renderAuto();
    if (window.lucide) lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', render);
})();
