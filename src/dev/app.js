import {metadata, render} from './pages.js';
import {languages as locales, strings} from '../../assets/js/i18n.js';
import {languages} from '../data/languages.js';
import {watchProfile} from '../js/profile.js';

const $ = selector => document.querySelector(selector);
const page = document.body.dataset.page;
let locale = 'pt-BR';
try {
  const saved = localStorage.getItem('mv-lang');
  if (Object.hasOwn(locales,saved)) locale=saved;
} catch {}
const requested = new URL(location.href).searchParams.get('lang');
if(Object.hasOwn(locales,requested)) locale=requested;
if(locale !== 'pt-BR'){
  document.documentElement.lang=locale;
  $('#site').innerHTML=render(page,locale);
  const {title,description}=metadata(page,locale);
  document.title=title;
  $('meta[name=description]').content=description;
}
const t=strings(locale);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(pointer:fine)');
$('select').addEventListener('change',e=>{
  const choice=e.target.value;
  const url=new URL(location.href);
  try {
    localStorage.setItem('mv-lang',choice);
    url.searchParams.delete('lang');
  } catch { url.searchParams.set('lang',choice); }
  if(url.href===location.href) location.reload();
  else location.replace(url);
});
const menu=$('.menu'),nav=$('nav');
function openMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) openMenu(false);});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){openMenu(false);menu.focus();}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header')) openMenu(false);});

const sections=[...document.querySelectorAll('main section[id]')];
function updateNav(){
  const id=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2
    ? sections.at(-1)?.id : sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.35).at(-1)?.id;
  for(const link of nav.querySelectorAll('a')){
    if(link.pathname === '/dev' && (link.hash ? link.hash === '#'+id : !id || id === 'inicio'))
      link.setAttribute('aria-current',link.hash ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  }
}
if(sections.length){
  let frame=0;
  addEventListener('scroll',()=>{
    if(!frame) frame=requestAnimationFrame(()=>{frame=0;updateNav();});
  },{passive:true});
  updateNav();
}
if('IntersectionObserver' in window){
  const once=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting) continue;
      once.unobserve(target);
      target.classList.add('seen');
      if(reduced.matches) continue;
      const counts=[...target.querySelectorAll('[data-count]')];
      if(!counts.length) continue;
      const start=performance.now();
      function count(now){
        const f=Math.min(1,Math.max(0,(now-start)/850));
        for (const el of counts) el.textContent=Math.round(Number(el.dataset.count)*(1-(1-f)**3));
        if(f<1) requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    }
  });
  document.querySelectorAll('.block-section,.stats').forEach(s=>once.observe(s));
}

const hero=$('.hero');
hero?.addEventListener('pointermove',e=>{
  if(reduced.matches || !fine.matches) return;
  const rect=hero.getBoundingClientRect();
  hero.style.setProperty('--dx',((e.clientX-rect.left)/rect.width-.5)*22+'px');
  hero.style.setProperty('--dy',((e.clientY-rect.top)/rect.height-.5)*17+'px');
});
hero?.addEventListener('pointerleave',()=>{hero.style.removeProperty('--dx');hero.style.removeProperty('--dy');});

for(const el of document.querySelectorAll('.mock,.tiles button')){
  const preview=el.querySelector('img');
  el.addEventListener('pointermove',e=>{
    if(reduced.matches || !fine.matches) return;
    const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(preview) preview.style.transform=`rotateY(${(x-.5)*9}deg) rotateX(${(.5-y)*9}deg) scale(1.04)`;
    else {
      el.style.setProperty('--ry',(x-.5)*28+'deg');
      el.style.setProperty('--rx',(.5-y)*28+'deg');
      el.style.setProperty('--shine',`${x*100}% ${y*100}%`);
    }
  });
  el.addEventListener('pointerleave',()=>{
    preview?.style.removeProperty('transform');
    for(const name of ['--ry','--rx','--shine']) el.style.removeProperty(name);
  });
}
const stage=$('.stage');
if(stage){
  const buttons=[...document.querySelectorAll('[data-lang]')];
  let chosen=0,scene,loading=false,visible=false;
  const select=i=>{
    chosen=i;
    const [name,,ext,source]=languages[i];
    for(const el of buttons) el.setAttribute('aria-pressed',String(el===buttons[i]));
    $('.readout strong').textContent=name;
    $('.terminal span').textContent='main.'+ext;
    $('.terminal pre').textContent=source;
    scene?.select(languages[i]);
  };
  select(0);
  buttons.forEach((el,i)=>{
    for(const event of ['focus','click','pointerenter']) el.addEventListener(event,()=>{if(i!==chosen)select(i);});
    el.addEventListener('keydown',e=>{
      const offset=({ArrowRight:1,ArrowLeft:-1,ArrowUp:-5,ArrowDown:5})[e.key];
      if(offset){e.preventDefault();buttons[(i+offset+buttons.length)%buttons.length].focus();}
    });
  });
  async function toggle(){
    const active=visible && !reduced.matches && !document.hidden;
    if(!active || scene || loading){
      scene?.visible(active,reduced.matches);
      return;
    }
    loading=true;
    try {
      const {terminal}=await import('./scene.js');
      scene=await terminal(stage,languages[chosen],t);
      scene.select(languages[chosen]);
      toggle();
    }catch{stage.classList.remove('rendering');}
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;toggle();}).observe(stage);
    reduced.addEventListener('change',toggle);
    document.addEventListener('visibilitychange',toggle);
  }
}
const mail=$('[data-email]');
if(mail){
  const email=['itsnlyny','gmail.com'].join('@');
  mail.href='mailto:'+email;
  mail.querySelector('span').textContent=email;
  mail.hidden=false;
  watchProfile($('.profile'),t);
}
