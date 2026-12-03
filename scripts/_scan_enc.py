from pathlib import Path
skip={'.git','node_modules','.wrangler'}
exts={'.html','.css','.js','.mjs','.cjs','.json','.md','.xml','.txt','.svg','.yml','.yaml','.toml','.py','.config','.example','.webmanifest'}
hits=[]
for p in sorted(Path('.').rglob('*')):
    if not p.is_file() or skip&set(p.parts) or p.suffix.lower() not in exts: continue
    try: t=p.read_text(encoding='utf-8')
    except Exception as e:
        hits.append((str(p),'NONUTF8',str(e)[:60]))
        continue
    n=t.count('\ufffd')
    if n: hits.append((str(p),'FFFD',n))
for h in hits: print(h)
print('TOTAL',len(hits))
