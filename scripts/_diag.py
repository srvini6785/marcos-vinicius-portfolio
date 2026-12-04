import os, glob, io, sys
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
base = r'C:\Users\Occds Santos\Desktop\portfolio'
exts = {'.html','.js','.css','.md','.json'}
for root, dirs, files in os.walk(base):
    dirs[:] = [d for d in dirs if d not in {'node_modules','dist','.git','_backup','portfolio-rework','.vercel'}]
    for fn in files:
        if os.path.splitext(fn)[1] not in exts: continue
        p = os.path.join(root, fn)
        s = open(p, 'r', encoding='utf-8', errors='replace').read()
        hits = []
        for i,c in enumerate(s):
            o = ord(c)
            if o == 0xFFFD or c in 'ǧǜǸǭǦăĂ' or (o > 127 and o < 160):
                ctx = s[max(0,i-30):i+40].replace('\n',' ')
                hits.append((i, f'U+{o:04X}', ctx))
        if hits:
            rel = os.path.relpath(p, base)
            print(f'=== {rel} ({len(hits)} hits) ===')
            for i, code, ctx in hits[:12]:
                print(f'  {i} {code}: {ctx}')
            if len(hits) > 12:
                print(f'  ... +{len(hits)-12} more')
