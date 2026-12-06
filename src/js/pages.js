import {header, footer} from './layout.js';
import {projectList} from '../dev/projects.js';
import { languages, strings } from '../../assets/js/i18n.js';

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
const eyebrow = value => `<p class="eyebrow">${value}</p>`;
const tags = p => `<ul class="stack">${p.stack.map(v => `<li>${v}</li>`).join('')}</ul>`;
const cta = (url, value) => `<a class="action" href="${url}">${icon('grid')}${value}</a>`;

function itemsFor(lang) {
  return projectList(Object.keys(languages).indexOf(lang));
}
function caseFor(page, items) {
  return items.find(item => item.path.split('/').at(-1) === page);
}
export function metadata(page, lang) {
  const item = caseFor(page, itemsFor(lang)), d = strings(lang);
  return { title: (item ? item.name : page === 'index' ? d.role : d.about) + ' — Marcos Vinicius',
    description: item?.work || (page === 'sobre' ? d.bio : d.intro) };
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
      ${cta('/dev#projetos', d.show)}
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
function featured(d,items) {
  return `<section class="chapter flip" id="projetos">${sculpture(d,'work')}
    <div class="copy"><h2 class="eyebrow">${d.selected}</h2>
      <div class="selection">${['svr','occds','kage-bot'].map(id => items.find(p => p.id === id)).map((p,i)=>`
        <article class="choice">
          <h3><button aria-expanded="${i===0}" data-index="${i}" aria-controls="${p.id}">${p.name}<i aria-hidden="true"></i></button></h3>
          <div id="${p.id}" ${i ? 'hidden':''}>
            <a class="line-link" href="/dev#${p.id}">${p.teaser}</a>
          </div>
        </article>`).join('')}</div>
      ${cta('/dev#projetos', d.allWork)}
    </div></section>`;
}
function capabilities(d) {
  return `<section class="chapter" id="sistemas">
    <div class="copy">${eyebrow(d.engineering)}<h2>${d.systems}</h2>
      <a class="line-link" href="/dev#linguagens">${d.software}</a>
    </div>${sculpture(d,'systems')}</section>`;
}
function about(d) {
  return `<section class="chapter flip" id="sobre">${sculpture(d,'about')}
    <div class="copy">${eyebrow(d.about)}<h2>Marcos<br>Vinicius</h2>
      <div class="inline-links"><a class="line-link" href="/sobre">${d.learn}</a><a class="line-link" href="/svr">SVR</a></div>
    </div></section>`;
}
function connect(d) {
  return `<section class="chapter contact" id="contato">
    <div class="copy">${eyebrow(d.contact)}<h2>${d.discuss}</h2><p>${d.invitation}</p>
      <a class="line-link" href="/dev#contato">${d.contact}</a>
    </div>${sculpture(d,'contact')}</section>`;
}
function row(name,value) {
  return `<section class="row"><h2>${name}</h2><p>${value}</p></section>`;
}
function devCase(item,d) {
  const mark = item.id === 'svr' ? 'SVR MOD · SVR Creat · SVR Pulse' : item.stack.join(' · ');
  const url = item.url ? '<a class="line-link" href="'+item.url+'" target="_blank" rel="noopener noreferrer">'+(item.id==='svr'?d.svrPreview:'GitHub')+'</a>' : '';
  return [
    '<article><section class="chapter case"><div class="copy">',
    eyebrow(d.work),'<h1>'+item.name+'</h1>',
    '<small>'+d[item.stage]+'</small>',tags(item),
    '<a class="line-link" href="#context">'+d.context+'</a></div>',
    sculpture(d,'systems'),'</section><div class="details" id="context">',
    row(d.context,item.problem),
    row(d.contribution,item.work),
    row(d.solution,item.detail),
    row(item.id==='svr'?d.svrProduct:d.software,mark||d.pending),
    '<div class="end-links"><a href="/dev#'+item.id+'">'+d.allWork+' · Dev</a>'+url+'</div></div></article>',
  ].join('');
}
function inside(page,d,items) {
  const item=caseFor(page,items);
  if(item) return devCase(item,d);
  return `<section class="chapter"><div class="copy">${eyebrow(d.about)}
    <h1>Marcos Vinicius</h1><p>${d.bio}</p><a class="line-link" href="/dev#comunidades">${d.community}</a></div>
    ${sculpture(d,'about')}</section><div class="details">${row(d.engineering,d.bioApproach)}${row(d.contribution,d.bioDirection)}</div>`;
}
export function render(page,lang) {
  const d = strings(lang), items = itemsFor(lang);
  const body = page==='index' ? hero(d)+featured(d,items)+capabilities(d)+about(d)+connect(d) : inside(page,d,items);
  return `${header(d,page,lang,brand,icon)}<main id="conteudo">${body}</main>
    ${footer(d,page,brand)}`;
}
