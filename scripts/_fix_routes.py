from pathlib import Path

p = Path('src/js/pages.js')
s = p.read_text(encoding='utf-8')

# featured: link to dev instead of projetos.html
old = '''      <div class="center reveal"><a class="line-link" href="/projetos.html">${d.allWork}</a></div>
    </div>
  </section>`;'''
new = '''      <div class="center reveal"><a class="line-link" href="/dev.html">${d.allWork}</a></div>
    </div>
  </section>`;'''
assert old in s, 'featured block not found'
s = s.replace(old, new)

# archive function: point dev link to /dev.html
old = """function archive(d,pick) {
  const categories = ['all',...new Set(projects.map(p=>p.category))];
  return `<section class="archive"><h1>${d.work}</h1><a class="line-link" href="/dev#projetos">Dev �� SVR Company, Kage Bot, Kyze</a>
    <div class="filters">${categories.map(c=>`<button data-filter="${c}" aria-pressed="${c==='all'}">${c==='all'?d.all:pick(CATEGORY_LABELS[c])}</button>`).join('')}</div>
    <div aria-live="polite" class="archive-items">${projects.map((p,i)=>`<a class="record" href="${route(p)}" data-category="${p.category}"><small>${String(i+1).padStart(2,'0')} / ${pick(CATEGORY_LABELS[p.category])}</small><strong>${pick(p.name)}</strong><span>${p.year}</span></a>`).join('')}</div>
  </section>`;
}"""
new = """function archive(d,pick) {
  const categories = ['all',...new Set(projects.map(p=>p.category))];
  return `<section class="archive"><h1>${d.work}</h1><a class="line-link" href="/dev.html#projetos">Dev �� SVR Company, Kage Bot, Kyze</a>
    <div class="filters">${categories.map(c=>`<button data-filter="${c}" aria-pressed="${c==='all'}">${c==='all'?d.all:pick(CATEGORY_LABELS[c])}</button>`).join('')}</div>
    <div aria-live="polite" class="archive-items">${projects.map((p,i)=>`<a class="record" href="${route(p)}" data-category="${p.category}"><small>${String(i+1).padStart(2,'0')} / ${pick(CATEGORY_LABELS[p.category])}</small><strong>${pick(p.name)}</strong><span>${p.year}</span></a>`).join('')}</div>
  </section>`;
}"""
if old in s:
    s = s.replace(old, new)
else:
    print('archive block not found (maybe encoding diff), trying looser match')
    s = s.replace('href="/dev#projetos">Dev', 'href="/dev.html#projetos">Dev', 1)

# caseStudy: allWork link to dev.html
old = """      <div class="end-links"><a href="/projetos.html">${d.allWork}</a><a href="${route(next)}"><small>${d.next}</small>${pick(next.name)}</a></div>"""
new = """      <div class="end-links"><a href="/dev.html#projetos">${d.allWork}</a><a href="${route(next)}"><small>${d.next}</small>${pick(next.name)}</a></div>"""
assert old in s, 'caseStudy end-links not found'
s = s.replace(old, new)

# routes: remove projetos page route
old = """  { page:'projetos', url:'/projetos.html', canonical:'https://nlyny.is-a.dev/projetos.html', body:(d,pick)=>archive(d,pick) },\n"""
if old in s:
    s = s.replace(old, '')
    print('removed projetos route')
else:
    # try without trailing newline style variance
    old2 = """  { page:'projetos', url:'/projetos.html', canonical:'https://nlyny.is-a.dev/projetos.html', body:(d,pick)=>archive(d,pick) },"""
    if old2 in s:
        s = s.replace(old2, '')
        print('removed projetos route (v2)')
    else:
        print('projetos route not found')

# metadata: remove projetos
import re
m = re.search(r"\n  projetos: \{.*?\n  \},?", s, re.DOTALL)
if m:
    s = s[:m.start()] + s[m.end():]
    print('removed projetos metadata')
else:
    print('could not remove projetos metadata')

p.write_text(s, encoding='utf-8')
print('ok')
