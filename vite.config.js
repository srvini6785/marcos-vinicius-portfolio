import { defineConfig } from 'vite';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, cpSync, existsSync, readdirSync } from 'fs';

function copyDir(src, dest) {
  if (!existsSync(src)) return;
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
}

function staticCopyPlugin() {
  return {
    name: 'static-copy',
    closeBundle() {
      const out = 'dist';
      for (const f of ['_headers', 'robots.txt', 'sitemap.xml', 'CNAME']) {
        if (existsSync(f)) copyFileSync(f, `${out}/${f}`);
      }
      for (const d of ['assets', 'public']) copyDir(d, `${out}/${d}`);
    },
  };
}

const caseInputs = {};
if (existsSync('cases')) {
  for (const f of readdirSync('cases').filter((n) => n.endsWith('.html'))) {
    caseInputs[`cases/${f.replace('.html', '')}`] = resolve(__dirname, 'cases', f);
  }
}

export default defineConfig({
  base: '/',
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projetos: resolve(__dirname, 'projetos.html'),
        sobre: resolve(__dirname, 'sobre.html'),
        sistemas: resolve(__dirname, 'sistemas.html'),
        contato: resolve(__dirname, 'contato.html'),
        svr: resolve(__dirname, 'svr.html'),
        case: resolve(__dirname, 'case.html'),
        ...caseInputs,
      },
    },
  },
  plugins: [staticCopyPlugin()],
});
