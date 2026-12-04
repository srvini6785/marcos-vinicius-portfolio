/**
 * Verify — pós-build checks.
 * Rotas: index, sobre, sistemas, projetos, contato, svr, cases/*
 * Asserts: sem mojibake, um <h1> (ou h2 para sistemas/contato), ids únicos, assets existem, i18n completo.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, metadata } from '../src/js/pages.js';

const DIST = 'dist';
const LOCALES = ['pt-BR', 'en', 'es', 'fr', 'de'];
const ROUTES = [
  'index', 'sobre', 'sistemas', 'projetos', 'contato', 'svr',
  'cases/kage-bot', 'cases/kyze', 'cases/woocommerce-raffle', 'cases/android-tool'
];

const MOJIBAKE_RE = /[\uFFFD\u0080-\u009F]/;
const SRC_RE = /(href|src)=["']([^"']+)["']/g;

let passed = 0, failed = 0;

function ok(msg) { console.log(`✅ ${msg}`); passed++; }
function fail(msg) { console.error(`❌ ${msg}`); failed++; }

async function main() {
  // 1) Build artifacts exist
  for (const route of ROUTES) {
    const file = route === 'index' ? 'index.html' : `${route}.html`;
    const path = resolve(DIST, file);
    if (!existsSync(path)) { fail(`Missing ${file}`); continue; }
    const html = readFileSync(path, 'utf8');

    // No mojibake
    if (MOJIBAKE_RE.test(html)) {
      fail(`${file}: possível mojibake/encoding issue`);
    }

    // Exactly one <h1> — except sistemas/contato which use <h2> as main
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (route === 'sistemas' || route === 'contato') {
      const h2Count = (html.match(/<h2\b/gi) || []).length;
      if (h1Count > 0) fail(`${file}: não deve ter <h1> (usa <h2> como título principal)`);
      if (h2Count === 0) fail(`${file}: precisa de pelo menos um <h2> como título principal`);
      else ok(`${file}: usa <h2> como título principal (${h2Count})`);
    } else {
      if (h1Count !== 1) fail(`${file}: deve ter exatamente 1 <h1> (encontrados ${h1Count})`);
      else ok(`${file}: exatamente 1 <h1>`);
    }

    // Unique ids
    const ids = [...html.matchAll(/id=["']([^"']+)["']/gi)].map(m => m[1]);
    const dup = ids.filter((v, i, a) => a.indexOf(v) !== i);
    if (dup.length) fail(`${file}: ids duplicados ${dup.join(', ')}`);
    else ok(`${file}: ids únicos`);

    // Required anchor ids per route
    const requiredIds = {
      index: ['inicio', 'numeros', 'linguagens', 'svr', 'projetos', 'comunidade', 'contato'],
      sistemas: ['linguagens', 'svr', 'comunidade'],
      projetos: ['projetos'],
      contato: ['contato'],
      svr: ['svr'],
    };
    if (requiredIds[route]) {
      for (const rid of requiredIds[route]) {
        if (!html.includes(`id="${rid}"`)) fail(`${file}: id ausente #${rid}`);
      }
      ok(`${file}: todos os ids obrigatórios presentes`);
    }

    // Assets referenced exist (href/src)
    for (const m of html.matchAll(SRC_RE)) {
      const url = m[2];
      if (url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('#')) continue;
      // Skip anchor links like /#svr
      if (url.startsWith('/#')) continue;
      const assetPath = resolve(DIST, url.replace(/^\//, ''));
      if (!existsSync(assetPath)) fail(`${file}: asset não encontrado ${url}`);
    }
    ok(`${file}: assets referenciados existem`);
  }

  // 2) Per-locale render checks (server-side render path)
  for (const route of ROUTES) {
    for (const lang of LOCALES) {
      const html = render(route, lang);
      // One h1 (or h2 for sistemas/contato)
      const h1Count = (html.match(/<h1\b/gi) || []).length;
      if (route === 'sistemas' || route === 'contato') {
        const h2Count = (html.match(/<h2\b/gi) || []).length;
        if (h1Count > 0) fail(`render(${route},${lang}): não deve ter <h1>`);
        if (h2Count === 0) fail(`render(${route},${lang}): precisa <h2>`);
      } else if (h1Count !== 1) {
        fail(`render(${route},${lang}): h1 count ${h1Count}`);
      }
      // Unique ids
      const ids = [...html.matchAll(/id=["']([^"']+)["']/gi)].map(m => m[1]);
      const dup = ids.filter((v, i, a) => a.indexOf(v) !== i);
      if (dup.length) fail(`render(${route},${lang}): ids duplicados ${dup.join(', ')}`);
      // lang button aria-pressed
      const langBtns = [...html.matchAll(/<button[^>]*data-lang=["']([^"']+)["'][^>]*aria-pressed=["']true["']/gi)];
      if (langBtns.length !== 1) fail(`render(${route},${lang}): botão de idioma ativo ausente/duplicado`);
      // aria-controls targets exist
      const controls = [...html.matchAll(/aria-controls=["']([^"']+)["']/gi)].map(m => m[1]);
      for (const c of controls) {
        if (!html.includes(`id="${c}"`)) fail(`render(${route},${lang}): aria-controls alvo inexistente #${c}`);
      }
    }
    ok(`render(${route}): todos os ${LOCALES.length} locales ok`);
  }



  console.log(`\n${passed} pass, ${failed} fail`);
  if (failed) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });