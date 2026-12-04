import os, re

base = r'C:\Users\Occds Santos\Desktop\portfolio'
# suspicious chars often seen in mojibake for pt-BR
sus = ['\u01e7','\u01dc','\u01b8','\u01ed','\u01e6','\ufffd','\u00c7','\u00fc','\u00b8','\u00ed','\u00c6']
# also common sequences
seqs = ['�?"', '��', 'ǜ', 'Ǹ', 'ǧ', 'ǭ', 'Ǧ', 'Ã§', 'Ã£', 'Ã¡', 'Ã©', 'Ã³', 'Ãº', 'Ã', 'Â']

hits = {}
for root, dirs, files in os.walk(base):
    dirs[:] = [d for d in dirs if d not in ['node_modules','dist','.git','_backup','portfolio-rework']]
    for f in files:
        if not f.endswith(('.html','.js','.css','.md','.json','.svg','.txt','.xml','.webmanifest','.py')):
            continue
        p = os.path.join(root,f)
        try:
            s = open(p,encoding='utf-8').read()
        except Exception:
            continue
        found = []
        for i, line in enumerate(s.splitlines(),1):
            if any(x in line for x in seqs) or any(c in line for c in sus):
                found.append((i, line.strip()[:180]))
        if found:
            hits[os.path.relpath(p,base)] = found
for k in sorted(hits.keys()):
    v = hits[k]
    print('===', k)
    for ln, txt in v[:8]:
        print(f' {ln}: {txt}')
    if len(v)>8: print(f'  ... +{len(v)-8} more')
print('TOTAL_FILES', len(hits))
