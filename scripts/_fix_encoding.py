import io, os, re

base = r'C:\Users\Occds Santos\Desktop\portfolio'

def fix_mojibake(s):
    # common cp1252->utf8 mojibake patterns seen in this repo
    replacements = {
        '�NICA':'ÚNICA','�nica':'única',
        'Impl�ment�':'Implémenté','d�veloppement':'développement',
        'Prot�tipo':'Protótipo','Planifi�':'Planifié',
        'Extensǜo':'Extensão','Extens�o':'Extensão',
        'Seguran��a':'Segurança','Seguran�a':'Segurança',
        'Automa��ǜo':'Automação','Automa��o':'Automação','Automaǜo':'Automação','Automação':'Automação',
        'autor�a��ǜo':'automação','automa��ǜo':'automação','automação':'automação',
        '�� uma':'É uma','� uma':'É uma',
        'nǜo hǭ':'não há','n�o h�':'não há','não há':'não há',
        'Nǜo foi':'Não foi','N�o foi':'Não foi',
        'botǜo':'botão','bot�o':'botão',
        'confirma��ǜo':'confirmação','confirma��o':'confirmação',
        'contribui��ǜo':'contribuição','contribui��o':'contribuição',
        'transparǦncia':'transparência','transpar�ncia':'transparência',
        'Presen��a':'Presença','Presen�a':'Presença',
        'Portf��lio':'Portfólio','Portf�lio':'Portfólio',
        'tecnol��gicas':'tecnológicas','tecnol�gicas':'tecnológicas',
        'integra����es':'integrações','integra��es':'integrações',
        'Constru��do':'Construído','Constru�do':'Construído',
        'c��digo':'código','c�digo':'código',
        'fundação':'fundação','funda��ǜo':'fundação','funda��o':'fundação',
        'p��blica':'pública','p�blica':'pública',
        'descri��ǜo':'descrição','descri��o':'descrição',
        'produ��ǜo':'produção','produ��o':'produção',
        'disponǭvel':'disponível','dispon�vel':'disponível',
        'especǭfico':'especifico','espec�fico':'específico',
        'específico':'especifico', # wait - bad
    }
    # remove the bad one
    replacements.pop('específico', None)
    for k,v in replacements.items():
        s = s.replace(k,v)
    # generic line-level fix
    out=[]
    for line in s.splitlines():
        if any(c in line for c in '�ǜǭǸƁ'):
            try:
                line2 = line.encode('cp1252', errors='strict').decode('utf-8')
                line = line2
            except Exception:
                pass
        out.append(line)
    return '\n'.join(out) + ('\n' if s.endswith('\n') else '')

targets = []
for root, dirs, files in os.walk(base):
    dirs[:] = [d for d in dirs if d not in ['node_modules','dist','.git','_backup','portfolio-rework']]
    for f in files:
        if f.endswith(('.html','.js','.css','.json','.md','.svg','.xml','.txt','.webmanifest')):
            targets.append(os.path.join(root,f))

changed=0
for p in targets:
    try:
        s = open(p,encoding='utf-8').read()
    except Exception:
        continue
    s2 = fix_mojibake(s)
    if s2 != s:
        open(p,'w',encoding='utf-8',newline='\n').write(s2)
        changed+=1
        print('fixed', os.path.relpath(p,base))
print('changed', changed)
