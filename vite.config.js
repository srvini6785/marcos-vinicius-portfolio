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
      ['assets/img', 'assets/js'].forEach((dir) => copyDir(dir, `${out}/${dir}`));
      copyDir('domains', `${out}/domains`);
      if (existsSync('_redirects')) copyFileSync('_redirects', `${out}/_redirects`);
      if (existsSync('_headers')) copyFileSync('_headers', `${out}/_headers`);
    },
  };
}

const caseInputs = {};
try {
  for (const f of readdirSync('cases')) {
    if (f.endsWith('.html')) caseInputs[`cases/${f.replace('.html','')}`] = resolve(__dirname, `cases/${f}`);
  }
} catch {}

export default defineConfig({
  appType: 'mpa',
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projetos: resolve(__dirname, 'projetos.html'),
        sobre: resolve(__dirname, 'sobre.html'),
        sistemas: resolve(__dirname, 'sistemas.html'),
        contato: resolve(__dirname, 'contato.html'),
        svr: resolve(__dirname, 'svr.html'),
        ...caseInputs,
      },
    },
  },
  plugins: [staticCopyPlugin()],
});
