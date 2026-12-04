import { languages, strings } from '../../assets/js/i18n.js';
import { render, metadata } from './pages.js';
import { bindUI, sync } from './ui.js';

const root = document.documentElement, site = document.querySelector('#site');
const page = document.body.dataset.page, reduce = matchMedia('(prefers-reduced-motion: reduce)');
let locale = 'pt-BR', paused = reduce.matches, scene, motion, generation = 0;
try {
  const saved = localStorage.getItem('mv-lang');
  if (Object.hasOwn(languages,saved)) locale = saved;
  paused ||= localStorage.getItem('mv-pause') === 'true';
} catch {}
function remember(key,value) {
  try { localStorage.setItem(key,value); } catch {}
}
function refreshLanguage() {
  root.lang = locale;
  site.innerHTML = render(page,locale);
  const meta = metadata(page,locale);
  document.title = meta.title;
  document.querySelector('meta[name=description]').content = meta.description;
}
async function animate() {
  const id = ++generation;
  motion?.destroy();
  motion = null;
  scene?.pause(paused);
  root.classList.toggle('paused',paused);
  sync(strings(locale));
  if (paused) return;
  if (!scene && document.querySelector('.anchor')) {
    import('./scene.js').then(({initScene})=>{
      if (generation!==id) return;
      scene = initScene(document.querySelector('#matter'));
      if(!scene) root.classList.add('no-gl');
    }).catch(err=>{root.classList.add('no-gl'); console.warn('3D unavailable',err)});
  }
  const {initMotion}=await import('./motion.js');
  if (generation===id) motion=initMotion();
}
if(locale!=='pt-BR') refreshLanguage();
bindUI({
  labels:()=>strings(locale),
  changeLanguage(next) {
    locale=next;remember('mv-lang',locale);
    motion?.destroy();motion=null;
    refreshLanguage();
    scene?.measure();
    animate();
    document.querySelector('[data-locale-toggle]').focus({preventScroll:true});
  },
  pause() { paused=!paused;remember('mv-pause',String(paused));animate() },
  refresh() { motion?.refresh();scene?.measure() },
});
reduce.addEventListener('change',e=>{paused=e.matches;animate()});
window.addEventListener('pagehide',e=>{
  if(!e.persisted){generation++;scene?.dispose();motion?.destroy()}
});
animate();
