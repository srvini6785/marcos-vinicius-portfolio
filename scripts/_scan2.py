import pathlib
EXTS = {'.html','.css','.js','.mjs','.json','.md','.txt','.xml','.yml','.yaml','.toml','.svg'}
SKIP = {'node_modules','.git','dist','.wrangler'}
for p in pathlib.Path('.').rglob('*'):
    if not p.is_file() or p.suffix.lower() not in EXTS or SKIP & set(p.parts): continue
    try:
        t = p.read_text(encoding='utf-8')
    except Exception as e:
        print('READERR', p); continue
    for i, line in enumerate(t.splitlines(),1):
        if any(x in line for x in ['Ã','Â','â€']):
            print(f'{p}:{i}:{line[:160]}')
            break
