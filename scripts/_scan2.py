import re, os
base = r'C:\Users\Occds Santos\Desktop\portfolio'
suspect_re = re.compile(r'[\ufffd\u01E6\u01E7\u01DC\u01B8\u01ED\u01A7\u01A6\u0259\u0192\u0178\u0160\u0152\u017D\u0153\u017E\u02C6\u2018\u2019\u201A\u201C\u201D\u201E\u2020\u2021\u2030\u2039\u203A]')
seq_re = re.compile(r'�\?|���|Ã[©§£¡ªº³µ±‰ƒ“”•–—˜™š›œžŸ]|Â[©®°²³¹º]|â€[™œ"¦]|â€"|ÃƒÂ|Ã‚Â')
for dirpath,dirs,files in os.walk(base):
    dirs[:] = [d for d in dirs if d not in {'node_modules','.git','_backup','portfolio-rework','dist'}]
    for fn in files:
        if not fn.lower().endswith(('.html','.js','.css','.md','.json','.py','.txt')):
            continue
        p = os.path.join(dirpath,fn)
        try:
            s = open(p,'r',encoding='utf-8',errors='replace').read()
        except: 
            continue
        hits = []
        for m in suspect_re.finditer(s):
            i = m.start()
            ctx = s[max(0,i-30):i+40].replace('\n',' ')
            hits.append((i, 'U+%04X'%ord(m.group()), ctx))
        for m in seq_re.finditer(s):
            i = m.start()
            ctx = s[max(0,i-30):i+40].replace('\n',' ')
            hits.append((i, 'SEQ', ctx))
        if hits:
            rel = os.path.relpath(p, base).replace('\\','/')
            print('=== %s (%d hits)' % (rel, len(hits)))
            seen=set()
            for i,k,c in hits[:15]:
                key=(i,k)
                if key in seen: continue
                seen.add(key)
                try:
                    print('  %d %s: %s' % (i,k,c))
                except Exception:
                    print('  %d %s: <unprintable>' % (i,k))
