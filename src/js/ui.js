/**
 * UI — handlers for hamburger, language, copy email, filters, accordion.
 * Removidos: theme-toggle, motion-toggle, sound-toggle (não existem mais no header).
 */
import { refreshLanguage } from './app.js';

function initUI() {
  // Hambúrguer
  const ham = document.querySelector('.hamburger');
  if (ham) {
    ham.addEventListener('click', () => document.body.classList.toggle('menu-open'));
    // Fecha menu ao clicar link
    document.querySelectorAll('.mast nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
  }

  // Idioma — dropdown
  const langBtn = document.querySelector('.language > button');
  const langMenu = document.getElementById('languages');
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', e => {
      e.stopPropagation();
      langBtn.setAttribute('aria-expanded', langBtn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    });
    langMenu.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (lang) refreshLanguage(lang);
        langBtn.setAttribute('aria-expanded', 'false');
        langMenu.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === btn));
      });
    });
    // Fecha ao clicar fora
    document.addEventListener('click', e => {
      if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Copiar email
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', async () => {
      const text = el.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const orig = el.textContent;
        el.textContent = el.dataset.copied || 'Copiado!';
        el.classList.add('copied');
        setTimeout(() => { el.textContent = orig; el.classList.remove('copied'); }, 1800);
      } catch { /* ignore */ }
    });
  });

  // Filtros arquivo
  const filterBtns = document.querySelectorAll('.filters button[data-filter]');
  const items = document.querySelectorAll('.archive-items [data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.setAttribute('aria-pressed', b === btn));
      items.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  // Accordion (caso use .details summary)
  document.querySelectorAll('details summary').forEach(summary => {
    summary.addEventListener('click', e => {
      // Navegador faz toggle nativo; apenas fecha irmãos se quiser
      const parent = summary.parentElement;
      if (parent.open) return;
      document.querySelectorAll('details').forEach(d => { if (d !== parent) d.open = false; });
    });
  });

  // Atualiza label do idioma ativo no botão
  const active = langMenu?.querySelector('button[aria-pressed="true"]');
  if (active && langBtn) langBtn.textContent = active.textContent.slice(0, 2).toUpperCase();
}

export { initUI };