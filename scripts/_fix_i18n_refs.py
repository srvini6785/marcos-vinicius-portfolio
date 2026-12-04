import glob, os, re
for p in glob.glob('**/*.html', recursive=True):
    if 'node_modules' in p or 'dist' in p: 
        continue
    s = open(p, 'r', encoding='utf-8', errors='ignore').read()
    old = s
    s = re.sub(r'<script\s+src="[^"]*i18n\.js"[^>]*>', '<script type="module" src="/assets/js/i18n.js">', s)
    if s != old:
        open(p, 'w', encoding='utf-8').write(s)
        print('fixed', p)
