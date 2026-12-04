import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, metadata } from './src/js/pages.js';

const pages = [...readdirSync('.').filter(f => f.endsWith('.html')),
  ...readdirSync('cases').filter(f => f.endsWith('.html')).map(f => 'cases/' + f)];

export default defineConfig({
  base: '/',
  plugins: [{
    name: 'portfolio-static-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = ctx.filename.replaceAll('\\', '/').split('/').pop().replace('.html','');
        const { title, description } = metadata(page, 'pt-BR');
        const canonical = page === 'index' ? '' : (ctx.filename.includes('cases') ? 'cases/' : '') + page;
        return html.replace('<!--portfolio-->', () => render(page, 'pt-BR'))
          .replaceAll('%page%', page)
          .replaceAll('%canonical%', canonical)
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
