import {languages} from '../../assets/js/i18n.js';

export const github = 'https://github.com/srvini6785';
const external = 'target="_blank" rel="noopener noreferrer"';

function navigation(d, page) {
  const entries = [
    ['/', d.home], ['/dev', 'Dev'], ['/dev#linguagens', d.skills],
    ['/dev#projetos', d.work], ['/dev#comunidades', d.people],
    ['/sobre', d.about], ['/dev#contato', d.contact],
  ];
  const current = {index:'/', sobre:'/sobre', dev:'/dev'}[page] || '/dev#projetos';
  return entries.map(([href, label]) => {
    const active = href === current ? ' aria-current="' + (href.includes('#') ? 'location' : 'page') + '"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  }).join('');
}

export function header(d, page, lang, brand, icon) {
  const links = navigation(d, page);
  if (page === 'dev') {
    return `<a class="skip" href="#main">${d.skip}</a>
    <header><div class="wrap flex items-center justify-between">
      <a href="/" aria-label="Marcos Vinicius">${brand}</a>
      <nav aria-label="${d.menu}" id="nav">${links}</nav>
      <div class="tools flex items-center">
        <label class="language flex items-center">${icon('globe')}${lang.slice(0,2).toUpperCase()}${icon('chevron')}
          <select aria-label="${d.lang}">${Object.entries(languages).map(([key,name])=>`<option value="${key}" ${key===lang?'selected':''}>${name}</option>`).join('')}</select>
        </label>
        <a class="gh" href="${github}" ${external} aria-label="GitHub">${icon('github')}</a>
        <button class="menu" aria-label="${d.menu}" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
      </div>
    </div></header>`;
  }
  return `<a href="#conteudo" class="skip">${d.skip}</a>
    <header class="mast"><div class="mast-inner">
      ${brand}
      <nav id="menu" aria-label="${d.menu}">${links}</nav>
      <div class="controls">
        <button type="button" data-theme-toggle aria-label="${d.theme}" title="${d.theme}">${icon('sun')}${icon('moon')}</button>
        <div class="language"><button data-locale-toggle aria-label="${d.lang}" aria-expanded="false" aria-controls="languages">${icon('globe')}${lang.slice(0,2).toUpperCase()}${icon('chevron')}</button>
          <div id="languages" hidden>${Object.entries(languages).map(([code,name])=>`<button lang="${code}" data-lang="${code}" aria-pressed="${code===lang}">${name}</button>`).join('')}</div>
        </div>
        <button class="hamburger" aria-label="${d.menu}" aria-controls="menu" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div><div class="progress"></div></header>`;
}

export function footer(d, page, brand) {
  const dev = page === 'dev';
  return `<footer${dev ? ' class="wrap flex items-center justify-between"' : ''}>
    ${dev ? '<a href="/" aria-label="Marcos Vinicius">'+brand+'</a>' : ''}
    <span>© ${new Date().getFullYear()} Marcos Vinicius</span>
    <a href="${github}" ${external}>GitHub</a><a href="#site">${d.top}</a></footer>`;
}
