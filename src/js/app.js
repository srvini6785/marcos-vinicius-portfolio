/**
 * App entry point — página única (ES modules).
 * Inicializa cena 3D, Lenis, GSAP reveals, UI, contadores, tilt, cursor.
 */
import { render } from './pages.js';
import { initScene, getIntersectedLanguage, setLanguageHover } from './scene.js';
import { initMotion } from './motion.js';
import { initUI } from './ui.js';

let locale = 'pt-BR';
let sceneAPI = null;
const site = document.getElementById('site');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Initial render (server already rendered; this is for client nav / lang switch)
function refreshLanguage(lang = locale) {
  locale = lang;
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('lang', lang);
  site.innerHTML = render(document.body.dataset.page || 'index', locale);
  // Re-bind UI + motion after new markup
  initUI();
  initMotion();
  init3D();
}

async function init3D() {
  const canvas = document.getElementById('matter');
  if (!canvas) return;
  sceneAPI = await initScene(canvas);
  // Wire hover on language cards (delegated)
  canvas.addEventListener('mousemove', onCanvasMove);
  canvas.addEventListener('mouseleave', onCanvasLeave);
}

function onCanvasMove(e) {
  if (!sceneAPI) return;
  const langId = getIntersectedLanguage(e.clientX, e.clientY, e.currentTarget);
  setLanguageHover(langId, true);
  // Also update DOM card highlight
  document.querySelectorAll('.lang-card').forEach(card => {
    card.classList.toggle('hovered', card.dataset.lang === langId);
  });
}

function onCanvasLeave() {
  setLanguageHover(null, false);
  document.querySelectorAll('.lang-card').forEach(c => c.classList.remove('hovered'));
}

// Counter animation
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1.8;
      gsap.fromTo(el, { innerText: 0 }, {
        duration,
        innerText: target,
        snap: { innerText: 1 },
        ease: 'power2.out',
        onUpdate() { el.textContent = Math.round(el.innerText) + suffix; },
        onComplete() { el.textContent = target + suffix; },
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
      io.unobserve(el);
    });
  }, { threshold: 0.2 });
  counters.forEach(c => io.observe(c));
}

// 3D tilt on project cards
function initTilt() {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const rx = -y * 8;
      const ry = x * 8;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Custom cursor
function initCursor() {
  if (prefersReduced || window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);
  document.body.classList.add('cursor-on');
  let mx = 0, my = 0, dx = 0, dy = 0;
  function tick() {
    dx += (mx - dx) * 0.25;
    dy += (my - dy) * 0.25;
    dot.style.transform = `translate(${dx}px, ${dy}px)`;
    ring.style.transform = `translate(${dx}px, ${dy}px)`;
    requestAnimationFrame(tick);
  }
  tick();
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  // Enlarge on interactive
  const interactive = 'a, button, .lang-card, .project-card, .contact-card, .action, .filters button';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactive)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactive)) document.body.classList.remove('cursor-hover');
  });
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  // Mark JS enabled for CSS reveals
  document.documentElement.classList.add('js');
  init3D();
  animateCounters();
  initTilt();
  initCursor();
});

// Expose for page navigation (hash links handled by browser; use refreshLanguage for lang switch)
window.__PORTFOLIO__ = { refreshLanguage };
export { refreshLanguage };