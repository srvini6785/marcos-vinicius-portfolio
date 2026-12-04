import { createMotion } from './motion.js';
import { DigitalMatterScene } from './scene.js';
import { initTheme, initNav, initCursor, initMagnetic, initProjectFilter, initCopyDiscord, initContactForm, initYear, initScrollProgress } from './ui.js';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const I18N = window.I18N;

function t(key) {
  if (!I18N) return key;
  const v = I18N.t(key);
  return v || key;
}

function getLang() {
  return I18N ? I18N.getLocale() : 'pt';
}

function pick(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  const lang = getLang();
  return obj[lang] || obj.pt || obj.en || Object.values(obj)[0] || '';
}

async function initScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return null;
  try {
    const scene = new DigitalMatterScene(canvas);
    return scene;
  } catch (e) {
    console.warn('[scene] init failed, falling back to static hero', e);
    canvas.style.display = 'none';
    document.documentElement.classList.add('no-webgl');
    return null;
  }
}

async function initProjects() {
  const grid = document.querySelector('[data-projects-grid]');
  const featuredGrid = document.querySelector('[data-featured-grid]');
  if (!grid && !featuredGrid) return;

  let mod;
  try { mod = await import('../data/projects.js'); } catch (e) { console.error('[projects]', e); return; }
  const { projects, STAGE_LABELS, CATEGORY_LABELS } = mod;

  const stageLabel = (s) => {
    const m = STAGE_LABELS[s];
    return m ? pick(m) : s;
  };
  const catLabel = (c) => {
    const m = CATEGORY_LABELS[c];
    return m ? pick(m) : c;
  };

  function card(p, index) {
    const num = String(index + 1).padStart(2, '0');
    const tags = (p.stack || []).slice(0, 4).map((s) => `<span class="tag">${s}</span>`).join('');
    return `
      <article class="project-card" data-reveal data-category="${p.category}">
        <a class="project-card-link" href="case.html?id=${encodeURIComponent(p.id)}" aria-label="${pick(p.name)} — ${t('viewCase') || 'Ver case'}">
          <div class="project-card-media">
            <div class="project-card-media-inner">
              <span class="project-index">${num}</span>
              <div class="project-visual" data-project-visual="${p.id}">
                ${projectVisual(p.id)}
              </div>
            </div>
          </div>
          <div class="project-card-body">
            <div class="project-card-meta">
              <span class="project-cat">${catLabel(p.category)}</span>
              <span class="project-stage project-stage--${p.stage}">${stageLabel(p.stage)}</span>
            </div>
            <h3 class="project-card-title">${pick(p.name)}</h3>
            <p class="project-card-desc">${pick(p.tagline)}</p>
            <div class="project-card-tags">${tags}</div>
            <span class="project-card-cta">
              <span>${t('viewCase') || 'Ver case'}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </span>
          </div>
        </a>
      </article>`;
  }

  function projectVisual(id) {
    const visuals = {
      'occds': `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OCCDS visual"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7fb4ff" stop-opacity="0.35"/><stop offset="100%" stop-color="#c9ced8" stop-opacity="0.05"/></linearGradient></defs><rect width="600" height="400" fill="#0d1018"/><g stroke="url(#g1)" fill="none"><rect x="40" y="40" width="520" height="320" rx="2"/><rect x="70" y="80" width="200" height="120" rx="2"/><rect x="300" y="80" width="230" height="50" rx="2"/><rect x="300" y="150" width="230" height="50" rx="2"/><rect x="70" y="230" width="460" height="100" rx="2"/><line x1="70" y1="260" x2="530" y2="260"/><line x1="70" y1="290" x2="530" y2="290"/></g><g fill="#7fb4ff"><circle cx="85" cy="245" r="3" opacity="0.9"/><circle cx="85" cy="275" r="3" opacity="0.5"/><circle cx="85" cy="305" r="3" opacity="0.5"/></g><text x="300" y="205" text-anchor="middle" fill="#e7e9ee" font-family="monospace" font-size="13" opacity="0.5">OCCDS / WORKFLOW</text></svg>`,
      'bot-discord': `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bot Discord visual"><rect width="600" height="400" fill="#0d1018"/><g fill="none" stroke="#7fb4ff" stroke-opacity="0.35"><rect x="60" y="60" width="480" height="280" rx="2"/><line x1="180" y1="60" x2="180" y2="340"/><line x1="60" y1="120" x2="180" y2="120"/><line x1="60" y1="170" x2="180" y2="170"/></g><g fill="#7fb4ff" fill-opacity="0.15" stroke="#7fb4ff" stroke-opacity="0.4"><rect x="210" y="90" width="200" height="36" rx="2"/><rect x="310" y="145" width="200" height="36" rx="2"/><rect x="210" y="200" width="160" height="36" rx="2"/></g><circle cx="120" cy="90" r="18" fill="none" stroke="#c9ced8" stroke-opacity="0.3"/><text x="350" y="300" text-anchor="middle" fill="#e7e9ee" font-family="monospace" font-size="13" opacity="0.5">BOT / MODERATION</text></svg>`,
      'woocommerce-raffle': `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="WooCommerce Raffle visual"><rect width="600" height="400" fill="#0d1018"/><g stroke="#7fb4ff" stroke-opacity="0.3" fill="none"><rect x="60" y="70" width="480" height="260" rx="2"/><line x1="60" y1="120" x2="540" y2="120"/><circle cx="300" cy="230" r="70"/><circle cx="300" cy="230" r="45"/><path d="M300 160 L300 230 L355 260"/></g><g fill="#c9ced8" fill-opacity="0.08" stroke="#c9ced8" stroke-opacity="0.25"><rect x="90" y="85" width="90" height="20" rx="2"/><rect x="200" y="85" width="90" height="20" rx="2"/></g><text x="300" y="360" text-anchor="middle" fill="#e7e9ee" font-family="monospace" font-size="13" opacity="0.5">WOO / RAFFLE FLOW</text></svg>`,
      'android-tool': `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Android Tool visual"><rect width="600" height="400" fill="#0d1018"/><g stroke="#7fb4ff" stroke-opacity="0.35" fill="none"><rect x="220" y="40" width="160" height="320" rx="18"/><rect x="235" y="70" width="130" height="240" rx="2"/><circle cx="300" cy="335" r="12"/></g><g stroke="#c9ced8" stroke-opacity="0.25" fill="none"><line x1="255" y1="110" x2="345" y2="110"/><line x1="255" y1="150" x2="345" y2="150"/><line x1="255" y1="190" x2="325" y2="190"/><rect x="255" y="230" width="90" height="28" rx="2" stroke="#7fb4ff" stroke-opacity="0.5"/></g><text x="300" y="385" text-anchor="middle" fill="#e7e9ee" font-family="monospace" font-size="13" opacity="0.5">ANDROID / UTILITY</text></svg>`,
    };
    return visuals[id] || `<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg"><rect width="600" height="400" fill="#0d1018"/><rect x="40" y="40" width="520" height="320" fill="none" stroke="#7fb4ff" stroke-opacity="0.2"/></svg>`;
  }

  if (featuredGrid) {
    const featured = projects.filter((p) => p.featured);
    featuredGrid.innerHTML = featured.map((p, i) => card(p, i)).join('');
  }
  if (grid) {
    grid.innerHTML = projects.map((p, i) => card(p, i)).join('');
  }
}

async function initCasePage() {
  const main = document.querySelector('[data-case-root]');
  if (!main) return;
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  let mod;
  try { mod = await import('../data/projects.js'); } catch (e) { return; }
  const { projects, STAGE_LABELS, CATEGORY_LABELS } = mod;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    main.innerHTML = `<section class="section case-not-found"><div class="container"><p class="eyebrow">Case</p><h1 class="page-title">Case não encontrado</h1><p class="lead">O projeto solicitado não existe. <a href="projetos.html">Voltar para projetos</a>.</p></div></section>`;
    return;
  }

  const stageLabel = (s) => { const m = STAGE_LABELS[s]; return m ? pick(m) : s; };
  const catLabel = (c) => { const m = CATEGORY_LABELS[c]; return m ? pick(m) : c; };
  document.title = `${pick(project.name)} — Marcos Vinicius`;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', pick(project.tagline));

  const setText = (sel, val) => { const el = main.querySelector(sel); if (el) el.textContent = val; };
  const setHTML = (sel, val) => { const el = main.querySelector(sel); if (el) el.innerHTML = val; };

  setText('[data-case-name]', pick(project.name));
  setText('[data-case-tagline]', pick(project.tagline));
  setText('[data-case-stage]', stageLabel(project.stage));
  setText('[data-case-category]', catLabel(project.category));
  setText('[data-case-overview]', pick(project.overview));
  setText('[data-case-problem]', pick(project.problem));
  setText('[data-case-solution]', pick(project.solution));

  const featList = main.querySelector('[data-case-features]');
  if (featList) featList.innerHTML = (project.features || []).map((f) => `<li>${pick(f)}</li>`).join('');
  const decList = main.querySelector('[data-case-decisions]');
  if (decList) decList.innerHTML = (project.decisions || []).map((d) => `<li>${pick(d)}</li>`).join('');
  const stackWrap = main.querySelector('[data-case-stack]');
  if (stackWrap) stackWrap.innerHTML = (project.stack || []).map((s) => `<span class="tag">${s}</span>`).join('');
  const learnWrap = main.querySelector('[data-case-learned]');
  if (learnWrap) learnWrap.innerHTML = (project.learned || []).map((l) => `<li>${pick(l)}</li>`).join('');

  const linksWrap = main.querySelector('[data-case-links]');
  if (linksWrap) {
    const { github, demo } = project.links || {};
    const parts = [];
    if (github) parts.push(`<a class="btn btn-primary" href="${github}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    if (demo) parts.push(`<a class="btn btn-ghost" href="${demo}" target="_blank" rel="noopener noreferrer">Demo</a>`);
    if (!parts.length) parts.push(`<span class="muted-note">Links privados ou indisponíveis publicamente.</span>`);
    linksWrap.innerHTML = parts.join('');
  }

  // prev/next
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const nav = main.querySelector('[data-case-nav]');
  if (nav) {
    nav.innerHTML = `
      <div>${prev ? `<a class="case-nav-link" href="case.html?id=${prev.id}"><span class="case-nav-dir">← Anterior</span><span class="case-nav-name">${pick(prev.name)}</span></a>` : ''}</div>
      <div style="text-align:right">${next ? `<a class="case-nav-link" href="case.html?id=${next.id}"><span class="case-nav-dir">Próximo →</span><span class="case-nav-name">${pick(next.name)}</span></a>` : ''}</div>
    `;
  }
}

function initI18nBindings() {
  if (!I18N) return;
  I18N.init();

  document.querySelectorAll('[data-lang-select]').forEach((sel) => {
    const wrap = sel.closest('[data-lang-switch]');
    const btn = wrap ? wrap.querySelector('[data-lang-toggle]') : null;
    const menu = wrap ? wrap.querySelector('[data-lang-menu]') : null;
    const options = menu ? Array.from(menu.querySelectorAll('[data-lang]')) : [];
    const sync = (locale) => {
      if (btn) btn.querySelector('[data-lang-current]').textContent = String(locale).toUpper();
      options.forEach((o) => o.setAttribute('aria-selected', o.dataset.lang === locale ? 'true' : 'false'));
    };
    sync(I18N.getLocale());
    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = menu.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      options.forEach((o) => o.addEventListener('click', () => {
        I18N.setLocale(o.dataset.lang);
      }));
      document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) { menu.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
      });
    }
  });

  // simple select fallback
  document.querySelectorAll('select[data-lang-select]').forEach((sel) => {
    sel.value = I18N.getLocale();
    sel.addEventListener('change', () => I18N.setLocale(sel.value));
  });
}

function initHeroVisualText() {
  const el = document.querySelector('[data-hero-title]');
  if (!el) return;
  // keep text accessible; split handled by motion
}

async function boot() {
  initTheme();
  initNav();
  initCursor();
  initMagnetic();
  initCopyDiscord();
  initContactForm();
  initYear();
  initScrollProgress();
  initI18nBindings();

  const motion = createMotion({ prefersReduced });
  const scene = await initScene();

  await initProjects();
  await initCasePage();
  initProjectFilter();

  // hero
  motion.splitWords('[data-hero-title]');
  motion.animateSplitWords('[data-hero-title]', { delay: 0.35 });
  motion.heroEntrance();
  const canvasWrap = document.querySelector('.hero-canvas-wrap');
  motion.bindHeroScroll(canvasWrap);

  motion.sectionHeaders();
  motion.revealDefaults();
  motion.counters();
  motion.parallaxImages();

  // connect scene to scroll
  if (scene && !prefersReduced) {
    const { gsap, ScrollTrigger } = motion;
    ScrollTrigger.create({
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => scene.setScrollProgress(self.progress * 0.25),
    });
    const chapters = document.querySelectorAll('[data-scene-chapter]');
    chapters.forEach((ch) => {
      const chapter = ch.dataset.sceneChapter;
      ScrollTrigger.create({
        trigger: ch,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: () => scene.setChapter(chapter),
        onEnterBack: () => scene.setChapter(chapter),
      });
    });

    // project hover drives scene accent
    document.querySelectorAll('.project-card').forEach((card, i) => {
      card.addEventListener('mouseenter', () => scene.setAccent(i));
      card.addEventListener('mouseleave', () => scene.setAccent(0));
    });
  }

  // refresh after fonts/images settle
  window.addEventListener('load', () => { motion.refresh(); if (scene) scene.onResize(); });
  setTimeout(() => motion.refresh(), 500);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
