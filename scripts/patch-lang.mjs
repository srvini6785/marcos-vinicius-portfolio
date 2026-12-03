import fs from 'fs';
const p = 'C:/Users/Occds Santos/Desktop/portfolio/assets/js/i18n.js';
let s = fs.readFileSync(p, 'utf8');
const old = `  const languageSelect = document.querySelector('#language-select');
  if (languageSelect) {
    languageSelect.value = locale;
    languageSelect.addEventListener('change', () => {
      const nextLocale = resolveLocale(languageSelect.value);
      try { window.localStorage.setItem('mv-portfolio-language', nextLocale); } catch {  }
      location.reload();
    });
  }`;
const neu = `  const languageSelect = document.querySelector('#language-select');
  if (languageSelect) {
    languageSelect.value = locale;
    languageSelect.addEventListener('change', () => {
      const nextLocale = resolveLocale(languageSelect.value);
      try { window.localStorage.setItem('mv-portfolio-language', nextLocale); } catch { }
      location.reload();
    });
  }
  const langToggle = document.querySelector('.lang-toggle');
  const langMenu = document.querySelector('.lang-menu');
  const langOptions = document.querySelectorAll('.lang-option');
  if (langToggle) {
    const langLabel = langToggle.querySelector('.lang-label');
    const short = { 'pt-BR': 'PT', en: 'EN', es: 'ES', fr: 'FR', de: 'DE' };
    if (langLabel) langLabel.textContent = short[locale] || 'PT';
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langMenu?.classList.toggle('is-open');
      langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-switch')) { langMenu?.classList.remove('is-open'); langToggle.setAttribute('aria-expanded','false'); }
    });
  }
  langOptions.forEach(btn => {
    const l = btn.getAttribute('data-lang');
    if (l === locale) btn.classList.add('is-active');
    btn.addEventListener('click', () => {
      const next = resolveLocale(l);
      try { window.localStorage.setItem('mv-portfolio-language', next); } catch { }
      location.reload();
    });
  });`;
if(!s.includes(old)){ console.error('not found'); process.exit(1); }
fs.writeFileSync(p, s.replace(old, neu), 'utf8');
console.log('ok');
