import { languages, local, strings } from '../../assets/js/i18n.js';
import { projects, CATEGORY_LABELS, STAGE_LABELS, getFeaturedProjects, getProjectById } from '../data/projects.js';

const shapes = {
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  moon: '<path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>',
  grid: '<g fill="currentColor" stroke="none"><rect x="3" y="3" width="7.5" height="7.5" rx="1.4"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.4"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.4"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.4"/></g>',
  mouse: '<rect x="5" y="1" width="14" height="22" rx="7"/><path d="M12 6v4"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  pause: '<path d="M9 6v12m6-12v12" stroke-width="3"/>',
  play: '<path fill="currentColor" d="m7 4 12 8-12 8Z"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 16V5a2 2 0 0 1 2-2h10"/>',
};
const icon = name => `<svg aria-hidden="true" class="icon ${name}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
const brand = '<a href="/" class="brand" aria-label="Marcos Vinicius"><svg viewBox="0 0 72 34" width="62" aria-hidden="true"><path d="M0 32 15 2h7l5 17L39 2h8l6 21L63 2h9L57 32h-9L42 13 29 32h-7l-5-17-8 17Z" fill="currentColor"/></svg></a>';
const github = 'https://github.com/srvini6785';
const email = 'contato@nlyny.is-a.dev';
const nav = { index:'home', projetos:'work', sistemas:'systems', sobre:'about', contato:'contact' };
const eyebrow = value => `<p class="eyebrow">${value}</p>`;
const route = p => '/cases/' + p.id + '.html';
const tags = p => `<ul class="stack">${p.stack.map(v => `<li>${v}</li>`).join('')}</ul>`;
const cta = (url, value) => `<a class="action" href="${url}">${icon('grid')}${value}</a>`;

export function metadata(page, lang) {
  const d = strings(lang), p = getProjectById(page);
  return {
    title: page === 'index' ? 'Marcos Vinicius — ' + d.role : (p ? local(p.name,lang) : d[nav[page]] || 'SVR') + ' — Marcos Vinicius',
    description: p ? local(p.tagline,lang) : ({ sobre:d.bio, contato:d.invitation, svr:d.svr }[page] || d.intro),
  };
}

function header(d, page, lang) {
  const active = getProjectById(page) ? 'projetos' : page;
  return `<a href="#conteudo" class="skip">${d.skip}</a>
    <header class="mast"><div class="mast-inner">
      ${brand}
      <nav id="menu">${Object.entries(nav).map(([p,k]) =>
        `<a href="${p === 'index' ? '/' : '/'+p+'.html'}" ${active === p ? 'aria-current="page"' : ''}>${d[k]}</a>`).join('')}</nav>
      <div class="controls">
        <button type="button" data-theme-toggle aria-label="${d.theme}" title="${d.theme}">${icon('sun')}${icon('moon')}</button>
        <div class="language"><button data-locale-toggle aria-label="${d.lang}" aria-expanded="false" aria-controls="languages">${icon('globe')}${lang.slice(0,2).toUpperCase()}${icon('chevron')}</button>
          <div id="languages" hidden>${Object.entries(languages).map(([code,name])=>`<button lang="${code}" data-lang="${code}" aria-pressed="${code===lang}">${name}</button>`).join('')}</div>
        </div>
        <button class="hamburger" aria-label="${d.menu}" aria-controls="menu" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div><div class="progress"></div></header>`;
}

function sculpture(d, pose) {
  return `<div class="anchor" data-pose="${pose}"><img class="poster" src="/art/matter.webp" alt="" width="920" height="920">
    <button class="rotate" aria-label="${d.rotate}" title="${d.rotate}"></button></div>`;
}
function hero(d) {
  return `<section class="chapter hero" id="inicio">
    <div class="intro">
      ${eyebrow(d.role)}
      <h1><span><b>Marcos</b></span> <span><b>Vinicius<span class="period">.</span></b></span></h1>
      <p class="lead">${d.intro}</p>
      ${cta('#projetos', d.show)}
    </div>
    ${sculpture(d,'identity')}
    <div class="hud">
      <a href="#projetos" class="scroll-hint">${icon('mouse')}${d.explore}</a>
      <div class="sound-tools">
        <button type="button" class="motion" aria-label="${d.pause}" title="${d.pause}">${icon('pause')}${icon('play')}</button>
        <button type="button" class="sound" aria-pressed="false"><i class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></i><span>${d.soundOff}</span></button>
      </div>
    </div>
  </section>`;
}
function featured(d,pick) {
  return `<section class="chapter flip" id="projetos">${sculpture(d,'work')}
    <div class="copy"><h2 class="eyebrow">${d.selected}</h2>
      <div class="selection">${getFeaturedProjects().map((p,i)=>`
        <article class="choice">
          <h3><button aria-expanded="${i===0}" data-index="${i}" aria-controls="${p.id}">${pick(p.name)}<i aria-hidden="true"></i></button></h3>
          <div id="${p.id}" ${i ? 'hidden':''}>
            <small>${pick(CATEGORY_LABELS[p.category])} &nbsp; / &nbsp; ${pick(STAGE_LABELS[p.stage])} &nbsp; / &nbsp; ${p.year}</small>
            <p>${pick(p.tagline)}</p>${tags(p)}
            <a class="line-link" href="${route(p)}">${d.read}</a>
          </div>
        </article>`).join('')}</div>
      ${cta('/projetos.html',d.allWork)}
    </div></section>`;
}
function capabilities(d) {
  return `<section class="chapter" id="sistemas">
    <div class="copy">${eyebrow(d.engineering)}<h2>${d.systems}</h2>
      <div class="services">${[[d.web,0],[d.desktop,3],[d.api,2]].map(([title,i])=>`<a href="${route(projects[i])}"><strong>${title}</strong><small>${projects[i].stack.slice(0,3).join(' · ')}</small></a>`).join('')}</div>
      <a class="line-link" href="/sistemas.html">${d.software}</a>
    </div>${sculpture(d,'systems')}</section>`;
}
function about(d) {
  return `<section class="chapter flip" id="sobre">${sculpture(d,'about')}
    <div class="copy">${eyebrow(d.about)}<h2>Marcos<br>Vinicius</h2><p>${d.bio}</p>
      <div class="inline-links"><a class="line-link" href="/sobre.html">${d.learn}</a><a class="line-link" href="/svr.html">SVR</a></div>
    </div></section>`;
}
function connect(d, full = false) {
  const heading = full ? 'h1' : 'h2';
  return `<section class="chapter contact" id="contato">
    <div class="copy">${eyebrow(d.contact)}<${heading}>${d.discuss}</${heading}><p>${d.invitation}</p>
      <div class="addresses"><div><a href="mailto:${email}">${email}</a><button data-copy="${email}" aria-label="${d.copy} e-mail">${icon('copy')}</button></div>
      <div><a href="${github}" rel="noopener noreferrer" target="_blank">GitHub</a></div>
      <div><a href="https://discord.com/users/1391275957121192037" target="_blank" rel="noopener noreferrer">Discord · @nlyny</a><button data-copy="nlyny" aria-label="${d.copy} Discord">${icon('copy')}</button></div></div>
    </div>${sculpture(d,'contact')}</section>`;
}
function archive(d,pick) {
  const categories = ['all',...new Set(projects.map(p=>p.category))];
  return `<section class="archive"><h1>${d.work}</h1>
    <div class="filters">${categories.map(c=>`<button data-filter="${c}" aria-pressed="${c==='all'}">${c==='all'?d.all:pick(CATEGORY_LABELS[c])}</button>`).join('')}</div>
    <div aria-live="polite" class="archive-items">${projects.map((p,i)=>`<a class="record" href="${route(p)}" data-category="${p.category}">
       <figure class="print variant-${i}"><img src="/art/matter.webp" alt="" width="920" height="920"><figcaption>${d.art}</figcaption></figure>
       <div><small>${pick(CATEGORY_LABELS[p.category])} &nbsp; / &nbsp; ${pick(STAGE_LABELS[p.stage])} &nbsp; / &nbsp; ${p.year}</small>
       <h2>${pick(p.name)}</h2><p>${pick(p.tagline)}</p>${tags(p)}<span class="line-link">${d.read}</span></div>
    </a>`).join('')}</div></section>`;
}
function caseStudy(d,pick,p) {
  const index = projects.indexOf(p), next=projects[(index+1)%projects.length];
  return `<article>
    <section class="chapter case"><div class="copy">${eyebrow(pick(CATEGORY_LABELS[p.category])+' / '+p.year)}
      <h1>${pick(p.name)}</h1><p>${pick(p.tagline)}</p><small>${pick(STAGE_LABELS[p.stage])}</small>${tags(p)}
      <a class="line-link" href="#context">${d.context}</a></div>${sculpture(d,'project-'+index)}</section>
    <div class="details" id="context">
      ${['context','problem','solution','contribution','decisions'].map(k => row(d[k],k==='decisions'?p.decisions.map(pick).join(' '):pick(p[k]))).join('')}
      ${row(d.software, p.stack.join(' · '))}
      <div class="end-links"><a href="/projetos.html">${d.allWork}</a><a href="${route(next)}"><small>${d.next}</small>${pick(next.name)}</a></div>
    </div></article>`;
}
function row(name,value) {
  return `<section class="row"><h2>${name}</h2><p>${value}</p></section>`;
}
function inside(page,d,pick) {
  if(page==='projetos') return archive(d,pick);
  if(page==='contato') return connect(d,true);
  const p = getProjectById(page);
  if(p) return caseStudy(d,pick,p);
  const systems = page==='sistemas', svr=page==='svr';
  const sections = systems ?
    projects.map(p=>row(`<a href="${route(p)}">${pick(p.name)}</a>`,pick(p.solution) + '<br><small>'+p.stack.join(' · ')+'</small>')).join('') +
    row(d.code,'JavaScript · TypeScript · HTML · CSS · Python · Java · PHP · C# · C++ · C · SQL · Go · Kotlin · Swift · Rust · Ruby · Lua · Bash')+
    row(d.tools,'Git · GitHub · VS Code · Vite · GSAP · Node.js · Express · Figma · Cloudflare') + row(d.community,d.history) :
    row(d.craft,d.approach)+(svr?'':row('<a href="/svr.html">SVR</a>',d.svr) + row(d.community,d.history));
  return `<section class="chapter"><div class="copy">${eyebrow(svr?d.initiative:systems?d.systems:d.about)}
    <h1>${svr?'SVR':systems?d.software:'Marcos Vinicius'}</h1>
    <p>${systems?d.intro:svr?d.svr:d.bio}</p><a class="line-link" href="#details">${systems?d.work:d.craft}</a></div>
    ${sculpture(d,systems?'systems':svr?'contact':'about')}</section>
    <div class="details" id="details">${sections}<div class="end-links">${cta('/projetos.html',d.show)}<a href="/contato.html">${d.discuss}</a></div></div>`;
}
export function render(page,lang) {
  const d = strings(lang), pick = obj => local(obj,lang);
  const body = page==='index' ? hero(d)+featured(d,pick)+capabilities(d)+about(d)+connect(d) : inside(page,d,pick);
  return `${header(d,page,lang)}<main id="conteudo">${body}</main>
    <footer><span>© ${new Date().getFullYear()} Marcos Vinicius</span><a href="${github}" target="_blank" rel="noopener noreferrer">GitHub</a><a href="#conteudo">${d.top}</a></footer>`;
}
