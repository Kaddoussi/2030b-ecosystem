/* 2030B — Journey & program page renderer driven by body data attrs:
 *   data-journey="reader" or data-program="learning"
 */
(function () {
  const JOURNEYS = {
    reader: {
      icon: 'book-open', color:'#6366f1', accent:'#3b82f6',
      title: 'Reader',
      tagline: 'For curious minds.',
      summary: 'You read 1–4 books a year, you like to think slowly. The Reader journey gives you a hand-picked path through the 2030B library.',
      steps: [
        {n:'01', t:'Pick 5 books across 5 dimensions', d:'Books 01, 04, 13, 19, 28.'},
        {n:'02', t:'Subscribe to the field-notes newsletter', d:'Once a month, no noise.'},
        {n:'03', t:'Optional: drop in on a quiet reading circle', d:'When you feel like company.'}
      ],
      cta:'Start the Reader path'
    },
    learner: {
      icon:'graduation-cap', color:'#06b6d4', accent:'#0891b2',
      title:'Learner',
      tagline:'Daily exercises with the SelfAI of one project.',
      summary:'You want practice, not just reading. The Learner journey gives you 7 minutes a day of guided exercise inside one project of your choice.',
      steps:[
        {n:'01', t:'Pick one project', d:'The one that resonates today.'},
        {n:'02', t:'Activate SelfAI for that project', d:'A gentle daily companion.'},
        {n:'03', t:'7 minutes a day, 6 days a week', d:'Saturdays free.'},
        {n:'04', t:'Earn credits, gift them', d:'Practice = credits = reciprocity.'}
      ],
      cta:'Start a Learner path'
    },
    builder: {
      icon:'hammer', color:'#10b981', accent:'#059669',
      title:'Builder',
      tagline:'Ship a module in 90 days.',
      summary:'You like to make things. The Builder journey commissions you (formally, with credit) to ship a small thing into the ecosystem.',
      steps:[
        {n:'01', t:'Pitch a tiny module', d:'A tool, exercise, web-book chapter, illustration set.'},
        {n:'02', t:'Get matched with a mentor', d:'90-day timebox.'},
        {n:'03', t:'Ship', d:'The thing goes live with your name on it.'},
        {n:'04', t:'Walk with the next builder', d:'Service is the natural next step.'}
      ],
      cta:'Pitch a build'
    },
    educator: {
      icon:'school', color:'#f59e0b', accent:'#f97316',
      title:'Educator',
      tagline:'Teach 2030B in your classroom or cohort.',
      summary:'You teach. We give you ready curriculum, classroom-tested materials and gentle pedagogy.',
      steps:[
        {n:'01', t:'Pick a project to teach', d:'Best to start with one.'},
        {n:'02', t:'Take the educator orientation', d:'2 hours, asynchronous.'},
        {n:'03', t:'Run an 8-week cohort', d:'With ready slides + exercises.'},
        {n:'04', t:'Share what you learned', d:'It improves the curriculum for everyone.'}
      ],
      cta:'Become an educator partner'
    },
    partner: {
      icon:'handshake', color:'#ec4899', accent:'#db2777',
      title:'Partner',
      tagline:'Pilot 2030B with your organization.',
      summary:'You lead a school, a company, a community group. The Partner journey is a careful, low-pressure pilot inside your context.',
      steps:[
        {n:'01', t:'Discovery call', d:'30 minutes, no slides.'},
        {n:'02', t:'Pick one dimension to pilot', d:'Smarter or Honester are common starting points.'},
        {n:'03', t:'8-week pilot', d:'With dedicated mentor and a debrief.'},
        {n:'04', t:'Decide, together', d:'Continue, expand, or part as friends.'}
      ],
      cta:'Request a discovery call'
    },
    contributor: {
      icon:'users', color:'#8b5cf6', accent:'#7c3aed',
      title:'Contributor',
      tagline:'Translate, code, mentor, edit, design.',
      summary:'You want to give a few hours a month. The Contributor journey matches your skills with a real, named need.',
      steps:[
        {n:'01', t:'Tell us what you can do', d:'Translation, design, code, editing, illustration, mentoring…'},
        {n:'02', t:'Get matched to a real task', d:'Sized to your time.'},
        {n:'03', t:'Ship it', d:'With clear credit + appreciation.'},
        {n:'04', t:'Stay or leave gracefully', d:'No guilt, no obligation.'}
      ],
      cta:'Sign up to contribute'
    }
  };

  const PROGRAMS = {
    learning: {
      icon:'rocket', color:'#6366f1', accent:'#3b82f6',
      title:'Learning Program',
      tagline:'12 weeks · 1 project · 1 small group · 0 noise.',
      summary:'A cohort-based, gentle deep-dive into one project. Reading, daily exercise, weekly circle.',
      modules:[
        {w:'Weeks 1–2', t:'Awareness', d:'Notice the dimension in your daily life.'},
        {w:'Weeks 3–6', t:'Practice',  d:'Daily exercises with the SelfAI.'},
        {w:'Weeks 7–9', t:'Application', d:'Apply in your real-life context.'},
        {w:'Weeks 10–12', t:'Service', d:'Help a fellow learner walk the path.'}
      ],
      includes:['12 weekly live circles','SelfAI access','3 books','A small mentor pool','A graduation ritual'],
      cta:'Apply to the next cohort'
    },
    builder: {
      icon:'wrench', color:'#10b981', accent:'#059669',
      title:'Builder Program',
      tagline:'90 days from pitch to ship.',
      summary:'A formal program with mentor + budget + small credit grant for builders shipping a module into the ecosystem.',
      modules:[
        {w:'Days 1–14', t:'Pitch + scope', d:'Tighten the idea down to a 90-day shape.'},
        {w:'Days 15–60', t:'Build', d:'Mentor calls every other week.'},
        {w:'Days 61–80', t:'Polish + test', d:'Real users, real feedback.'},
        {w:'Days 81–90', t:'Ship + retrospective', d:'Public launch + a written reflection.'}
      ],
      includes:['Mentor pool access','Tooling credits','Public launch slot','Builder credits (BC)','Retrospective publication'],
      cta:'Submit a build proposal'
    },
    educator: {
      icon:'school', color:'#f59e0b', accent:'#f97316',
      title:'Educator Program',
      tagline:'Cohort-based teacher track.',
      summary:'A 6-week train-the-trainer arc that prepares educators to run their own 8-week cohort.',
      modules:[
        {w:'Week 1', t:'Foundations', d:'2030B principles + pedagogy.'},
        {w:'Weeks 2–3', t:'Curriculum', d:'Walk through one project end-to-end.'},
        {w:'Weeks 4–5', t:'Practice teaching', d:'Mock cohort with peer feedback.'},
        {w:'Week 6', t:'Certify + plan', d:'Plan your 8-week cohort.'}
      ],
      includes:['Slides + exercises','Educator certification','Marketing kit','Educator credits','Continuous-update curriculum access'],
      cta:'Apply to teach'
    },
    partner: {
      icon:'handshake', color:'#ec4899', accent:'#db2777',
      title:'Partner Program',
      tagline:'8-week organizational pilot.',
      summary:'Bring 2030B into your school, company or community in a careful, low-pressure pilot.',
      modules:[
        {w:'Week 0', t:'Discovery', d:'No slides. We listen.'},
        {w:'Weeks 1–2', t:'Pick + plan', d:'One dimension, a small group.'},
        {w:'Weeks 3–6', t:'Pilot', d:'Live circles + asynchronous practice.'},
        {w:'Weeks 7–8', t:'Debrief + decide', d:'Together, with honesty.'}
      ],
      includes:['Dedicated mentor','Custom curriculum slice','Outcome dashboard','Confidentiality guarantee','No commitment to continue'],
      cta:'Request a discovery call'
    }
  };

  function renderJourney(slug) {
    const d = JOURNEYS[slug];
    if (!d) return;
    document.title = `Journey · ${d.title} · 2030B Ecosystem`;
    const root = document.getElementById('journey-root');
    if (!root) return;
    root.innerHTML = `
      <section class="pt-32 pb-12 relative overflow-hidden">
        <div class="absolute inset-0 grid-bg"></div>
        <div class="orb w-[400px] h-[400px] -top-10 -left-10" style="background:radial-gradient(circle, ${d.color}, transparent 70%); opacity:.4;"></div>
        <div class="max-w-5xl mx-auto px-4 sm:px-6 relative">
          <span class="chip" style="background:${d.color}22; color:${d.color}"><i data-lucide="${d.icon}" class="w-3.5 h-3.5"></i> Journey · ${d.title}</span>
          <h1 class="font-display font-bold text-5xl lg:text-6xl mt-4 tracking-tight text-slate-900 dark:text-white">${d.title}</h1>
          <p class="font-display text-2xl mt-3" style="color:${d.color}">${d.tagline}</p>
          <p class="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">${d.summary}</p>
        </div>
      </section>
      <section class="py-12">
        <div class="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 class="font-display font-bold text-3xl text-slate-900 dark:text-white">How the path looks</h2>
          <ol class="mt-8 space-y-3">
            ${d.steps.map(s => `<li class="glass rounded-2xl p-6 grid sm:grid-cols-[80px_1fr] gap-4">
              <div class="font-display font-bold text-3xl" style="color:${d.color}">${s.n}</div>
              <div><div class="font-semibold text-slate-900 dark:text-white">${s.t}</div><div class="text-slate-500 mt-1">${s.d}</div></div>
            </li>`).join('')}
          </ol>
        </div>
      </section>
      <section class="py-16 bg-slate-50 dark:bg-slate-900/40">
        <div class="max-w-3xl mx-auto px-4 sm:px-6">
          <div class="glass rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div class="absolute inset-0" style="background:linear-gradient(135deg, ${d.color}22, ${d.accent}22);"></div>
            <div class="relative">
              <h2 class="font-display font-bold text-3xl text-slate-900 dark:text-white">${d.cta}</h2>
              <form data-join class="mt-6 grid sm:grid-cols-2 gap-3">
                <input name="name" required placeholder="Your name" class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm" />
                <input name="email" type="email" required placeholder="you@domain.com" class="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm" />
                <input type="hidden" name="journey" value="${slug}" />
                <input type="hidden" name="project_interest" value="any" />
                <textarea name="motivation" rows="3" placeholder="What draws you to this journey?" class="sm:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-white/10 rounded-lg px-3 py-2 text-sm"></textarea>
                <button type="submit" class="sm:col-span-2 btn-primary rounded-lg px-4 py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2">${d.cta} <i data-lucide="arrow-right" class="w-4 h-4"></i></button>
              </form>
            </div>
          </div>
        </div>
      </section>`;
    if (window.lucide) lucide.createIcons();
  }

  function renderProgram(slug) {
    const d = PROGRAMS[slug];
    if (!d) return;
    document.title = `Program · ${d.title} · 2030B Ecosystem`;
    const root = document.getElementById('journey-root');
    if (!root) return;
    root.innerHTML = `
      <section class="pt-32 pb-12 relative overflow-hidden">
        <div class="absolute inset-0 mesh-bg opacity-30"></div>
        <div class="max-w-5xl mx-auto px-4 sm:px-6 relative">
          <span class="chip" style="background:${d.color}22; color:${d.color}"><i data-lucide="${d.icon}" class="w-3.5 h-3.5"></i> Program · ${d.title}</span>
          <h1 class="font-display font-bold text-5xl lg:text-6xl mt-4 tracking-tight text-slate-900 dark:text-white">${d.title}</h1>
          <p class="font-display text-2xl mt-3" style="color:${d.color}">${d.tagline}</p>
          <p class="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">${d.summary}</p>
        </div>
      </section>
      <section class="py-12">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.4fr_1fr] gap-8">
          <div>
            <h2 class="font-display font-bold text-3xl text-slate-900 dark:text-white">Modules</h2>
            <ol class="mt-6 space-y-3">
              ${d.modules.map(m => `<li class="glass rounded-2xl p-5 grid sm:grid-cols-[140px_1fr] gap-3">
                <div class="text-xs uppercase tracking-widest font-semibold" style="color:${d.color}">${m.w}</div>
                <div><div class="font-semibold text-slate-900 dark:text-white">${m.t}</div><div class="text-sm text-slate-500 mt-1">${m.d}</div></div>
              </li>`).join('')}
            </ol>
          </div>
          <aside>
            <div class="glass rounded-2xl p-6 sticky top-32">
              <h3 class="font-semibold text-slate-900 dark:text-white">What's included</h3>
              <ul class="mt-3 space-y-2 text-sm text-slate-500">
                ${d.includes.map(x => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 mt-0.5" style="color:${d.color}"></i> ${x}</li>`).join('')}
              </ul>
              <a href="join.html" class="mt-5 btn-primary rounded-lg px-4 py-2 text-sm font-semibold inline-flex items-center gap-2">${d.cta} <i data-lucide="arrow-right" class="w-4 h-4"></i></a>
            </div>
          </aside>
        </div>
      </section>`;
    if (window.lucide) lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const j = document.body.dataset.journey;
    const p = document.body.dataset.program;
    if (j) renderJourney(j);
    if (p) renderProgram(p);
  });
})();
