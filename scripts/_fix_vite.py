p='vite.config.js'
s=open(p,'r',encoding='utf-8').read()
if "base:" not in s:
    s=s.replace('export default defineConfig({', "export default defineConfig({\n  base: './',",1)
    open(p,'w',encoding='utf-8').write(s)
    print('added')
else:
    print('ok')
