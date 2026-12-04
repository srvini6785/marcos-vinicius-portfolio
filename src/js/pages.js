import { languages, local, strings } from '../../assets/js/i18n.js';
import { projects, svr as svrData, CATEGORY_LABELS, STAGE_LABELS, getProjectById } from '../data/projects.js';
import { languages as langDefs, master, practice, knowledge } from '../data/languages.js';

const github = 'https://github.com/srvini6785';
const discordUser = 'https://discord.com/users/1391275957121192037';
const svrPreview = 'https://svr-company.pages.dev';

// E-mail montado em runtime para dificultar scraping de bots.
function mailto() { return 'itsnlyny' + '@gmail.com'; }

const nav = { index: 'home', projetos: 'work', sistemas: 'systems', sobre: 'about', contato: 'contact' };

const icon = (name) => {
  const shapes = {
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16V5a2 2 0 0 1 2-2h10"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.5 4.9.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/>',
    arrow: '<path d="M5 12h14m0 0-6-6m6 6-6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  };
  return `<svg aria-hidden="true" class="icon ${name}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
};
const brand = '<a href="/" class="brand" aria-label="Marcos Vinicius">MV<span>.</span></a>';
const eyebrow = (value) => `<p class="eyebrow"><span></span>${value}</p>`;
const route = (p) => '/cases/' + p.id + '.html';

export function metadata(page, lang) {
  const d = strings(lang), p = getProjectById(page);
  return {
    title: page === 'index' ? 'Marcos Vinicius — ' + d.role : (p ? local(p.name, lang) : d[nav[page]] || 'SVR') + ' — Marcos Vinicius',
    description: p ? local(p.tagline, lang) : ({ sobre: d.intro, contato: d.invitation, sistemas: d.languagesLede }[page] || d.intro),
  };
}

function header(d, page, lang) {
  const active = getProjectById(page) ? 'projetos' : page;
  return `<a href="#conteudo" class="skip">${d.skip}</a>
    <header class="mast"><div class="mast-inner">
      ${brand}
      <nav id="menu">${Object.entries(nav).map(([p, k]) =>
        `<a href="${p === 'index' ? '/' : '/' + p + '.html'}" ${active === p ? 'aria-current="page"' : ''}>${d[k]}</a>`).join('')}</nav>
      <div class="controls">
        <div class="language"><button data-locale-toggle aria-label="${d.lang}" aria-expanded="false" aria-controls="languages">${lang.slice(0, 2).toUpperCase()}</button>
          <div id="languages" hidden>${Object.entries(languages).map(([code, name]) => `<button lang="${code}" data-lang="${code}" aria-pressed="${code === lang}">${name}</button>`).join('')}</div>
        </div>
        <button class="hamburger" aria-label="${d.menu}" aria-controls="menu" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div><div class="progress"></div></header>`;
}

function hero(d) {
  return `<section class="chapter hero" id="inicio">
    <div class="intro">
      <p class="role-strip mono">${d.role}</p>
      <h1><span class="line"><b>Marcos</b></span><span class="line"><b>Vinicius<span class="period">.</span></b></span></h1>
      <p class="lead">${d.intro}</p>
      <div class="cta-row">
        <a class="action primary" href="#projetos">${icon('arrow')}${d.ctaWork}</a>
        <a class="action ghost" href="#contato">${d.ctaContact}</a>
      </div>
      <p class="scroll-hint mono"><span></span>${d.explore}</p>
    </div>
    <div class="hero-aside" aria-hidden="true">
      <div class="term">
        <div class="term-bar"><i></i><i></i><i></i><span class="mono">~/marcos</span></div>
        <pre class="mono"><b class="c">//</b> full-stack · automation
$ <span class="g">whoami</span>
&nbsp;&nbsp;→ Marcos Vinicius
$ <span class="g">focus</span>
&nbsp;&nbsp;→ código · sistemas · software
$ <span class="g">status</span>
&nbsp;&nbsp;→ <span class="v">disponível</span><span class="cursor"></span></pre>
      </div>
    </div>
  </section>`;
}

function numbers(d) {
  const items = [
    ['50+', d.nWebsites],
    ['15+', d.nSystems],
    ['15', d.nLanguages],
    ['8+', d.nCommunityYears],
  ];
  return `<section class="numbers" id="numeros" aria-label="${d.numbersTitle}">
    <div class="numbers-grid">
      ${items.map(([n, label]) => `<div class="stat"><b class="mono" data-count="${n.replace('+', '')}" data-suffix="${n.endsWith('+') ? '+' : ''}">0</b><span class="mono">${label}</span></div>`).join('')}
    </div>
    <p class="numbers-title mono">${d.numbersTitle}</p>
  </section>`;
}

function langGlyphCard(def, d) {
  const lvl = def.level === 'master' ? d.lvlMaster : def.level === 'practice' ? d.lvlPractice : d.lvlKnowledge;
  return `<div class="lang-card" data-lang="${def.id}" data-level="${def.level}" tabindex="0" role="button" aria-label="${def.name} — ${lvl}">
    <div class="lang-sym">${def.glyph}</div>
    <div class="lang-name mono">${def.name}</div>
    <div class="lang-lvl mono">${lvl}</div>
  </div>`;
}

function languagesSection(d) {
  return `<section class="chapter languages" id="linguagens">
    <div class="copy">
      ${eyebrow(d.languagesTitle)}
      <h2>${d.languagesTitle}</h2>
      <p class="lede">${d.languagesLede}</p>
      <p class="hint mono">${d.hintHover}</p>
    </div>
    <div class="lang-stage">
      <canvas id="matter" aria-hidden="true"></canvas>
      <div class="lang-grid">
        ${langDefs.map((def) => langGlyphCard(def, d)).join('')}
      </div>
    </div>
  </section>`;
}

function svrBlock(d, pick) {
  const svr = svrData;
  return `<section class="chapter svr" id="svr">
    <div class="copy">
      ${eyebrow(d.svrEyebrow)}
      <h2>SVR Company</h2>
      <p class="lede">${d.svrLede}</p>
      <a class="action ghost" href="${svrPreview}" target="_blank" rel="noopener noreferrer">${icon('arrow')}${d.svrPreview}</a>
      <small class="mono hint">${d.svrPreviewHint}</small>
    </div>
    <div class="svr-detail">
      <div class="svr-col">
        <h3 class="mono">${d.svrProduct}</h3>
        ${svr.products.map((pr) => `<div class="svr-product" data-status="${pr.status}">
          <strong>${pick(pr.name)}</strong><span class="badge ${pr.status}">${pr.status === 'implemented' ? d.svrImplemented : d.svrPlanned}</span>
          <p>${pick(pr.summary)}</p></div>`).join('')}
      </div>
      <div class="svr-col">
        <h3 class="mono">${d.svrPhase}</h3>
        <ol class="phases">${svr.phases.map((ph, i) => `<li><b class="mono">0${i + 1}</b><span>${pick(ph)}</span></li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

function communityBlock(d) {
  return `<section class="chapter community" id="comunidade">
    <div class="copy">
      ${eyebrow(d.community)}
      <h2>${d.community}</h2>
      <p class="lede">${d.communityLede}</p>
    </div>
    <div class="community-body">
      <p class="history">${d.communityHistory}</p>
      <p class="note mono">${d.communityNote}</p>
      <div class="servers mono">
        <span>Goularte</span><span>It’s a Trap</span><span>Let’s Do It</span><span>VDP · encerrado</span>
      </div>
    </div>
  </section>`;
}

function projectCard(p, d, pick, i) {
  return `<article class="project-card" data-category="${p.category}">
    <figure class="project-figure variant-${i % 3}"><div class="mock ${p.visual || 'mock-system'}"><i></i><b></b><s></s></div>
      <figcaption class="mono">${pick(CATEGORY_LABELS[p.category])} · ${p.year}</figcaption></figure>
    <div class="project-body">
      <div class="project-meta mono">
        <span class="badge ${p.stage}">${pick(STAGE_LABELS[p.stage])}</span>
        <span>${p.stack.slice(0, 3).join(' · ')}</span>
      </div>
      <h3>${pick(p.name)}</h3>
      <p class="tagline">${pick(p.tagline)}</p>
      <dl>
        <dt class="mono">${d.problem}</dt><dd>${pick(p.problem)}</dd>
        <dt class="mono">${d.stack}</dt><dd class="mono">${p.stack.join(' · ')}</dd>
        <dt class="mono">${d.contribution}</dt><dd>${pick(p.contribution)}</dd>
      </dl>
      <a class="line-link" href="${route(p)}">${d.readCase}${icon('arrow')}</a>
    </div>
  </article>`;
}

function projectsSection(d, pick) {
  const featured = projects.filter((p) => p.featured);
  return `<section class="chapter projects" id="projetos">
    <div class="copy">
      ${eyebrow(d.projectsTitle)}
      <h2>${d.projectsTitle}</h2>
      <p class="lede">${d.projectsLede}</p>
    </div>
    <div class="project-grid">${featured.map((p, i) => projectCard(p, d, pick, i)).join('')}</div>
    <a class="action ghost center" href="/projetos.html">${d.allWork}${icon('arrow')}</a>
  </section>`;
}

function contactBlock(d) {
  const email = mailto();
  return `<section class="chapter contact" id="contato">
    <div class="copy">
      ${eyebrow(d.contact)}
      <h2>${d.discuss}</h2>
      <p class="lede">${d.invitation}</p>
    </div>
    <div class="addresses">
      <a class="contact-card" href="mailto:${email}" rel="noopener noreferrer"><span class="mono label">${d.emailLabel}</span><span class="mono value" data-mail="${email}">${email}</span>${icon('mail')}</a>
      <a class="contact-card" href="${github}" target="_blank" rel="noopener noreferrer"><span class="mono label">${d.githubLabel}</span><span class="mono value">@srvini6785</span>${icon('github')}</a>
      <a class="contact-card" href="${discordUser}" target="_blank" rel="noopener noreferrer"><span class="mono label">${d.discordLabel}</span><span class="mono value">@nlyny</span>${icon('arrow')}</a>
    </div>
  </section>`;
}

function archive(d, pick) {
  const categories = ['all', ...new Set(projects.map((p) => p.category))];
  return `<section class="archive" id="projetos"><h1>${d.work}</h1>
    <div class="filters">${categories.map((c) => `<button data-filter="${c}" aria-pressed="${c === 'all'}">${c === 'all' ? d.allWork : pick(CATEGORY_LABELS[c])}</button>`).join('')}</div>
    <div aria-live="polite" class="archive-items">${projects.map((p, i) => projectCard(p, d, pick, i)).join('')}</div></section>`;
}

function caseStudy(d, pick, p) {
  const index = projects.indexOf(p), next = projects[(index + 1) % projects.length];
  return `<article class="case">
    <section class="chapter case-hero"><div class="copy">
      <p class="mono">${pick(CATEGORY_LABELS[p.category])} · ${p.year}</p>
      <h1>${pick(p.name)}</h1>
      <p class="tagline">${pick(p.tagline)}</p>
      <span class="badge ${p.stage}">${pick(STAGE_LABELS[p.stage])}</span>
      <ul class="stack mono">${p.stack.map((v) => `<li>${v}</li>`).join('')}</ul>
    </div>
    <div class="case-visual"><figure class="project-figure variant-${index % 3}"><div class="mock ${p.visual || 'mock-system'}"><i></i><b></b><s></s></div></figure></div></section>
    <div class="details">
      ${[['context', pick(p.context)], ['problem', pick(p.problem)], ['solution', pick(p.solution)], ['contribution', pick(p.contribution)], ['decisions', p.decisions.map(pick).join(' ')]].map(([name, value]) => row(d[name], value)).join('')}
      <div class="end-links"><a href="/projetos.html">${d.allWork}</a><a href="${route(next)}"><small class="mono">${d.next}</small>${pick(next.name)}${icon('arrow')}</a></div>
    </div></article>`;
}
function row(name, value) {
  return `<section class="row"><h2>${name}</h2><p>${value}</p></section>`;
}

function inside(page, d, pick) {
  if (page === 'projetos') return archive(d, pick);
  if (page === 'contato') return contactBlock(d);
  const p = getProjectById(page);
  if (p) return caseStudy(d, pick, p);
  if (page === 'sistemas') return languagesSection(d) + svrBlock(d, pick) + communityBlock(d);
  if (page === 'sobre') return `<section class="chapter about"><div class="copy">${eyebrow(d.about)}
      <h1>Marcos Vinicius</h1><p class="lede">${d.intro}</p>
      ${row(d.community, d.communityHistory)}${row(d.stack, 'Python · JavaScript · TypeScript · Java · C# · C · C++ · Go · Rust · PHP · SQL · Kotlin · Swift · Ruby · R')}
      ${row(d.svrEyebrow, d.svrLede)}
      <div class="end-links"><a class="action primary" href="#contato">${d.ctaContact}</a><a class="action ghost" href="/sistemas.html">${d.languagesTitle}</a></div></div></section>`;
  // Fallback (ex.: /svr.html agora redireciona para a seção da index).
  return `<section class="chapter" id="svr"><div class="copy">${eyebrow(d.svrEyebrow)}
    <h1>SVR Company</h1><p class="lede">${d.svrLede}</p>
    <a class="action ghost" href="/#svr">${d.ctaWork}</a></div></section>`;
}

export function render(page, lang) {
  const d = strings(lang), pick = (obj) => local(obj, lang);
  const body = page === 'index'
    ? hero(d) + numbers(d) + languagesSection(d) + svrBlock(d, pick) + projectsSection(d, pick) + communityBlock(d) + contactBlock(d)
    : inside(page, d, pick);
  return `${header(d, page, lang)}<main id="conteudo">${body}</main>${footer(d)}`;
}

function footer(d) {
  const email = mailto();
  return `<footer><a class="mono" href="mailto:${email}" rel="noopener noreferrer">${email}</a>
    <a href="${github}" target="_blank" rel="noopener noreferrer" aria-label="${d.githubLabel}">${icon('github')}</a>
    <a class="mono" href="#inicio">${d.top}</a></footer>`;
}
