from pathlib import Path
root=Path('.')
skip={'node_modules','.git','dist','.wrangler'}
exts={'.html','.css','.js','.mjs','.cjs','.json','.md','.svg','.xml','.txt','.yml','.yaml','.toml','.py','.webmanifest'}
changed=[]
for p in root.rglob('*'):
    if not p.is_file() or skip & set(p.parts): continue
    if p.suffix.lower() not in exts and p.name != 'robots.txt': continue
    try:
        s=p.read_text(encoding='utf-8')
    except Exception:
        continue
    old=s
    s=s.replace('https://nlyny.is-a.dev', 'https://nlyny.is-a.dev')
    s=s.replace('https://nlyny.is-a.dev', 'https://nlyny.is-a.dev')
    s=s.replace('nlyny.is-a.dev', 'nlyny.is-a.dev')
    s=s.replace('github.com/srvini6785', 'github.com/srvini6785')
    s=s.replace('github.com/srvini6785', 'github.com/srvini6785')
    if s!=old:
        p.write_text(s, encoding='utf-8', newline='\n')
        changed.append(str(p))
print('\n'.join(changed))
print(f'{len(changed)} files')
