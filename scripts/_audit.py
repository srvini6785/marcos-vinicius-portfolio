from pathlib import Path, PurePosixPath
import re, json, subprocess, os
root = Path('.')
skip={'.git','node_modules','.wrangler','dist'}
exts={'.html','.css','.js','.mjs','.cjs','.json','.md','.xml','.txt','.svg','.yml','.yaml','.toml','.webmanifest','.config','.example'}
fffd_files=[]
for p in sorted(root.rglob('*')):
    if not p.is_file() or skip&set(p.parts) or p.suffix.lower() not in exts: continue
    try: t=p.read_text(encoding='utf-8')
    except Exception as e:
        fffd_files.append((str(p), 'NONUTF8'))
        continue
    n=t.count('\ufffd')
    if n: fffd_files.append((str(p), n))
print('FFFD:')
for f,n in fffd_files: print(f'  {n}\t{f}')
# also look for common mojibake leftovers in visible text (Ã, Â followed by space or certain chars, â€)
sus=[]
for p in sorted(root.rglob('*')):
    if not p.is_file() or skip&set(p.parts) or p.suffix.lower() not in exts: continue
    try: t=p.read_text(encoding='utf-8')
    except: continue
    # look for Ã followed by common chars, Â, â€ (but be careful not to flag legitimate)
    for i,line in enumerate(t.splitlines(),1):
        if re.search(r'Ã[\x80-\xBF]|Â[^\s\xA0<>"\'/]|â€', line):
            sus.append((str(p),i,line.strip()[:120]))
print('SUS:')
for s in sus[:80]: print(f'  {s[0]}:{s[1]}: {s[2]}')
