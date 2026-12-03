from pathlib import Path
skip={'.git','node_modules','.wrangler','dist'}
exts={'.html','.css','.js','.mjs','.cjs','.json','.md','.xml','.txt','.svg','.yml','.yaml','.toml'}
for p in sorted(Path('.').rglob('*')):
    if not p.is_file() or skip&set(p.parts) or p.suffix.lower() not in exts: continue
    t=p.read_text(encoding='utf-8')
    n=t.count('\ufffd')
    if n: print(n,p)
