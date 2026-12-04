// Columns share a fixed order so a missing locale fails during the build.
export const languages = { 'pt-BR': 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch' };
const keys = Object.keys(languages);
const labels = {
  // UI / chrome
  skip: 'Pular para o conteúdo|Skip to content|Saltar al contenido|Aller au contenu|Zum Inhalt',
  home: 'Início|Home|Inicio|Accueil|Start',
  work: 'Projetos|Projects|Proyectos|Projets|Projekte',
  systems: 'Sistemas|Systems|Sistemas|Systèmes|Systeme',
  about: 'Sobre|About|Sobre mí|À propos|Über mich',
  contact: 'Contato|Contact|Contacto|Contact|Kontakt',
  menu: 'Menu|Menu|Menú|Menu|Menü',
  theme: 'Alternar tema|Switch theme|Cambiar tema|Changer de thème|Design wechseln',
  lang: 'Idioma|Language|Idioma|Langue|Sprache',
  top: 'Voltar ao topo|Back to top|Volver arriba|Retour en haut|Nach oben',
  copy: 'Copiar|Copy|Copiar|Copier|Kopieren',
  copied: 'Copiado|Copied|Copiado|Copié|Kopiert',
  open: 'Abrir em nova aba|Open in new tab|Abrir en nueva pestaña|Ouvrir dans un nouvel onglet|In neuem Tab öffnen',

  // Hero
  role: 'Desenvolvedor Full Stack|Full Stack Developer|Desarrollador Full Stack|Développeur Full Stack|Full-Stack-Entwickler',
  intro: 'Desenvolvo aplicações web, automações, ferramentas para desktop e sistemas para comunidades. Código, sistemas e software — esse é o meu foco.|I build web apps, automations, desktop tools and systems for communities. Code, systems and software — that’s my focus.|Desarrollo aplicaciones web, automatizaciones, herramientas de escritorio y sistemas para comunidades. Código, sistemas y software: ese es mi foco.|Je développe des applications web, des automatisations, des outils de bureau et des systèmes pour les communautés. Code, systèmes et logiciels, c’est mon cœur de métier.|Ich entwickle Webanwendungen, Automatisierungen, Desktop-Tools und Systeme für Communities. Code, Systeme und Software — das ist mein Fokus.',
  ctaWork: 'Ver projetos|See projects|Ver proyectos|Voir les projets|Projekte ansehen',
  ctaContact: 'Contato|Contact|Contacto|Contact|Kontakt',
  explore: 'Role para explorar|Scroll to explore|Desliza para explorar|Défiler pour explorer|Zum Entdecken scrollen',

  // Números
  numbersTitle: 'Em números|By the numbers|En números|En chiffres|In Zahlen',
  nWebsites: 'websites desenvolvidos|websites built|sitios web desarrollados|sites web développés|gebaute Websites',
  nSystems: 'sistemas empresariais privados|private enterprise systems|sistemas empresariales privados|systèmes d’entreprise privés|private Unternehmenssysteme',
  nLanguages: 'linguagens de programação|programming languages|lenguajes de programación|langages de programmation|Programmiersprachen',
  nCommunityYears: 'anos em comunidades (desde 2018)|years in communities (since 2018)|años en comunidades (desde 2018)|ans dans les communautés (depuis 2018)|Jahre in Communities (seit 2018)',

  // Linguagens
  languagesTitle: 'Linguagens de programação|Programming languages|Lenguajes de programación|Langages de programmation|Programmiersprachen',
  languagesLede: 'As ferramentas que uso para construir sistemas. Cada símbolo responde ao movimento — passe o cursor para ver nome e nível.|The tools I use to build systems. Each symbol reacts to motion — hover to see name and level.|Las herramientas que uso para construir sistemas. Cada símbolo reacciona al movimiento: pasa el cursor para ver nombre y nivel.|Les outils que j’utilise pour construire des systèmes. Chaque symbole réagit au mouvement — survolez pour voir le nom et le niveau.|Die Werkzeuge, mit denen ich Systeme baue. Jedes Symbol reagiert auf Bewegung — mit dem Cursor siehst du Name und Niveau.',
  lvlMaster: 'Domínio|Mastery|Dominio|Maîtrise|Beherrschung',
  lvlPractice: 'Prática recorrente|Recurring practice|Práctica habitual|Pratique régulière|Regelmäßige Praxis',
  lvlKnowledge: 'Conhecimento|Knowledge|Conocimiento|Connaissances|Grundkenntnisse',
  lvlAll: 'Conhecimento e uso|Knowledge and use|Conocimiento y uso|Connaissances et usage|Kenntnisse und Nutzung',
  hintHover: 'Passe o cursor sobre os símbolos|Hover over the symbols|Pasa el cursor sobre los símbolos|Survolez les symboles|Bewege den Cursor über die Symbole',

  // Projetos
  projectsTitle: 'Projetos principais|Featured projects|Proyectos principales|Projets principaux|Ausgewählte Projekte',
  projectsLede: 'Sistemas reais, de um painel financeiro a bots e automações. Cada card traz o problema, a stack e o que eu fiz.|Real systems, from a finance dashboard to bots and automations. Each card shows the problem, the stack and what I did.|Sistemas reales, de un panel financiero a bots y automatizaciones. Cada tarjeta muestra el problema, la stack y lo que hice.|Des systèmes concrets, d’un tableau de bord financier aux bots et automatisations. Chaque carte montre le problème, la stack et ce que j’ai fait.|Echte Systeme, vom Finanz-Dashboard bis zu Bots und Automatisierungen. Jede Karte zeigt Problem, Stack und was ich getan habe.',
  problem: 'Problema|Problem|Problema|Problème|Problem',
  stack: 'Stack|Stack|Stack|Stack|Stack',
  contribution: 'O que eu fiz|What I did|Lo que hice|Ce que j’ai fait|Was ich getan habe',
  readCase: 'Ver detalhes|View details|Ver detalles|Voir les détails|Details ansehen',
  plannedBadge: 'Planejado|Planned|Planeado|Planifié|Geplant',
  buildingBadge: 'Em desenvolvimento|In development|En desarrollo|En développement|In Entwicklung',

  // SVR
  svrEyebrow: 'Iniciativa · SVR Company|Initiative · SVR Company|Iniciativa · SVR Company|Initiative · SVR Company|Initiative · SVR Company',
  svrLede: 'Empresa de desenvolvimento de sistemas e bots personalizados, fundada por Storm e Vini. A SVR nasce da prática de construir e operar ferramentas para comunidades e negócios.|A company building custom systems and bots, founded by Storm and Vini. SVR comes from hands-on experience building and operating tools for communities and businesses.|Empresa de desarrollo de sistemas y bots personalizados, fundada por Storm y Vini. SVR nace de la práctica de construir y operar herramientas para comunidades y negocios.|Une entreprise de systèmes et bots sur mesure fondée par Storm et Vini. SVR naît de l’expérience concrète à construire et opérer des outils pour les communautés et les entreprises.|Ein Unternehmen für maßgeschneiderte Systeme und Bots, gegründet von Storm und Vini. SVR entsteht aus praktischer Erfahrung beim Bauen und Betreiben von Tools für Communities und Unternehmen.',
  svrProduct: 'Produtos|Products|Productos|Produits|Produkte',
  svrPhase: 'Fases|Phases|Fases|Phases|Phasen',
  svrImplemented: 'Implementado|Implemented|Implementado|Implémenté|Implementiert',
  svrPlanned: 'Planejado|Planned|Planeado|Planifié|Geplant',
  svrPhaseFoundation: 'Fundação|Foundation|Fundación|Fondation|Gründung',
  svrPhaseStructure: 'Estrutura|Structure|Estructura|Structure|Aufbau',
  svrPhaseAnalysis: 'Análise|Analysis|Análisis|Analyse|Analyse',
  svrPhaseValidation: 'Validação|Validation|Validación|Validation|Validierung',
  svrProductsLede: 'A SVR desenvolve e opera produtos próprios e sob medida para clientes.|SVR builds and operates custom and own products for clients.|SVR desarrolla y opera productos propios y a medida para clientes.|SVR développe et exploite des produits propres et sur mesure pour les clients.|SVR baut und betreibt eigene und maßgeschneiderte Produkte für Kunden.', 
  svrPreview: 'Ver site em construção|See the site under construction|Ver sitio en construcción|Voir le site en construction|Website im Aufbau ansehen',
  svrPreviewHint: 'Prévia pública da SVR Company|Public preview of SVR Company|Vista previa pública de SVR Company|Aperçu public de SVR Company|Öffentliche Vorschau von SVR Company',

  // Discord & Community Systems
  community: 'Discord & Community Systems|Discord & Community Systems|Discord & Community Systems|Discord & Community Systems|Discord & Community Systems',
  communityLede: 'Operar e automatizar comunidades em escala.|Operating and automating communities at scale.|Operar y automatizar comunidades a escala.|Opérer et automatiser des communautés à grande échelle.|Communities im großen Stil betreiben und automatisieren.',
  communityHistory: 'Desde 2018 atuo em comunidades do Discord: mais de 8 anos de experiência. Administrei mais de 35 comunidades, somando cerca de 15 milhões de membros, e atuei como staff em mais de 40 outras, também somando cerca de 15 milhões. Entre elas, servidores brasileiros como Goularte, It’s a Trap, Let’s Do It e a antiga VDP (encerrada). Essa vivência me deu base prática em moderação em escala, automação, segurança de comunidades e operação de equipes.|Since 2018 I have worked in Discord communities: over 8 years of experience. I administered more than 35 communities, adding up to about 15 million members, and worked as staff in more than 40 others, also adding up to about 15 million. Among them, Brazilian servers such as Goularte, It’s a Trap, Let’s Do It and the former VDP (now closed). That experience gave me a practical foundation in moderation at scale, automation, community security and team operations.|Desde 2018 trabajo en comunidades de Discord: más de 8 años de experiencia. Administré más de 35 comunidades, sumando unos 15 millones de miembros, y fui staff en más de 40 otras, también sumando unos 15 millones. Entre ellas, servidores brasileños como Goularte, It’s a Trap, Let’s Do It y la antigua VDP (cerrada). Esa experiencia me dio base práctica en moderación a escala, automatización, seguridad de comunidades y operación de equipos.|Depuis 2018, je travaille dans des communautés Discord : plus de 8 ans d’expérience. J’ai administré plus de 35 communautés, totalisant environ 15 millions de membres, et j’ai été staff dans plus de 40 autres, totalisant aussi environ 15 millions. Parmi elles, des serveurs brésiliens comme Goularte, It’s a Trap, Let’s Do It et l’ancienne VDP (fermée). Cette expérience m’a donné une base pratique en modération à grande échelle, automatisation, sécurité des communautés et opération d’équipes.|Seit 2018 arbeite ich in Discord-Communities: mehr als 8 Jahre Erfahrung. Ich habe mehr als 35 Communities verwaltet — zusammen rund 15 Millionen Mitglieder — und war Staff in mehr als 40 weiteren, ebenfalls rund 15 Millionen. Darunter brasilianische Server wie Goularte, It’s a Trap, Let’s Do It und das ehemalige VDP (geschlossen). Diese Erfahrung gab mir praktische Grundlagen in Moderation im großen Stil, Automatisierung, Community-Sicherheit und Team-Operation.',
  communityNote: 'Os totais somam membros de cada servidor, com possíveis repetições entre eles — não são membros únicos.|Totals add up each server’s members, with possible overlap between them — not unique members.|Los totales suman miembros de cada servidor, con posibles repeticiones entre ellos: no son miembros únicos.|Les totaux additionnent les membres de chaque serveur, avec doublons possibles — ce ne sont pas des membres uniques.|Die Summen addieren die Mitglieder jedes Servers, mit möglichen Überschneidungen — keine eindeutigen Mitglieder.',

  // Contato
  discuss: 'Vamos conversar?|Let’s talk.|¿Hablamos?|On en parle ?|Reden wir?',
  invitation: 'Me conte o que você quer construir, o que já existe e onde posso ajudar.|Tell me what you want to build, what you have so far and where I can help.|Cuéntame qué quieres construir, qué tienes y cómo puedo ayudar.|Parlez-moi de votre projet, de ce qui existe et de ce que je peux apporter.|Erzähl mir, was du bauen möchtest, was schon da ist und wo ich helfen kann.',
  emailLabel: 'E-mail|Email|Correo electrónico|E-mail|E-Mail',
  githubLabel: 'GitHub|GitHub|GitHub|GitHub|GitHub',
  discordLabel: 'Discord · @nlyny|Discord · @nlyny|Discord · @nlyny|Discord · @nlyny|Discord · @nlyny',

  // case study shared
  context: 'Contexto|Context|Contexto|Contexte|Kontext',
  solution: 'Solução|Solution|Solución|Solution|Lösung',
  decisions: 'Decisões técnicas|Technical decisions|Decisiones técnicas|Choix techniques|Technische Entscheidungen',
  next: 'Próximo projeto|Next project|Siguiente proyecto|Projet suivant|Nächstes Projekt',
  allWork: 'Todos os projetos|All projects|Todos los proyectos|Tous les projets|Alle Projekte',
};
const columns = Object.entries(labels).map(([k, v]) => {
  const words = v.split('|');
  if (words.length !== keys.length) throw new Error('Missing translation for ' + k);
  return [k, words];
});
export function strings(locale) {
  const position = Math.max(0, keys.indexOf(locale));
  return Object.fromEntries(columns.map(([key, values]) => [key, values[position]]));
}
export function local(obj, locale) {
  return obj[locale === 'pt-BR' ? 'pt' : locale] || obj.pt;
}
