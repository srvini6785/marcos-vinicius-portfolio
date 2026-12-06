import {header, footer, github} from '../js/layout.js';
import {languages as locales, strings} from '../../assets/js/i18n.js';
import {languages, mark} from '../data/languages.js';
import {metrics} from '../data/metrics.js';
import {projectList} from './projects.js';

const icons = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  mail:'M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM3 6l9 7 9-7',
  globe:'M22 12a10 10 0 11-20 0 10 10 0 0120 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  menu:'M3 8h18M3 16h18',chevron:'M6 9l6 6 6-6',
  web:'M3 4h18v16H3zM3 9h18M6 6.5h.5M9 6.5h.5',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  users:'M15 21v-2a5 5 0 00-5-5H7a5 5 0 00-5 5v2M12.5 7a4 4 0 11-8 0 4 4 0 018 0ZM17 4q6 3 0 7M18 15q4 1 4 6',
  github:'M9 21v-3.5C4 19 4 15 2 15m14 6v-3.8c0-1-.4-1.7-1-2.1 3-.3 6-1.5 6-6 0-1.3-.5-2.4-1.3-3.3.1-.5.6-1.9-.2-3.8 0 0-1.1-.3-3.7 1.4a13 13 0 00-7.3 0C6 1.7 4.8 2 4.8 2c-.8 1.9-.3 3.3-.2 3.8C3.8 6.7 3.3 7.8 3.3 9.1c0 4.5 3 5.7 6 6-.6.4-1 1.4-1 2.1',
  external:'M14 4h6v6M20 4l-10 10M10 5H4v15h15v-6',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 118 0v3M12 15v2',
  pause:'M9 5v14M15 5v14', play:'M6 4l13 8-13 8z',
};
export const icon = key => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const logo = `<svg class="brand" viewBox="0 0 81 36" aria-hidden="true"><path fill="currentColor" d="M0 32 15 2h7l5 17L39 2h8l6 21L63 2h9L57 32h-9L42 13 29 32h-7l-5-17-8 17Z"/><path fill="#9865ff" d="M69 24h9v8h-9z"/></svg>`;
const external = 'target="_blank" rel="noopener noreferrer"';
export function metadata(page,lang){
  return {title:'Marcos Vinicius | Full Stack Developer • Software • Automation', description:strings(lang).statement};
}
function hero(t){
  const stats=[[metrics.websites,t.nWebsites,'web'],[metrics.systems,t.nSystems,'layers'],[languages.length,t.nLanguages,'code'],[metrics.years,t.years,'users']];
  return `<section class="hero wrap" id="inicio" aria-labelledby="name">
    <div class="hero-art" aria-hidden="true"><img width="1024" height="1024" fetchpriority="high" src="/art/processor.webp" alt=""></div>
    <div class="intro">
      <p class="eyebrow"><i></i>Full Stack Developer</p>
      <h1 id="name">Marcos <span>Vinicius</span></h1>
      <p class="tagline">Software <b>•</b> Automation</p>
      <p class="statement">${t.statement}</p>
      <div class="actions flex flex-wrap"><a class="btn primary" href="#projetos">${icon('grid')}${t.ctaWork}</a><a class="btn" href="#contato">${icon('mail')}${t.contact}</a></div>
    </div>
  </section>
  <section class="stats wrap grid grid-cols-2 lg:grid-cols-4" aria-label="${t.numbersTitle}">
    ${stats.map(([n,label,key],i)=>`<div><div class="metric flex items-center">${icon(key)}<strong><span data-count="${n}">${n}</span>${i===2?'':'<b>+</b>'}</strong></div><p>${label}${i===3?` <small>· ${t.since}</small>`:''}</p></div>`).join('')}
  </section>`;
}
const heading=(id,title)=>`<div class="section-heading"><span aria-hidden="true">/ ${id}</span><h2>${title}</h2></div>`;
function skills(t){
  return `<section class="block-section wrap" id="linguagens">
    ${heading('01',t.languagesTitle)}<p class="lead">${t.prompt}</p>
    <div class="studio grid">
      <div class="stage">
        <div class="terminal"><span>main.py</span><pre></pre></div>
        <button class="pause" aria-label="${t.pause}" hidden>${icon('pause')}</button>
      </div>
      <div class="matrix">
        <div class="tiles grid grid-cols-5">${languages.map((l,i)=>`<button data-lang="${i}" aria-label="${l[0]} · ${t.lvlAll}" aria-pressed="${i===0}"><span>${mark(l)}</span><small>${l[0]}</small></button>`).join('')}</div>
        <div class="readout flex items-center justify-between" aria-live="polite"><strong>Python</strong><span>${t.lvlAll}</span></div>
      </div>
    </div>
    <p class="lead">${t.tools} · Git · GitHub · VS Code · Vite · GSAP · Node.js · Express · Figma · Cloudflare</p>
  </section>`;
}
function products(t){
  return `<dl class="products">
    <div><dt>${t.founders}</dt><dd>Storm &amp; Vini</dd></div>
    <div><dt>${t.svrImplemented}</dt><dd>${t.website}</dd></div>
    <div><dt>${t.buildingBadge}</dt><dd>SVR MOD</dd></div>
    <div><dt>${t.svrPlanned}</dt><dd>SVR Creat · SVR Pulse</dd></div>
  </dl><div class="phases"><span>${t.svrPhase}</span> ${[t.svrPhaseFoundation,t.svrPhaseStructure,t.svrPhaseAnalysis,t.svrPhaseValidation].join(' / ')}</div>`;
}
function card(p,t){
  const feature=p.id==='svr';
  return `<article class="project ${feature?'featured':''}" id="${p.id}">
    <div class="mock"><img loading="lazy" alt="${t.illustration} · ${p.name}" width="760" height="440" src="/art/${p.art}.svg"></div>
    <div class="project-info">
      <div class="status ${p.stage}">${t[p.stage]}</div>
      <h3>${p.name}</h3>
      <p>${p.problem}</p><p><b>${t.projectContribution}</b> ${p.work}</p>
      ${feature?products(t):''}

      <div class="stack flex flex-wrap"><span>${t.stack}${feature?' · '+t.website:''}</span>${p.stack.length?p.stack.map(s=>`<code>${s}</code>`).join(''):t.pending}</div>
      <div class="links flex flex-wrap"><a href="${p.path}" aria-label="${t.readCase} · ${p.name}">${t.readCase} ${icon('chevron')}</a>${p.url?`<a href="${p.url}" ${external}>${feature?t.svrPreview:'GitHub'} ${icon('external')}</a>`:''}</div>
    </div>
  </article>`;
}
function work(t,items){
  return `<section class="wrap block-section" id="projetos">${heading('02',t.projectsTitle)}
    <div class="projects grid">${items.map(p=>card(p,t)).join('')}
      <aside class="private">${icon('lock')}<h3>${t.private}</h3><p>${t.privateNote}</p></aside>
    </div>
  </section>`;
}
function community(t){
  return `<section class="wrap block-section community" id="comunidades">${heading('03',t.communityTitle)}
    <div><p>${t.communityHistory}</p><p class="note">${t.communityNote}</p></div>
  </section>`;
}
function contact(t){
  return `<section class="wrap block-section" id="contato">${heading('04',t.discuss)}
    <div class="contact grid"><div>
      <a data-email hidden>${icon('mail')}<span>${t.email}</span></a>
      <a href="${github}" ${external}>${icon('github')}github.com/srvini6785 ${icon('external')}</a>
    </div>
    <div class="profile flex items-center">
      <div class="avatar">MV</div>
      <div class="identity"><strong>Discord</strong><span>@nlyny</span><small>${t.unavailable}</small></div>
      <a href="https://discord.com/users/1391275957121192037" class="btn" ${external}>${t.profile}${icon('external')}</a>
    </div></div>
  </section>`;
}
export function render(page,lang){
  const t=strings(lang), items=projectList(Object.keys(locales).indexOf(lang));
  const content=hero(t)+skills(t)+work(t,items)+community(t)+contact(t);
  return header(t,page,lang,logo,icon)+`<main id="main">${content}</main>${footer(t,page,logo)}`;
}
