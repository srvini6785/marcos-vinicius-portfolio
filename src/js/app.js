import { projects, getFeaturedProjects, getProjectsByCategory, STAGE_LABELS, CATEGORY_LABELS } from '../data/projects.js';

import gsap from 'gsap';

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* â”€â”€ Theme â”€â”€ */
function initTheme() {
  const root = document.documentElement;
  const key = 'mv-theme';
  const saved = localStorage.getItem(key);
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (systemDark ? 'dark' : 'dark'); // default dark, respect saved
  root.setAttribute('data-theme', theme);
  const toggle = $('#theme-toggle');
  const syncLabel = () => {
    if (!toggle) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-pressed', String(isDark));
    const label = isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    const icon = toggle.querySelector('.theme-icon');
    if (icon) icon.textContent = isDark ? 'â˜€' : 'â˜¾';
  };
  syncLabel();
  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(key, next);
    syncLabel();
  });
}

/* â”€â”€ Nav â”€â”€ */
function initNav() {
  const header = $('.site-header');
  const toggle = $('.menu-toggle');
  const nav = $('#primary-nav');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('is-open', !open);
    document.body.classList.toggle('nav-open', !open);
  });
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  }));
  // active link
  const path = location.pathname.replace(/\/$/, '') || '/index.html';
  nav?.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    const normalized = href.replace(/\/$/, '');
    const isHome = (path.endsWith('/index.html') || path === '/' || path.endsWith('/portfolio'));
    const match = (normalized === '/index.html' && isHome) || (normalized !== '/index.html' && path.endsWith(normalized.replace(/^\//, '/')));
    if (match) a.setAttribute('aria-current', 'page');
  });
}

/* â”€â”€ Reveal â”€â”€ */
function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (prefersReduced() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 60}ms`;
    io.observe(el);
  });
}

/* â”€â”€ Smooth scroll (Lenis lazy) â”€â”€ */
async function initLenis() {
  if (prefersReduced()) return;
  try {
    const { default: Lenis } = await import('lenis');
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    // anchor links
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -90 });
      history.pushState(null, '', id);
    }));
  } catch { /* fallback: native smooth scroll */ }
}

/* â”€â”€ Hero word reveal â”€â”€ */
function initHeroReveal() {
  const title = $('.hero-title[data-split]');
  if (!title || prefersReduced()) return;
  const text = title.textContent.trim();
  const words = text.split(/\s+/);
  title.textContent = '';
  words.forEach((w, i) => {
    const wrap = document.createElement('span');
    wrap.className = 'word-wrap';
    const inner = document.createElement('span');
    inner.className = 'word';
    inner.textContent = w;
    inner.style.transitionDelay = `${i * 55}ms`;
    wrap.appendChild(inner);
    title.appendChild(wrap);
    if (i < words.length - 1) title.appendChild(document.createTextNode(' '));
  });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    title.querySelectorAll('.word').forEach((w) => w.classList.add('is-in'));
  }));
}

/* â”€â”€ Counters â”€â”€ */
function initCounters() {
  const counters = $$('[data-count-to]');
  if (!counters.length) return;
  const animate = (el) => {
    const to = parseFloat(el.dataset.countTo || '0');
    const suffix = el.dataset.countSuffix || '';
    const prefix = el.dataset.countPrefix || '';
    const duration = 1400;
    if (prefersReduced()) { el.textContent = prefix + to + suffix; return; }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = Math.round(to * ease);
      el.textContent = prefix + val + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { counters.forEach(animate); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  counters.forEach((c) => io.observe(c));
}

/* â”€â”€ Magnetic buttons â”€â”€ */
function initMagnetic() {
  if (prefersReduced() || window.matchMedia('(pointer: coarse)').matches) return;
  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.18;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

/* â”€â”€ Cursor glow â”€â”€ */
function initCursorGlow() {
  if (prefersReduced() || window.matchMedia('(pointer: coarse)').matches) return;
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; glow.style.opacity = '1'; }, { passive: true });
  window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  function loop() {
    cx += (mx - cx) * 0.08; cy += (my - cy) * 0.08;
    glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* â”€â”€ Projects rendering â”€â”€ */
function locale() { return window.portfolioI18n?.locale || document.documentElement.lang || 'pt-BR'; }
function t(key) { return window.portfolioI18n?.t?.(key) || key; }
function pick(obj) { if (!obj) return ''; if (typeof obj === 'string') return obj; return obj[locale()] || obj['pt-BR'] || Object.values(obj)[0] || ''; }

function projectCard(p) {
  const stage = STAGE_LABELS[p.stage] ? pick(STAGE_LABELS[p.stage]) : p.stage;
  const cat = CATEGORY_LABELS[p.category] ? pick(CATEGORY_LABELS[p.category]) : p.category;
  const tags = (p.stack || []).slice(0, 4).map((s) => `<span class="tag">${s}</span>`).join('');
  return `<article class="project-card" data-reveal>
    <div class="project-card-inner">
      <div class="project-card-top">
        <span class="project-index mono">${p.id.toUpperCase()}</span>
        <span class="badge ${p.stage === 'implemented' ? 'badge-ok' : p.stage === 'in-development' ? 'badge-wip' : 'badge-plan'}">${stage}</span>
      </div>
      <h3 class="project-name">${pick(p.name)}</h3>
      <p class="project-tagline">${pick(p.tagline)}</p>
      <div class="project-tags">${tags}</div>
      <div class="project-card-footer">
        <span class="mono muted">${cat}</span>
        <a class="project-link" href="/cases/${p.id}.html" aria-label="Ver case ${pick(p.name)}">
          <span data-i18n="viewCase">Ver case</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
      </div>
    </div>
  </article>`;
}

function initFeaturedProjects() {
  const container = $('#featured-projects');
  if (!container) return;
  const items = getFeaturedProjects().slice(0, 4);
  container.innerHTML = items.map(projectCard).join('');
}

function initProjectsPage() {
  const grid = $('#projects-grid');
  if (!grid) return;
  const filters = $$('.filter-btn');
  const count = $('#projects-count');
  const render = (cat) => {
    const items = getProjectsByCategory(cat);
    grid.innerHTML = items.map(projectCard).join('');
    if (count) count.textContent = `${items.length} ${items.length === 1 ? 'projeto' : 'projetos'}`;
    initReveal();
  };
  render('all');
  filters.forEach((btn) => btn.addEventListener('click', () => {
    filters.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('is-active');
    btn.setAttribute('aria-pressed', 'true');
    render(btn.dataset.filter || 'all');
  }));
}

/* â”€â”€ Case page â”€â”€ */
function initCasePage() {
  const root = document.body.dataset.case;
  if (!root) return;
  const p = projects.find((x) => x.id === root);
  if (!p) return;
  const set = (sel, val) => { const el = $(sel); if (el) el.innerHTML = val; };
  const setText = (sel, val) => { const el = $(sel); if (el) el.textContent = val; };
  setText('#case-title', pick(p.name));
  setText('#case-tagline', pick(p.tagline));
  setText('#case-stage', STAGE_LABELS[p.stage] ? pick(STAGE_LABELS[p.stage]) : p.stage);
  setText('#case-category', CATEGORY_LABELS[p.category] ? pick(CATEGORY_LABELS[p.category]) : p.category);
  set('#case-context', `<p>${pick(p.context)}</p>`);
  set('#case-problem', `<p>${pick(p.problem)}</p>`);
  set('#case-solution', `<ul class="detail-list">${(p.solution?.[locale()] || p.solution?.['pt-BR'] || []).map((s) => `<li>${s}</li>`).join('')}</ul>`);
  set('#case-stack', (p.stack || []).map((s) => `<span class="tag">${s}</span>`).join(''));
  set('#case-decisions', `<ul class="detail-list">${(p.decisions?.[locale()] || p.decisions?.['pt-BR'] || []).map((s) => `<li>${s}</li>`).join('')}</ul>`);
  set('#case-learned', `<p>${pick(p.learned)}</p>`);
  set('#case-next', `<ul class="detail-list">${(p.next?.[locale()] || p.next?.['pt-BR'] || []).map((s) => `<li>${s}</li>`).join('')}</ul>`);
  const links = $('#case-links');
  if (links) {
    const gh = p.links?.github;
    const demo = p.links?.demo;
    let html = '';
    if (gh) html += `<a class="btn btn-primary magnetic" href="${gh}" target="_blank" rel="noopener noreferrer">GitHub <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg></a>`;
    if (demo) html += `<a class="btn btn-ghost magnetic" href="${demo}" target="_blank" rel="noopener noreferrer">Demo</a>`;
    if (!gh && !demo) html += `<span class="badge badge-plan">${locale().startsWith('pt') ? 'CÃ³digo sob solicitaÃ§Ã£o / privado' : 'Code on request / private'}</span>`;
    links.innerHTML = html;
  }
  // update title
  const name = pick(p.name);
  document.title = `${name} â€” Case | Marcos Vinicius`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', pick(p.tagline));
}

/* â”€â”€ Command palette â”€â”€ */
function initCommandPalette() {
  const overlay = document.createElement('div');
  overlay.className = 'cmdk-overlay';
  overlay.innerHTML = `<div class="cmdk" role="dialog" aria-modal="true" aria-label="NavegaÃ§Ã£o rÃ¡pida">
    <div class="cmdk-head"><input class="cmdk-input" placeholder="Ir para... (projetos, contato, SVR)" autocomplete="off" /><kbd class="mono">Esc</kbd></div>
    <ul class="cmdk-list"></ul>
  </div>`;
  document.body.appendChild(overlay);
  const input = overlay.querySelector('.cmdk-input');
  const list = overlay.querySelector('.cmdk-list');
  const actions = [
    { label: 'InÃ­cio', href: '/index.html' },
    { label: 'Projetos', href: '/projetos.html' },
    { label: 'Sobre / Sistemas', href: '/sistemas.html' },
    { label: 'Contato', href: '/contato.html' },
    { label: 'SVR', href: '/svr.html' },
    ...projects.map((p) => ({ label: `Case: ${pick(p.name)}`, href: `/cases/${p.id}.html` })),
  ];
  let active = 0;
  const render = (q = '') => {
    const f = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()));
    list.innerHTML = f.map((a, i) => `<li><a href="${a.href}" class="cmdk-item ${i === active ? 'is-active' : ''}" data-i="${i}">${a.label}</a></li>`).join('') || `<li class="cmdk-empty">Nenhum resultado</li>`;
  };
  const open = () => { overlay.classList.add('is-open'); input.value = ''; active = 0; render(); input.focus(); };
  const close = () => { overlay.classList.remove('is-open'); };
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  input.addEventListener('input', () => { active = 0; render(input.value); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); overlay.classList.contains('is-open') ? close() : open(); }
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    const items = $$('.cmdk-item', list);
    if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(active + 1, items.length - 1); render(input.value); }
    if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); render(input.value); }
    if (e.key === 'Enter') { e.preventDefault(); items[active]?.click(); }
  });
}

/* â”€â”€ Discord copy â”€â”€ */
function initCopyDiscord() {
  $$('.copy-discord').forEach((btn) => btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('@nlyny');
      const prev = btn.textContent;
      btn.textContent = 'Copiado!';
      setTimeout(() => { btn.textContent = prev; }, 1500);
    } catch { /* ignore */ }
  }));
}

/* â”€â”€ Year â”€â”€ */
function initYear() { $$('#year').forEach((el) => { el.textContent = String(new Date().getFullYear()); }); }

/* â”€â”€ Init â”€â”€ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initHeroReveal();
  initFeaturedProjects();
  initProjectsPage();
  initCasePage();
  initReveal();
  initCounters();
  initMagnetic();
  initCursorGlow();
  initCommandPalette();
  initCopyDiscord();
  initYear();
  initLenis();
});
