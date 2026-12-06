import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { languages } from '../assets/js/i18n.js';
import { render as renderDev } from '../src/dev/pages.js';
import { render } from '../src/js/pages.js';
import { projectList } from '../src/dev/projects.js';
import { makeRibbons } from '../src/js/ribbons.js';

import {metricsSummary} from '../src/data/metrics.js';
assert(readFileSync('README.md','utf8').includes(metricsSummary),'README: números divergentes');
const dir=resolve(process.argv[2] || 'dist');
const read=file=>readFileSync(resolve(dir,file),'utf8');
const routes=['index','dev','sobre',...projectList(0).map(p=>p.path.slice(1))];
const paths = routes.map(route => route === 'index' ? '/' : '/' + route);
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.deepEqual(sitemap.sort(), [...paths].sort());
for (const rule of read('_redirects').trim().split(/\r?\n/)) {
  const [source, target, status] = rule.trim().split(/\s+/);
  const [path, anchor] = target.split('#');
  assert.equal(status, '301', source);
  assert(!paths.includes(source), source);
  assert(paths.includes(path), target);
  if (anchor) assert(read(path.slice(1)+'.html').includes('id="'+anchor+'"'), target);
}
const navByLocale = new Map();
let references=0;
for(const route of routes) {
  const page=route.split('/').at(-1);
  const html=read(route+'.html');
  assert(!/�|Ã§|Ã£|%title%|<!--portfolio-->|undefined/.test(html),route);
  assert(/<h1[ >]/.test(html),route);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical,'https://nlyny.is-a.dev'+(page==='index' ? '/' : '/'+route));
  assert(html.includes('property="og:url" content="'+canonical+'"'));
  if (!['index','sobre'].includes(page)) {
    const tag = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert(tag,route + ' JSON-LD');
    const schema = JSON.parse(tag[1]);
    assert.equal(schema.url,canonical);
    if (page==='dev') assert.deepEqual(schema.itemListElement.map(item=>new URL(item.url).pathname),projectList(0).map(item=>item.path));
    else assert.equal(schema['@type'],'CreativeWork');
  }
  if (page==='dev') {
    assert(!html.includes('valley.webp') && html.includes('processor.webp'));
    assert.equal(html.match(/data-lang="/g)?.length,15);
    assert.equal(html.match(/class="project[ "]/g)?.length,6);
    assert(html.includes('href="/"'));
  } else {
    assert(!html.includes('processor.webp') && html.includes('valley.webp'));
    assert(html.includes('href="/dev"'));
  }
  for(const [element] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) assert(element.includes('rel="noopener noreferrer"'));
  for (const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if(link.startsWith('#')) assert(html.includes('id="'+link.slice(1)+'"'),link);
    if(link.startsWith('/')) {
      const [path,fragment]=link.split('#');
      const name=path.slice(1)||'index.html';
      const file=existsSync(resolve(dir,name))?name:name+'.html';
      assert(existsSync(resolve(dir,file)),link);
      if(fragment)assert(read(file).includes('id="'+fragment+'"'),link);
    }
    references++;
  }
  for(const locale of Object.keys(languages)) {
    const result=(page==='dev'?renderDev:render)(page,locale);
    assert(!/undefined|�|Ã§|Ã£/.test(result),page+locale);
    assert.equal(result.match(/<h1[ >]/g)?.length,1);
    const ids=Array.from(result.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);
    for(const [,id] of result.matchAll(/aria-controls="([^"]+)"/g))assert(ids.includes(id),id);
    const nav = result.match(/<nav[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.equal((nav.match(/aria-current=/g) || []).length, 1, page + ' navigation');
    const links = nav.replace(/ aria-current="[^"]+"/g, '');
    if (!navByLocale.has(locale)) navByLocale.set(locale,links);
    assert.equal(links, navByLocale.get(locale),page + ' menu ' + locale);
    if (page === 'index') {
      assert.deepEqual([...result.matchAll(/data-pose="([^"]+)"/g)].map(m=>m[1]), ['identity','work','systems','about','contact']);
      assert.equal((result.match(/class="choice"/g) || []).length, 3);
    }
    if(page==='dev')assert(result.includes('value="'+locale+'" selected'));
    else assert(result.includes('lang="'+locale+'" aria-pressed="true"'));
  }
}
const data=JSON.parse(readFileSync(new URL('../src/data/sweep.json',import.meta.url),'utf8'));
for(const compact of [true,false]){
  const {geometry,material}=makeRibbons(data,compact);
  const {position,normal}=geometry.attributes;
  assert(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite));
  assert(geometry.index.array.every(i=>i<position.count));
  assert.equal(geometry.index.count,position.count*6);
  console.log(compact?'Mobile':'Desktop',position.count,'vertices');
  geometry.dispose();material.dispose();
}
await import('./verify-profile.mjs');
console.log(routes.length+' pages, '+Object.keys(languages).length+' locales, '+references+' references OK');
