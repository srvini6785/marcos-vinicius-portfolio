(() => {
  const supported = ['pt-BR', 'en', 'es', 'fr', 'de'];
  const STORAGE_KEY = 'mv-portfolio-language';

  const messages = {
    'pt-BR': {
      themeLight: 'Tema claro', themeDark: 'Tema escuro',
      themeAriaLight: 'Mudar para tema claro', themeAriaDark: 'Mudar para tema escuro',
      copied: 'Copiado', copyDiscord: 'Copiar @nlyny', copyFallback: '@nlyny',
      status_online: 'ONLINE', status_idle: 'AUSENTE', status_dnd: 'NÃO PERTURBE', status_offline: 'OFFLINE',
      statusStale: 'ÚLTIMO STATUS · BOT OFFLINE', statusWaiting: 'AGUARDANDO PRESENÇA', statusUnavailable: 'STATUS INDISPONÍVEL',
      discordHandle: '@nlyny', discordLoading: 'Buscando status...', discordMeta: 'Status e atividade via bot próprio',
      discordCta: 'Abrir perfil Discord',
      contactLabel: 'DISCORD', activityNone: 'Nenhuma atividade pública no momento.',
      discordProfile: 'Perfil no Discord',
      filterAll: 'Todos', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'Integrações',
      filterOne: ' projeto exibido', filterMany: ' projetos exibidos',
      cmdK: 'Buscar...', cmdKTitle: 'Paleta de comandos', cmdKPlaceholder: 'Ir para página, projeto ou ação...',
      cmdNoResults: 'Nenhum resultado', cmdPages: 'Páginas', cmdProjects: 'Projetos', cmdActions: 'Ações',
      cmdTheme: 'Alternar tema', cmdLang: 'Mudar idioma', cmdTop: 'Voltar ao topo',
      caseChallenge: 'O desafio', caseSolution: 'A solução', caseStack: 'Stack', caseDecisions: 'Decisões técnicas',
      caseLearned: 'O que aprendi', caseNext: 'Próximos passos', caseGallery: 'Galeria', caseLinks: 'Links',
      caseBack: 'Todos os projetos', caseNotFound: 'Case não encontrado',
      available: 'Disponível para oportunidades', heroRole: 'Desenvolvedor Full Stack em formação',
      viewProjects: 'Ver projetos', contactMe: 'Falar comigo',
      featuredLabel: 'Projetos em destaque', featuredSub: 'Cases selecionados com contexto, stack e decisões.',
      viewCase: 'Ver case', viewCode: 'Código', viewDemo: 'Demo',
      scrollHint: 'Role para explorar',
    },
    en: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training · 17 · Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services — with clear scope, visual polish, and respect for what is actually implemented.",
    heroCta: "View projects",
    heroSecondary: "Get in touch",
    heroScroll: "Scroll to explore",
    heroNote: "Available for freelance, collaborations, and remote opportunities.",
    workKicker: "Selected work",
    workTitle: "Projects with context, not an empty showcase.",
    workLead: "Each case shows what exists, the real stage, and the role I played.",
    allProjects: "View all projects",
    capKicker: "Capabilities",
    capTitle: "From front to desktop, with integration in between.",
    capLead: "A full-stack foundation in progress, applied in real, public projects.",
    capFrontendTitle: "Web interfaces",
    capFrontendDesc: "Landing pages, portfolios, and responsive interfaces with attention to hierarchy, accessibility, and polish.",
    capBackendTitle: "Integrations & APIs",
    capBackendDesc: "Discord bots, HTTP APIs, persistence, and automations that connect services reliably.",
    capDesktopTitle: "Desktop software",
    capDesktopDesc: "Windows tools with C#/.NET, system integration, and practical workflows.",
    capArchTitle: "Architecture & product",
    capArchDesc: "Project organization, documentation, scope decisions, and care for what is promised.",
    svrKicker: "Founding initiative",
    svrTitle: "SVR",
    svrLead: "An initiative in the founding phase, focused on defining scope, priorities, and initial decisions with care. No premature promises.",
    svrCta: "Learn about SVR",
    contactKicker: "Contact",
    contactTitle: "Let's build something solid.",
    contactLead: "Open to freelance, collaborations, and opportunities. I respond with clarity about scope and timeline.",
    contactCta: "Talk to me",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send message",
    formDirect: "Or reach out directly",
    projectsPageTitle: "Projects",
    projectsPageLead: "Software cases with clear scope, stage, and contribution. No inflated promises.",
    filterAll: "All",
    filterWeb: "Web",
    filterDesktop: "Desktop",
    filterIntegrations: "Integrations",
    filterSystems: "Systems",
    caseProblem: "Problem",
    caseSolution: "Solution",
    caseStack: "Stack",
    caseRole: "My role",
    caseStatus: "Status",
    caseHighlights: "Highlights",
    caseLinks: "Links",
    caseGallery: "Gallery",
    casePrev: "Previous project",
    caseNext: "Next project",
    caseBack: "All projects",
    aboutPageTitle: "About & Capabilities",
    aboutPageLead: "Who I am, how I work, and what technologies I build with.",
    aboutBioTitle: "About",
    aboutBioP1: "I'm Marcos Vinicius, a full stack developer in training, 17, Brazil. I build web, desktop, and integration projects with focus on clarity, polish, and honest scope.",
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned — without inflating stage.",
    aboutStackTitle: "Stack & Tools",
    aboutProcessTitle: "How I work",
    aboutProcess1: "I understand the problem before choosing the tool.",
    aboutProcess2: "I define realistic scope and deliver in verifiable steps.",
    aboutProcess3: "I document decisions and keep projects easy to maintain.",
    contactPageTitle: "Contact",
    contactPageLead: "Got a project, idea, or opportunity? Reach out.",
    contactDiscord: "Discord",
    contactEmail: "Email",
    contactGithub: "GitHub",
    contactLinkedin: "LinkedIn",
    notFoundTitle: "Page not found",
    notFoundDesc: "The path you tried to open does not exist or has been moved.",
    notFoundCta: "Back to home",
    viewCase: "View case",
    implemented: "Implemented",
    inDev: "In development",
    prototype: "Prototype",
    planned: "Planned",
    footerRights: "All rights reserved.",
    footerBuilt: "Designed and built by Marcos Vinicius.",
    skipToContent: "Skip to content",
      themeLight: 'Light theme', themeDark: 'Dark theme',
      themeAriaLight: 'Switch to light theme', themeAriaDark: 'Switch to dark theme',
      copied: 'Copied', copyDiscord: 'Copy @nlyny', copyFallback: '@nlyny',
      status_online: 'ONLINE', status_idle: 'IDLE', status_dnd: 'DO NOT DISTURB', status_offline: 'OFFLINE',
      statusStale: 'LAST STATUS · BOT OFFLINE', statusWaiting: 'WAITING FOR PRESENCE', statusUnavailable: 'STATUS UNAVAILABLE',
      discordHandle: '@nlyny', discordLoading: 'Fetching status...', discordMeta: 'Status and activity via custom bot',
      discordCta: 'Open Discord profile',
      contactLabel: 'DISCORD', activityNone: 'No public activity right now.',
      discordProfile: 'Discord profile',
      filterAll: 'All', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'Integrations',
      filterOne: ' project shown', filterMany: ' projects shown',
      cmdK: 'Search...', cmdKTitle: 'Command palette', cmdKPlaceholder: 'Go to page, project or action...',
      cmdNoResults: 'No results', cmdPages: 'Pages', cmdProjects: 'Projects', cmdActions: 'Actions',
      cmdTheme: 'Toggle theme', cmdLang: 'Change language', cmdTop: 'Back to top',
      caseChallenge: 'The challenge', caseSolution: 'The solution', caseStack: 'Stack', caseDecisions: 'Technical decisions',
      caseLearned: 'What I learned', caseNext: 'Next steps', caseGallery: 'Gallery', caseLinks: 'Links',
      caseBack: 'All projects', caseNotFound: 'Case not found',
      available: 'Available for opportunities', heroRole: 'Full-Stack Developer in Training',
      viewProjects: 'View projects', contactMe: 'Get in touch',
      featuredLabel: 'Featured projects', featuredSub: 'Selected cases with context, stack, and decisions.',
      viewCase: 'View case', viewCode: 'Code', viewDemo: 'Demo',
      scrollHint: 'Scroll to explore',
    },
    es: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training · 17 · Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services — with clear scope, visual polish, and respect for what is actually implemented.",
    heroCta: "View projects",
    heroSecondary: "Get in touch",
    heroScroll: "Scroll to explore",
    heroNote: "Available for freelance, collaborations, and remote opportunities.",
    workKicker: "Selected work",
    workTitle: "Projects with context, not an empty showcase.",
    workLead: "Each case shows what exists, the real stage, and the role I played.",
    allProjects: "View all projects",
    capKicker: "Capabilities",
    capTitle: "From front to desktop, with integration in between.",
    capLead: "A full-stack foundation in progress, applied in real, public projects.",
    capFrontendTitle: "Web interfaces",
    capFrontendDesc: "Landing pages, portfolios, and responsive interfaces with attention to hierarchy, accessibility, and polish.",
    capBackendTitle: "Integrations & APIs",
    capBackendDesc: "Discord bots, HTTP APIs, persistence, and automations that connect services reliably.",
    capDesktopTitle: "Desktop software",
    capDesktopDesc: "Windows tools with C#/.NET, system integration, and practical workflows.",
    capArchTitle: "Architecture & product",
    capArchDesc: "Project organization, documentation, scope decisions, and care for what is promised.",
    svrKicker: "Founding initiative",
    svrTitle: "SVR",
    svrLead: "An initiative in the founding phase, focused on defining scope, priorities, and initial decisions with care. No premature promises.",
    svrCta: "Learn about SVR",
    contactKicker: "Contact",
    contactTitle: "Let's build something solid.",
    contactLead: "Open to freelance, collaborations, and opportunities. I respond with clarity about scope and timeline.",
    contactCta: "Talk to me",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send message",
    formDirect: "Or reach out directly",
    projectsPageTitle: "Projects",
    projectsPageLead: "Software cases with clear scope, stage, and contribution. No inflated promises.",
    filterAll: "All",
    filterWeb: "Web",
    filterDesktop: "Desktop",
    filterIntegrations: "Integrations",
    filterSystems: "Systems",
    caseProblem: "Problem",
    caseSolution: "Solution",
    caseStack: "Stack",
    caseRole: "My role",
    caseStatus: "Status",
    caseHighlights: "Highlights",
    caseLinks: "Links",
    caseGallery: "Gallery",
    casePrev: "Previous project",
    caseNext: "Next project",
    caseBack: "All projects",
    aboutPageTitle: "About & Capabilities",
    aboutPageLead: "Who I am, how I work, and what technologies I build with.",
    aboutBioTitle: "About",
    aboutBioP1: "I'm Marcos Vinicius, a full stack developer in training, 17, Brazil. I build web, desktop, and integration projects with focus on clarity, polish, and honest scope.",
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned — without inflating stage.",
    aboutStackTitle: "Stack & Tools",
    aboutProcessTitle: "How I work",
    aboutProcess1: "I understand the problem before choosing the tool.",
    aboutProcess2: "I define realistic scope and deliver in verifiable steps.",
    aboutProcess3: "I document decisions and keep projects easy to maintain.",
    contactPageTitle: "Contact",
    contactPageLead: "Got a project, idea, or opportunity? Reach out.",
    contactDiscord: "Discord",
    contactEmail: "Email",
    contactGithub: "GitHub",
    contactLinkedin: "LinkedIn",
    notFoundTitle: "Page not found",
    notFoundDesc: "The path you tried to open does not exist or has been moved.",
    notFoundCta: "Back to home",
    viewCase: "View case",
    implemented: "Implemented",
    inDev: "In development",
    prototype: "Prototype",
    planned: "Planned",
    footerRights: "All rights reserved.",
    footerBuilt: "Designed and built by Marcos Vinicius.",
    skipToContent: "Skip to content",
      themeLight: 'Tema claro', themeDark: 'Tema oscuro',
      themeAriaLight: 'Cambiar al tema claro', themeAriaDark: 'Cambiar al tema oscuro',
      copied: 'Copiado', copyDiscord: 'Copiar @nlyny', copyFallback: '@nlyny',
      status_online: 'EN LÍNEA', status_idle: 'AUSENTE', status_dnd: 'NO MOLESTAR', status_offline: 'DESCONECTADO',
      statusStale: 'ÚLTIMO ESTADO · BOT DESCONECTADO', statusWaiting: 'ESPERANDO PRESENCIA', statusUnavailable: 'ESTADO NO DISPONIBLE',
      discordHandle: '@nlyny', discordLoading: 'Buscando estado...', discordMeta: 'Estado y actividad vía bot propio',
      discordCta: 'Abrir perfil de Discord',
      contactLabel: 'DISCORD', activityNone: 'Sin actividad pública por ahora.',
      discordProfile: 'Perfil de Discord',
      filterAll: 'Todos', filterWeb: 'Web', filterDesktop: 'Escritorio', filterIntegrations: 'Integraciones',
      filterOne: ' proyecto mostrado', filterMany: ' proyectos mostrados',
      cmdK: 'Buscar...', cmdKTitle: 'Paleta de comandos', cmdKPlaceholder: 'Ir a página, proyecto o acción...',
      cmdNoResults: 'Sin resultados', cmdPages: 'Páginas', cmdProjects: 'Proyectos', cmdActions: 'Acciones',
      cmdTheme: 'Cambiar tema', cmdLang: 'Cambiar idioma', cmdTop: 'Volver arriba',
      caseChallenge: 'El desafío', caseSolution: 'La solución', caseStack: 'Stack', caseDecisions: 'Decisiones técnicas',
      caseLearned: 'Lo que aprendí', caseNext: 'Próximos pasos', caseGallery: 'Galería', caseLinks: 'Enlaces',
      caseBack: 'Todos los proyectos', caseNotFound: 'Caso no encontrado',
      available: 'Disponible para oportunidades', heroRole: 'Desarrollador Full Stack en formación',
      viewProjects: 'Ver proyectos', contactMe: 'Contactarme',
      featuredLabel: 'Proyectos destacados', featuredSub: 'Casos seleccionados con contexto, stack y decisiones.',
      viewCase: 'Ver caso', viewCode: 'Código', viewDemo: 'Demo',
      scrollHint: 'Desplázate para explorar',
    },
    fr: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training · 17 · Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services — with clear scope, visual polish, and respect for what is actually implemented.",
    heroCta: "View projects",
    heroSecondary: "Get in touch",
    heroScroll: "Scroll to explore",
    heroNote: "Available for freelance, collaborations, and remote opportunities.",
    workKicker: "Selected work",
    workTitle: "Projects with context, not an empty showcase.",
    workLead: "Each case shows what exists, the real stage, and the role I played.",
    allProjects: "View all projects",
    capKicker: "Capabilities",
    capTitle: "From front to desktop, with integration in between.",
    capLead: "A full-stack foundation in progress, applied in real, public projects.",
    capFrontendTitle: "Web interfaces",
    capFrontendDesc: "Landing pages, portfolios, and responsive interfaces with attention to hierarchy, accessibility, and polish.",
    capBackendTitle: "Integrations & APIs",
    capBackendDesc: "Discord bots, HTTP APIs, persistence, and automations that connect services reliably.",
    capDesktopTitle: "Desktop software",
    capDesktopDesc: "Windows tools with C#/.NET, system integration, and practical workflows.",
    capArchTitle: "Architecture & product",
    capArchDesc: "Project organization, documentation, scope decisions, and care for what is promised.",
    svrKicker: "Founding initiative",
    svrTitle: "SVR",
    svrLead: "An initiative in the founding phase, focused on defining scope, priorities, and initial decisions with care. No premature promises.",
    svrCta: "Learn about SVR",
    contactKicker: "Contact",
    contactTitle: "Let's build something solid.",
    contactLead: "Open to freelance, collaborations, and opportunities. I respond with clarity about scope and timeline.",
    contactCta: "Talk to me",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send message",
    formDirect: "Or reach out directly",
    projectsPageTitle: "Projects",
    projectsPageLead: "Software cases with clear scope, stage, and contribution. No inflated promises.",
    filterAll: "All",
    filterWeb: "Web",
    filterDesktop: "Desktop",
    filterIntegrations: "Integrations",
    filterSystems: "Systems",
    caseProblem: "Problem",
    caseSolution: "Solution",
    caseStack: "Stack",
    caseRole: "My role",
    caseStatus: "Status",
    caseHighlights: "Highlights",
    caseLinks: "Links",
    caseGallery: "Gallery",
    casePrev: "Previous project",
    caseNext: "Next project",
    caseBack: "All projects",
    aboutPageTitle: "About & Capabilities",
    aboutPageLead: "Who I am, how I work, and what technologies I build with.",
    aboutBioTitle: "About",
    aboutBioP1: "I'm Marcos Vinicius, a full stack developer in training, 17, Brazil. I build web, desktop, and integration projects with focus on clarity, polish, and honest scope.",
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned — without inflating stage.",
    aboutStackTitle: "Stack & Tools",
    aboutProcessTitle: "How I work",
    aboutProcess1: "I understand the problem before choosing the tool.",
    aboutProcess2: "I define realistic scope and deliver in verifiable steps.",
    aboutProcess3: "I document decisions and keep projects easy to maintain.",
    contactPageTitle: "Contact",
    contactPageLead: "Got a project, idea, or opportunity? Reach out.",
    contactDiscord: "Discord",
    contactEmail: "Email",
    contactGithub: "GitHub",
    contactLinkedin: "LinkedIn",
    notFoundTitle: "Page not found",
    notFoundDesc: "The path you tried to open does not exist or has been moved.",
    notFoundCta: "Back to home",
    viewCase: "View case",
    implemented: "Implemented",
    inDev: "In development",
    prototype: "Prototype",
    planned: "Planned",
    footerRights: "All rights reserved.",
    footerBuilt: "Designed and built by Marcos Vinicius.",
    skipToContent: "Skip to content",
      themeLight: 'Thème clair', themeDark: 'Thème sombre',
      themeAriaLight: 'Passer au thème clair', themeAriaDark: 'Passer au thème sombre',
      copied: 'Copié', copyDiscord: 'Copier @nlyny', copyFallback: '@nlyny',
      status_online: 'EN LIGNE', status_idle: 'INACTIF', status_dnd: 'NE PAS DÉRANGER', status_offline: 'HORS LIGNE',
      statusStale: 'DERNIER STATUT · BOT HORS LIGNE', statusWaiting: 'EN ATTENTE DE PRÉSENCE', statusUnavailable: 'STATUT INDISPONIBLE',
      discordHandle: '@nlyny', discordLoading: 'Récupération du statut...', discordMeta: 'Statut et activité via bot dédié',
      discordCta: 'Ouvrir le profil Discord',
      contactLabel: 'DISCORD', activityNone: 'Aucune activité publique pour le moment.',
      discordProfile: 'Profil Discord',
      filterAll: 'Tous', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'Intégrations',
      filterOne: ' projet affiché', filterMany: ' projets affichés',
      cmdK: 'Rechercher...', cmdKTitle: 'Palette de commandes', cmdKPlaceholder: 'Aller à une page, projet ou action...',
      cmdNoResults: 'Aucun résultat', cmdPages: 'Pages', cmdProjects: 'Projets', cmdActions: 'Actions',
      cmdTheme: 'Changer de thème', cmdLang: 'Changer de langue', cmdTop: 'Retour en haut',
      caseChallenge: 'Le défi', caseSolution: 'La solution', caseStack: 'Stack', caseDecisions: 'Décisions techniques',
      caseLearned: 'Ce que j\'ai appris', caseNext: 'Prochaines étapes', caseGallery: 'Galerie', caseLinks: 'Liens',
      caseBack: 'Tous les projets', caseNotFound: 'Cas non trouvé',
      available: 'Disponible pour des opportunités', heroRole: 'Développeur Full Stack en formation',
      viewProjects: 'Voir les projets', contactMe: 'Me contacter',
      featuredLabel: 'Projets en vedette', featuredSub: 'Cas sélectionnés avec contexte, stack et décisions.',
      viewCase: 'Voir le cas', viewCode: 'Code', viewDemo: 'Démo',
      scrollHint: 'Faites défiler pour explorer',
    },
    de: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training · 17 · Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services — with clear scope, visual polish, and respect for what is actually implemented.",
    heroCta: "View projects",
    heroSecondary: "Get in touch",
    heroScroll: "Scroll to explore",
    heroNote: "Available for freelance, collaborations, and remote opportunities.",
    workKicker: "Selected work",
    workTitle: "Projects with context, not an empty showcase.",
    workLead: "Each case shows what exists, the real stage, and the role I played.",
    allProjects: "View all projects",
    capKicker: "Capabilities",
    capTitle: "From front to desktop, with integration in between.",
    capLead: "A full-stack foundation in progress, applied in real, public projects.",
    capFrontendTitle: "Web interfaces",
    capFrontendDesc: "Landing pages, portfolios, and responsive interfaces with attention to hierarchy, accessibility, and polish.",
    capBackendTitle: "Integrations & APIs",
    capBackendDesc: "Discord bots, HTTP APIs, persistence, and automations that connect services reliably.",
    capDesktopTitle: "Desktop software",
    capDesktopDesc: "Windows tools with C#/.NET, system integration, and practical workflows.",
    capArchTitle: "Architecture & product",
    capArchDesc: "Project organization, documentation, scope decisions, and care for what is promised.",
    svrKicker: "Founding initiative",
    svrTitle: "SVR",
    svrLead: "An initiative in the founding phase, focused on defining scope, priorities, and initial decisions with care. No premature promises.",
    svrCta: "Learn about SVR",
    contactKicker: "Contact",
    contactTitle: "Let's build something solid.",
    contactLead: "Open to freelance, collaborations, and opportunities. I respond with clarity about scope and timeline.",
    contactCta: "Talk to me",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSend: "Send message",
    formDirect: "Or reach out directly",
    projectsPageTitle: "Projects",
    projectsPageLead: "Software cases with clear scope, stage, and contribution. No inflated promises.",
    filterAll: "All",
    filterWeb: "Web",
    filterDesktop: "Desktop",
    filterIntegrations: "Integrations",
    filterSystems: "Systems",
    caseProblem: "Problem",
    caseSolution: "Solution",
    caseStack: "Stack",
    caseRole: "My role",
    caseStatus: "Status",
    caseHighlights: "Highlights",
    caseLinks: "Links",
    caseGallery: "Gallery",
    casePrev: "Previous project",
    caseNext: "Next project",
    caseBack: "All projects",
    aboutPageTitle: "About & Capabilities",
    aboutPageLead: "Who I am, how I work, and what technologies I build with.",
    aboutBioTitle: "About",
    aboutBioP1: "I'm Marcos Vinicius, a full stack developer in training, 17, Brazil. I build web, desktop, and integration projects with focus on clarity, polish, and honest scope.",
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned — without inflating stage.",
    aboutStackTitle: "Stack & Tools",
    aboutProcessTitle: "How I work",
    aboutProcess1: "I understand the problem before choosing the tool.",
    aboutProcess2: "I define realistic scope and deliver in verifiable steps.",
    aboutProcess3: "I document decisions and keep projects easy to maintain.",
    contactPageTitle: "Contact",
    contactPageLead: "Got a project, idea, or opportunity? Reach out.",
    contactDiscord: "Discord",
    contactEmail: "Email",
    contactGithub: "GitHub",
    contactLinkedin: "LinkedIn",
    notFoundTitle: "Page not found",
    notFoundDesc: "The path you tried to open does not exist or has been moved.",
    notFoundCta: "Back to home",
    viewCase: "View case",
    implemented: "Implemented",
    inDev: "In development",
    prototype: "Prototype",
    planned: "Planned",
    footerRights: "All rights reserved.",
    footerBuilt: "Designed and built by Marcos Vinicius.",
    skipToContent: "Skip to content",
      themeLight: 'Helles Design', themeDark: 'Dunkles Design',
      themeAriaLight: 'Zum hellen Design wechseln', themeAriaDark: 'Zum dunklen Design wechseln',
      copied: 'Kopiert', copyDiscord: '@nlyny kopieren', copyFallback: '@nlyny',
      status_online: 'ONLINE', status_idle: 'ABWESEND', status_dnd: 'BITTE NICHT STÖREN', status_offline: 'OFFLINE',
      statusStale: 'LETZTER STATUS · BOT OFFLINE', statusWaiting: 'WARTE AUF PRÄSENZ', statusUnavailable: 'STATUS NICHT VERFÜGBAR',
      discordHandle: '@nlyny', discordLoading: 'Status wird abgerufen...', discordMeta: 'Status und Aktivität über eigenen Bot',
      discordCta: 'Discord-Profil öffnen',
      contactLabel: 'DISCORD', activityNone: 'Gerade keine öffentliche Aktivität.',
      discordProfile: 'Discord-Profil',
      filterAll: 'Alle', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'Integrationen',
      filterOne: ' Projekt angezeigt', filterMany: ' Projekte angezeigt',
      cmdK: 'Suchen...', cmdKTitle: 'Befehlspalette', cmdKPlaceholder: 'Zu Seite, Projekt oder Aktion...',
      cmdNoResults: 'Keine Ergebnisse', cmdPages: 'Seiten', cmdProjects: 'Projekte', cmdActions: 'Aktionen',
      cmdTheme: 'Design wechseln', cmdLang: 'Sprache ändern', cmdTop: 'Nach oben',
      caseChallenge: 'Die Herausforderung', caseSolution: 'Die Lösung', caseStack: 'Stack', caseDecisions: 'Technische Entscheidungen',
      caseLearned: 'Was ich gelernt habe', caseNext: 'Nächste Schritte', caseGallery: 'Galerie', caseLinks: 'Links',
      caseBack: 'Alle Projekte', caseNotFound: 'Fall nicht gefunden',
      available: 'Verfügbar für Möglichkeiten', heroRole: 'Full-Stack-Entwickler in Ausbildung',
      viewProjects: 'Projekte ansehen', contactMe: 'Kontakt aufnehmen',
      featuredLabel: 'Ausgewählte Projekte', featuredSub: 'Ausgewählte Cases mit Kontext, Stack und Entscheidungen.',
      viewCase: 'Case ansehen', viewCode: 'Code', viewDemo: 'Demo',
      scrollHint: 'Scrollen zum Entdecken',
    },
  };

  // --- legacy row-based translation (keeps old pages working) ---
  const rows = [
    ['Pular para o conteúdo', 'Skip to content', 'Saltar al contenido', 'Aller au contenu', 'Zum Inhalt springen'],
    ['Menu', 'Menu', 'Menú', 'Menu', 'Menü'],
    ['Início', 'Home', 'Inicio', 'Accueil', 'Start'],
    ['Projetos', 'Projects', 'Proyectos', 'Projets', 'Projekte'],
    ['Sistemas', 'Systems', 'Sistemas', 'Systèmes', 'Systeme'],
    ['Contato', 'Contact', 'Contacto', 'Contact', 'Kontakt'],
    ['VOLTAR AO TOPO ↑', 'BACK TO TOP ↑', 'VOLVER ARRIBA ↑', 'RETOUR EN HAUT ↑', 'NACH OBEN ↑'],
  ];
  const dictionaries = {};
  rows.forEach(([pt, en, es, fr, de]) => {
    dictionaries.en ??= {}; dictionaries.es ??= {}; dictionaries.fr ??= {}; dictionaries.de ??= {};
    dictionaries.en[pt] = en; dictionaries.es[pt] = es; dictionaries.fr[pt] = fr; dictionaries.de[pt] = de;
  });
  // Keep legacy aria/metadata support for old pages
  const ariaTranslations = {
    'Navegação principal': { en: 'Main navigation', es: 'Navegación principal', fr: 'Navigation principale', de: 'Hauptnavigation' },
    'Selecionar idioma': { en: 'Select language', es: 'Seleccionar idioma', fr: 'Sélectionner la langue', de: 'Sprache auswählen' },
    'Redes sociais': { en: 'Social links', es: 'Redes sociales', fr: 'Réseaux sociaux', de: 'Soziale Links' },
    'Abrir perfil no Discord': { en: 'Open Discord profile', es: 'Abrir perfil de Discord', fr: 'Ouvrir le profil Discord', de: 'Discord-Profil öffnen' },
    'Copiar @nlyny': { en: 'Copy @nlyny', es: 'Copiar @nlyny', fr: 'Copier @nlyny', de: '@nlyny kopieren' },
    'Filtrar projetos': { en: 'Filter projects', es: 'Filtrar proyectos', fr: 'Filtrer les projets', de: 'Projekte filtern' },
  };
  const metadata = {
    'index.html': {
      'pt-BR': ['Marcos Vinicius — Desenvolvedor Full Stack', 'Portfólio de Marcos Vinicius. Desenvolvimento web, software para desktop e integrações, com cases, processo e contato direto.', 'Marcos Vinicius — Desenvolvedor Full Stack', 'Desenvolvedor full stack em formação. Cases reais, processo claro e contato direto.'],
      en: ['Marcos Vinicius — Full-Stack Developer', 'Portfolio of Marcos Vinicius. Web development, desktop software, and integrations with cases, process, and direct contact.', 'Marcos Vinicius — Full-Stack Developer', 'Full-stack developer in training. Real cases, clear process, direct contact.'],
      es: ['Marcos Vinicius — Desarrollador Full Stack', 'Portafolio de Marcos Vinicius. Desarrollo web, software de escritorio e integraciones con casos, proceso y contacto directo.', 'Marcos Vinicius — Desarrollador Full Stack', 'Desarrollador full stack en formación. Casos reales, proceso claro y contacto directo.'],
      fr: ['Marcos Vinicius — Développeur Full Stack', 'Portfolio de Marcos Vinicius. Développement web, logiciels desktop et intégrations avec cas, processus et contact direct.', 'Marcos Vinicius — Développeur Full Stack', 'Développeur full stack en formation. Cas réels, processus clair, contact direct.'],
      de: ['Marcos Vinicius — Full-Stack-Entwickler', 'Portfolio von Marcos Vinicius. Webentwicklung, Desktop-Software und Integrationen mit Cases, Prozess und direktem Kontakt.', 'Marcos Vinicius — Full-Stack-Entwickler', 'Full-Stack-Entwickler in Ausbildung. Echte Cases, klarer Prozess, direkter Kontakt.'],
    },
    'projetos.html': {
      'pt-BR': ['Projetos | Marcos Vinicius', 'Cases de software: web, desktop e integrações com contexto, stack e decisões.', 'Projetos | Marcos Vinicius', 'Cases de software com contexto, stack e decisões.'],
      en: ['Projects | Marcos Vinicius', 'Software cases: web, desktop, and integrations with context, stack, and decisions.', 'Projects | Marcos Vinicius', 'Software cases with context, stack, and decisions.'],
      es: ['Proyectos | Marcos Vinicius', 'Casos de software: web, escritorio e integraciones con contexto, stack y decisiones.', 'Proyectos | Marcos Vinicius', 'Casos de software con contexto, stack y decisiones.'],
      fr: ['Projets | Marcos Vinicius', 'Cas logiciels : web, desktop et intégrations avec contexte, stack et décisions.', 'Projets | Marcos Vinicius', 'Cas logiciels avec contexte, stack et décisions.'],
      de: ['Projekte | Marcos Vinicius', 'Software-Cases: Web, Desktop und Integrationen mit Kontext, Stack und Entscheidungen.', 'Projekte | Marcos Vinicius', 'Software-Cases mit Kontext, Stack und Entscheidungen.'],
    },
    'contato.html': {
      'pt-BR': ['Contato | Marcos Vinicius', 'Fale com Marcos Vinicius no Discord ou veja o perfil completo.', 'Contato | Marcos Vinicius', 'Contato direto via Discord.'],
      en: ['Contact | Marcos Vinicius', 'Reach Marcos Vinicius on Discord or view the full profile.', 'Contact | Marcos Vinicius', 'Direct contact via Discord.'],
      es: ['Contacto | Marcos Vinicius', 'Contacta a Marcos Vinicius en Discord o ve el perfil completo.', 'Contacto | Marcos Vinicius', 'Contacto directo por Discord.'],
      fr: ['Contact | Marcos Vinicius', 'Contactez Marcos Vinicius sur Discord ou consultez le profil complet.', 'Contact | Marcos Vinicius', 'Contact direct via Discord.'],
      de: ['Kontakt | Marcos Vinicius', 'Erreiche Marcos Vinicius auf Discord oder sieh dir das Profil an.', 'Kontakt | Marcos Vinicius', 'Direkter Kontakt über Discord.'],
    },
    '404.html': {
      'pt-BR': ['Página não encontrada | Marcos Vinicius', 'A página que você procurou não existe.', '404 | Marcos Vinicius', 'Página não encontrada.'],
      en: ['Page not found | Marcos Vinicius', 'The page you requested does not exist.', '404 | Marcos Vinicius', 'Page not found.'],
      es: ['Página no encontrada | Marcos Vinicius', 'La página que buscaste no existe.', '404 | Marcos Vinicius', 'Página no encontrada.'],
      fr: ['Page introuvable | Marcos Vinicius', 'La page demandée n\'existe pas.', '404 | Marcos Vinicius', 'Page introuvable.'],
      de: ['Seite nicht gefunden | Marcos Vinicius', 'Die angeforderte Seite existiert nicht.', '404 | Marcos Vinicius', 'Seite nicht gefunden.'],
    },
  };

  function resolveLocale(value) {
    if (!value) return null;
    const n = value.toLowerCase();
    if (n.startsWith('pt')) return 'pt-BR';
    if (n.startsWith('en')) return 'en';
    if (n.startsWith('es')) return 'es';
    if (n.startsWith('fr')) return 'fr';
    if (n.startsWith('de')) return 'de';
    return null;
  }

  let savedLocale = null;
  try { savedLocale = localStorage.getItem(STORAGE_KEY); } catch {}
  const locale = resolveLocale(savedLocale) || resolveLocale(navigator.language) || 'pt-BR';
  const dict = dictionaries[locale] || {};

  function translateTextNodes(root) {
    if (locale === 'pt-BR') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const value = node.nodeValue;
      const trimmed = value.trim();
      const translated = dict[trimmed];
      if (!translated) continue;
      const leading = value.match(/^\s*/)[0];
      const trailing = value.match(/\s*$/)[0];
      node.nodeValue = leading + translated + trailing;
    }
  }

  function translateAttributes(root) {
    if (locale === 'pt-BR') return;
    root.querySelectorAll('[aria-label]').forEach((el) => {
      const t = ariaTranslations[el.getAttribute('aria-label')]?.[locale];
      if (t) el.setAttribute('aria-label', t);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const t = messages[locale]?.[key] || messages['pt-BR'][key];
      if (t) el.setAttribute('placeholder', t);
    });
  }

  function translateDataI18n(root) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const t = messages[locale]?.[key] || messages['pt-BR'][key];
      if (t) el.textContent = t;
    });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const t = messages[locale]?.[key] || messages['pt-BR'][key];
      if (t) el.innerHTML = t;
    });
  }

  function apply(root = document.body) {
    translateDataI18n(root);
    translateTextNodes(root);
    translateAttributes(root);
  }

  document.documentElement.lang = locale;
  document.body.dataset.locale = locale;
  apply(document.body);

  const page = location.pathname.split('/').pop() || 'index.html';
  const meta = metadata[page]?.[locale];
  if (meta) {
    document.title = meta[0];
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta[1]);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta[2]);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta[3]);
  }
  let ogLocale = document.querySelector('meta[property="og:locale"]');
  if (!ogLocale) { ogLocale = document.createElement('meta'); ogLocale.setAttribute('property', 'og:locale'); document.head.append(ogLocale); }
  ogLocale.setAttribute('content', { 'pt-BR': 'pt_BR', en: 'en_US', es: 'es_ES', fr: 'fr_FR', de: 'de_DE' }[locale]);

  const languageSelect = document.querySelector('#language-select');
  if (languageSelect) {
    languageSelect.value = locale;
    languageSelect.addEventListener('change', () => {
      const nextLocale = resolveLocale(languageSelect.value);
      try { window.localStorage.setItem('mv-portfolio-language', nextLocale); } catch { }
      location.reload();
    });
  }
  const langToggle = document.querySelector('.lang-toggle');
  const langMenu = document.querySelector('.lang-menu');
  const langOptions = document.querySelectorAll('.lang-option');
  if (langToggle) {
    const langLabel = langToggle.querySelector('.lang-label');
    const short = { 'pt-BR': 'PT', en: 'EN', es: 'ES', fr: 'FR', de: 'DE' };
    if (langLabel) langLabel.textContent = short[locale] || 'PT';
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langMenu?.classList.toggle('is-open');
      langToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-switch')) { langMenu?.classList.remove('is-open'); langToggle.setAttribute('aria-expanded','false'); }
    });
  }
  langOptions.forEach(btn => {
    const l = btn.getAttribute('data-lang');
    if (l === locale) btn.classList.add('is-active');
    btn.addEventListener('click', () => {
      const next = resolveLocale(l);
      try { window.localStorage.setItem('mv-portfolio-language', next); } catch { }
      location.reload();
    });
  });

  window.portfolioI18n = {
    locale,
    supported,
    t(key) { return messages[locale]?.[key] || messages['pt-BR'][key] || key; },
    apply,
    setLocale(next) {
      const r = resolveLocale(next);
      if (!r || !supported.includes(r)) return;
      try { localStorage.setItem(STORAGE_KEY, r); } catch {}
      location.reload();
    },
  };
})();

