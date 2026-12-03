from pathlib import Path

p = Path("assets/js/i18n.js")
s = p.read_text(encoding="utf-8")
# Fix corrupted characters (U+FFFD replacement chars from bad mojibake recovery)
replacements = {
    "status_dnd: 'N\uFFFDO PERTURBE'": "status_dnd: 'NÃO PERTURBE'",
    "statusStale: '\uFFFDLTIMO STATUS \uFFFD BOT OFFLINE'": "statusStale: 'ÚLTIMO STATUS · BOT OFFLINE'",
    "statusWaiting: 'AGUARDANDO PRESEN\uFFFDA'": "statusWaiting: 'AGUARDANDO PRESENÇA'",
    "statusUnavailable: 'STATUS INDISPON\uFFFDVEL'": "statusUnavailable: 'STATUS INDISPONÍVEL'",
    "cmdK: 'Buscar...', cmdKTitle: 'Paleta de comandos', cmdKPlaceholder: 'Ir para p\uFFFDgina, projeto ou a\uFFFDo...'": "cmdK: 'Buscar...', cmdKTitle: 'Paleta de comandos', cmdKPlaceholder: 'Ir para página, projeto ou ação...'",
    "caseChallenge: 'O desafio', caseSolution: 'A solu\uFFFDo'": "caseChallenge: 'O desafio', caseSolution: 'A solução'",
    "caseRole: 'Meu papel', caseStack: 'Stack', caseResult: 'Resultado / aprendizado', caseNext: 'Pr\uFFFDximo passo'": "caseRole: 'Meu papel', caseStack: 'Stack', caseResult: 'Resultado / aprendizado', caseNext: 'Próximo passo'",
    "caseBack: '\u2190 Voltar para projetos'": "caseBack: '← Voltar para projetos'",
    "heroEyebrow: 'Desenvolvedor Full Stack em forma\uFFFDo'": "heroEyebrow: 'Desenvolvedor Full Stack em formação'",
    "Construo projetos web, software para desktop e integra\uFFFD\uFFFDes entre aplica\uFFFD\uFFFDes e servi\uFFFDos.": "Construo projetos web, software para desktop e integrações entre aplicações e serviços.",
    "Cada case deixa claro o que est\uFFFD implementado, em desenvolvimento ou planejado.": "Cada case deixa claro o que está implementado, em desenvolvimento ou planejado.",
    "Em evolu\uFFFDo cont\uFFFDnua": "Em evolução contínua",
    "Featured projects \u00b7 Sele\uFFFDo": "Featured projects · Seleção",
    "Desenvolvedor Full Stack em forma\uFFFDo": "Desenvolvedor Full Stack em formação",
    "Cases selecionados com contexto, stack e decis\uFFFDes.": "Cases selecionados com contexto, stack e decisões.",
    "viewCode: 'C\uFFFDdigo'": "viewCode: 'Código'",
}
for a,b in replacements.items():
    if a in s:
        s = s.replace(a,b)
        print('ok', a[:40])
    else:
        print('miss', a[:40])
p.write_text(s, encoding="utf-8", newline="\n")
