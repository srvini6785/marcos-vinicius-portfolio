import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { languages } from '../assets/js/i18n.js';
import { render } from '../src/js/pages.js';
import { projects } from '../src/data/projects.js';
import { makeRibbons } from '../src/js/ribbons.js';

const dir=resolve(process.argv[2] || 'dist');
const read=file=>readFileSync(resolve(dir,file),'utf8');
const routes=['index','sobre','sistemas','projetos','contato','svr',...projects.map(p=>'cases/'+p.id)];
let references=0;
for(const route of routes) {
  const page=route.split('/').at(-1);
  const html=read(route+'.html');
  assert(!/�|Ã§|Ã£|%title%|<!--portfolio-->|undefined/.test(html),route);
  assert(html.includes('<h1>'),route);
  for (const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if(link.startsWith('#')) assert(html.includes('id="'+link.slice(1)+'"'),link);
    if(link.startsWith('/'))assert(existsSync(resolve(dir,link.slice(1)||'index.html')),link);
    references++;
  }
  for(const locale of Object.keys(languages)) {
    const result=render(page,locale);
    assert(!/undefined|�|Ã§|Ã£/.test(result),page+locale);
    assert.equal(result.match(/<h1>/g)?.length,1);
    const ids=Array.from(result.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);
    for(const [,id] of result.matchAll(/aria-controls="([^"]+)"/g))assert(ids.includes(id),id);
    assert(result.includes('lang="'+locale+'" aria-pressed="true"'));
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
console.log(routes.length+' pages, '+Object.keys(languages).length+' locales, '+references+' references OK');
