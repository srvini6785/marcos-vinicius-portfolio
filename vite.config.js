import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as classic from './src/js/pages.js';
import * as dev from './src/dev/pages.js';

import { projectList } from './src/dev/projects.js';

const origin = 'https://nlyny.is-a.dev';
const catalogue = projectList(0);
const routes = ['/', '/dev', '/sobre', ...catalogue.map(item => item.path)];
const pages = routes.map(path => (path === '/' ? 'index' : path.slice(1)) + '.html');
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  routes.map(path => '<url><loc>' + origin + path + '</loc></url>').join('') + '</urlset>';
const redirects = new Map(readFileSync('public/_redirects','utf8').trim().split(/\r?\n/).map(line => line.split(/\s+/).slice(0,2)));
function serveRoutes(server) {
  server.middlewares.use((req,res,next) => {
    const {pathname} = new URL(req.url, origin);
    if (redirects.has(pathname)) { res.writeHead(301,{Location:redirects.get(pathname)}); res.end(); }
    else if (pathname === '/sitemap.xml') { res.setHeader('Content-Type','application/xml'); res.end(sitemap); }
    else next();
  });
}
export default defineConfig({
  base: '/',
  plugins: [{
    name: 'portfolio-static-pages',
    configureServer: serveRoutes,
    configurePreviewServer: serveRoutes,
    generateBundle() { this.emitFile({type:'asset',fileName:'sitemap.xml',source:sitemap}); },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = ctx.filename.replaceAll('\\', '/').split('/').pop().replace('.html','');
        const { render, metadata } = page === 'dev' ? dev : classic;
        const { title, description } = metadata(page, 'pt-BR');
        const project = catalogue.find(item => item.path.endsWith('/' + page));
        const path = project?.path || (page === 'index' ? '/' : '/' + page);
        const canonical = origin + path;
        if (project || page === 'dev') {
          const schema = project
            ? {'@type':'CreativeWork', name:project.name, description}
            : {'@type':'ItemList', itemListElement:catalogue.map((item, index) => ({
                '@type':'ListItem', position:index + 1, name:item.name, url:origin + item.path,
              }))};
          const json = JSON.stringify({'@context':'https://schema.org', url:canonical, ...schema}).replaceAll('<','\\u003c');
          html = html.replace('</head>', () => '<script type="application/ld+json">'+json+'</script>\n</head>');
        }
        return html.replace('<!--portfolio-->', () => render(page, 'pt-BR'))
          .replaceAll('__CANONICAL_URL__', canonical)
          .replaceAll('%page%', page)
          .replaceAll('%title%', title)
          .replaceAll('%description%', description);
      },
    },
  }],
  build: {
    rollupOptions: {
      output: { manualChunks(id) {
        if (id.includes('/three/build/three.core')) return 'geometry';
        if (id.includes('/three/build/three.module')) return 'renderer';
      } },
      input: Object.fromEntries(pages.map(p => [p.slice(0,-5), resolve(p)])),
    },
  },
});
