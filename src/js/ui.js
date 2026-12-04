import { projects, STAGE_LABELS, CATEGORY_LABELS, getFeaturedProjects, getProjectsByCategory } from '../data/projects.js';

const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

export function initTheme() {
  const root = document.documentElement;
  const key = 'mv-theme';
  const btn = $('[data-theme-toggle]');
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.dataset.theme = theme;
    if (meta) meta.content = theme === 'light' ? '#f4f4f1' : '#09090c';
    if (btn) {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro');
      btn.innerHTML = isDark
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  };

  let saved = null;
  try { saved = localStorage.getItem(key); } catch {}
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  apply(saved || (systemDark ? 'dark' : 'dark')); // default dark

  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, next); } catch {}
    apply(next);
  });
}

export function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    header.classList.toggle('is-hidden', y > last && y > 400);
    last = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  const close = () => {
    document.body.classList.remove('menu-open');
    toggle?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-hidden', 'true');
  };
  toggle?.addEventListener('click', () => {
    const open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu?.setAttribute('aria-hidden', String(!open));
  });
  $$('[data-mobile-menu] a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  menu?.addEventListener('click', (e) => { if (e.target === menu) close(); });
}

export function initLang() {
  const wrap = $('[data-lang-switch]');
  if (!wrap || !window.__I18N__) return;
  const btn = $('[data-lang-btn]', wrap);
  const menu = $('[data-lang-menu]', wrap);
  const cur = $('[data-lang-current]', wrap);
  if (!btn || !menu) return;

  const locale = window.__I18N__.locale;
  const labels = { 'pt-BR': 'PT', en: 'EN', es: 'ES', fr: 'FR', de: 'DE' };
  if (cur) cur.textContent = labels[locale] || 'PT';
  $$('[data-lang]', menu).forEach((b) => {
    b.setAttribute('aria-selected', String(b.dataset.lang === locale));
  });

  const open = () => { wrap.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); };
  const close = () => { wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };

  btn.addEventListener('click', (e) => { e.stopPropagation(); wrap.classList.contains('is-open') ? close() : open(); });
  $$('[data-lang]', menu).forEach((b) => b.addEventListener('click', () => window.__I18N__.setLocale(b.dataset.lang)));
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

export function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const dot = $('[data-cursor-dot]');
  const ring = $('[data-cursor-ring]');
  if (!dot || !ring) return;
  document.body.classList.add('has-custom-cursor');
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
    document.body.classList.add('cursor-visible');
  }, { passive: true });
  window.addEventListener('mouseleave', () => document.body.classList.remove('cursor-visible'));
  const tick = () => {
    rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(tick);
  };
  tick();
  const hoverSel = 'a, button, [role="button"], input, textarea, select, .magnetic';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSel)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSel)) document.body.classList.remove('cursor-hover');
  });
}

export function initMagnetic() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.25;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

export function initYear() {
  const y = String(new Date().getFullYear());
  $$('[data-year]').forEach((el) => { el.textContent = y; });
}

export function initActiveNav() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  $$('[data-nav]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const clean = href.replace(/\/+$/, '').replace(/^\.\//, '/').replace(/^\.\.\//, '/');
    const isHome = (path === '/' || path.endsWith('/index.html')) && (clean === '/' || clean.endsWith('index.html') || clean === './index.html');
    const match = isHome || (clean !== '/' && !clean.endsWith('index.html') && path.endsWith(clean.replace(/^\//, '')));
    a.classList.toggle('is-active', !!match);
    if (match) a.setAttribute('aria-current', 'page');
  });
}

function pick(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  const locale = window.__I18N__?.locale || 'pt-BR';
  return obj[locale] || obj['pt-BR'] || Object.values(obj)[0] || '';
}

function projectCard(p, index) {
  const stage = STAGE_LABELS[p.stage] ? pick(STAGE_LABELS[p.stage]) : p.stage;
  const cat = CATEGORY_LABELS[p.category] ? pick(CATEGORY_LABELS[p.category]) : p.category;
  const num = String(index + 1).padStart(2, '0');
  const tags = (p.stack || []).slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('');
  return `
    <article class="project-card" data-reveal>
      <a class="project-card-link" href="/cases/${p.id}.html" aria-label="${pick(p.name)}">
        <div class="project-card-media ${p.coverTone}">
          <span class="project-card-num mono">${num}</span>
          <div class="project-card-visual">
            <div class="pv-grid"></div>
            <div class="pv-ring"></div>
            <div class="pv-label mono">${p.category}</div>
          </div>
        </div>
        <div class="project-card-body">
          <div class="project-card-meta">
            <span class="mono">${cat}</span>
            <span class="stage-pill stage-${p.stage}"><span class="stage-dot"></span>${stage}</span>
          </div>
          <h3 class="project-card-title">${pick(p.name)}</h3>
          <p class="project-card-desc">${pick(p.tagline)}</p>
          <div class="project-card-tags">${tags}</div>
          <span class="project-card-cta mono">Ver case <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
        </div>
      </a>
    </article>`;
}

export function initFeaturedProjects() {
  const container = $('[data-featured-projects]');
  if (!container) return;
  const items = getFeaturedProjects().slice(0, 4);
  container.innerHTML = items.map((p, i) => projectCard(p, i)).join('');
}

export function initProjectsPage() {
  const grid = $('[data-projects-grid]');
  if (!grid) return;
  const filters = $$('[data-filter]');
  let current = 'all';

  const render = (cat) => {
    const items = getProjectsByCategory(cat);
    grid.innerHTML = items.map((p, i) => projectCard(p, i)).join('');
    // trigger reveal for newly rendered
    requestAnimationFrame(() => {
      grid.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    });
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      current = btn.dataset.filter || 'all';
      filters.forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      render(current);
    });
  });

  render('all');
}

export function initContactCopy() {
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.innerHTML;
        btn.innerHTML = '<span class="mono">Copiado</span>';
        btn.classList.add('is-copied');
        setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('is-copied'); }, 1400);
      } catch {}
    });
  });
}

export function initCasePage() {
  const caseId = document.body.dataset.case;
  if (!caseId) return;
  const p = projects.find((x) => x.id === caseId);
  if (!p) return;

  const set = (sel, val, html = false) => {
    const el = $(sel);
    if (!el) return;
    html ? (el.innerHTML = val) : (el.textContent = val);
  };

  const stage = STAGE_LABELS[p.stage] ? pick(STAGE_LABELS[p.stage]) : p.stage;
  const cat = CATEGORY_LABELS[p.category] ? pick(CATEGORY_LABELS[p.category]) : p.category;

  set('[data-case-title]', pick(p.name));
  set('[data-case-tagline]', pick(p.tagline));
  set('[data-case-stage]', stage);
  set('[data-case-category]', cat);
  set('[data-case-year]', p.year || '');
  set('[data-case-role]', pick(p.role));
  set('[data-case-context]', pick(p.context));

  const stackEl = $('[data-case-stack]');
  if (stackEl) stackEl.innerHTML = (p.stack || []).map((s) => `<span class="tag">${s}</span>`).join('');

  const problemEl = $('[data-case-problem]');
  if (problemEl) problemEl.innerHTML = (pick(p.problem) || []).map((x) => `<li>${x}</li>`).join('');

  const solutionEl = $('[data-case-solution]');
  if (solutionEl) solutionEl.innerHTML = (pick(p.solution) || []).map((x) => `<li>${x}</li>`).join('');

  const decisionsEl = $('[data-case-decisions]');
  if (decisionsEl) decisionsEl.innerHTML = (pick(p.decisions) || []).map((x) => `<li>${x}</li>`).join('');

  const featuresEl = $('[data-case-features]');
  if (featuresEl) featuresEl.innerHTML = (p.features || []).map((f) => `
    <li class="feature-item ${f.status}">
      <span class="feature-status mono">${f.status === 'done' ? 'feito' : f.status === 'wip' ? 'em andamento' : 'planejado'}</span>
      <span>${pick(f.label)}</span>
    </li>`).join('');

  // links
  const linksEl = $('[data-case-links]');
  if (linksEl) {
    const links = [];
    if (p.links?.repo) links.push(`<a class="btn btn-ghost magnetic" data-magnetic href="${p.links.repo}" target="_blank" rel="noopener noreferrer">Repositório <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg></a>`);
    if (p.links?.demo) links.push(`<a class="btn btn-primary magnetic" data-magnetic href="${p.links.demo}" target="_blank" rel="noopener noreferrer">Ver demo <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg></a>`);
    if (!links.length) links.push(`<span class="mono muted">Links públicos indisponíveis no momento.</span>`);
    linksEl.innerHTML = links.join('');
  }

  // nav prev/next
  const idx = projects.findIndex((x) => x.id === caseId);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const nav = $('[data-case-nav]');
  if (nav) {
    nav.innerHTML = `
      ${prev ? `<a class="case-nav-link prev" href="/cases/${prev.id}.html"><span class="mono">Anterior</span><strong>${pick(prev.name)}</strong></a>` : '<span></span>'}
      ${next ? `<a class="case-nav-link next" href="/cases/${next.id}.html"><span class="mono">Próximo</span><strong>${pick(next.name)}</strong></a>` : '<span></span>'}
    `;
  }
}

export function initCounters() {
  // handled by motion, but fallback
  if (window.gsap) return;
  $$('[data-count-to]').forEach((el) => {
    el.textContent = (el.dataset.countTo || '0') + (el.dataset.countSuffix || '');
  });
}


export function initNav() {
  initHeader();
  initActiveNav();
}

export function initScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = p + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function initProjectFilter() {
  initProjectsPage();
}

export function initCopyDiscord() {
  const btn = document.getElementById('copy-discord');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const handle = btn.dataset.copy || '@nlyny';
    try {
      await navigator.clipboard.writeText(handle);
      const prev = btn.textContent;
      btn.textContent = 'Copiado!';
      btn.disabled = true;
      setTimeout(() => { btn.textContent = prev; btn.disabled = false; }, 1400);
    } catch {
      const prev = btn.textContent;
      btn.textContent = handle;
      setTimeout(() => { btn.textContent = prev; }, 1400);
    }
  });
}

export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = form.querySelector('[data-form-status]');
    if (status) status.textContent = 'Mensagem enviada. Obrigado!';
    form.reset();
  });
}
