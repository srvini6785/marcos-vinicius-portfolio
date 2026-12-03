(() => {
  const supported = ['pt-BR', 'en', 'es', 'fr', 'de'];
  const STORAGE_KEY = 'mv-portfolio-language';

  const messages = {
    'pt-BR': {
      themeLight: 'Tema claro', themeDark: 'Tema escuro',
      themeAriaLight: 'Mudar para tema claro', themeAriaDark: 'Mudar para tema escuro',
      copied: 'Copiado', copyDiscord: 'Copiar @nlyny', copyFallback: '@nlyny',
      status_online: 'ONLINE', status_idle: 'AUSENTE', status_dnd: 'NÃƒO PERTURBE', status_offline: 'OFFLINE',
      statusStale: 'ÃšLTIMO STATUS Â· BOT OFFLINE', statusWaiting: 'AGUARDANDO PRESENÃ‡A', statusUnavailable: 'STATUS INDISPONÃVEL',
      discordHandle: '@nlyny', discordLoading: 'Buscando status...', discordMeta: 'Status e atividade via bot prÃ³prio',
      discordCta: 'Abrir perfil Discord',
      contactLabel: 'DISCORD', activityNone: 'Nenhuma atividade pÃºblica no momento.',
      discordProfile: 'Perfil no Discord',
      filterAll: 'Todos', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'IntegraÃ§Ãµes',
      filterOne: ' projeto exibido', filterMany: ' projetos exibidos',
      cmdK: 'Buscar...', cmdKTitle: 'Paleta de comandos', cmdKPlaceholder: 'Ir para pÃ¡gina, projeto ou aÃ§Ã£o...',
      cmdNoResults: 'Nenhum resultado', cmdPages: 'PÃ¡ginas', cmdProjects: 'Projetos', cmdActions: 'AÃ§Ãµes',
      cmdTheme: 'Alternar tema', cmdLang: 'Mudar idioma', cmdTop: 'Voltar ao topo',
      caseChallenge: 'O desafio', caseSolution: 'A soluÃ§Ã£o', caseStack: 'Stack', caseDecisions: 'DecisÃµes tÃ©cnicas',
      caseLearned: 'O que aprendi', caseNext: 'PrÃ³ximos passos', caseGallery: 'Galeria', caseLinks: 'Links',
      caseBack: 'Todos os projetos', caseNotFound: 'Case nÃ£o encontrado',
      available: 'DisponÃ­vel para oportunidades', heroRole: 'Desenvolvedor Full Stack em formaÃ§Ã£o',
      viewProjects: 'Ver projetos', contactMe: 'Falar comigo',
      featuredLabel: 'Projetos em destaque', featuredSub: 'Cases selecionados com contexto, stack e decisÃµes.',
      viewCase: 'Ver case', viewCode: 'CÃ³digo', viewDemo: 'Demo',
      scrollHint: 'Role para explorar',
    },
    en: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training Â· 17 Â· Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services â€” with clear scope, visual polish, and respect for what is actually implemented.",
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
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned â€” without inflating stage.",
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
      statusStale: 'LAST STATUS Â· BOT OFFLINE', statusWaiting: 'WAITING FOR PRESENCE', statusUnavailable: 'STATUS UNAVAILABLE',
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
    heroEyebrow: "Full Stack Developer in training Â· 17 Â· Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services â€” with clear scope, visual polish, and respect for what is actually implemented.",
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
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned â€” without inflating stage.",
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
      status_online: 'EN LÃNEA', status_idle: 'AUSENTE', status_dnd: 'NO MOLESTAR', status_offline: 'DESCONECTADO',
      statusStale: 'ÃšLTIMO ESTADO Â· BOT DESCONECTADO', statusWaiting: 'ESPERANDO PRESENCIA', statusUnavailable: 'ESTADO NO DISPONIBLE',
      discordHandle: '@nlyny', discordLoading: 'Buscando estado...', discordMeta: 'Estado y actividad vÃ­a bot propio',
      discordCta: 'Abrir perfil de Discord',
      contactLabel: 'DISCORD', activityNone: 'Sin actividad pÃºblica por ahora.',
      discordProfile: 'Perfil de Discord',
      filterAll: 'Todos', filterWeb: 'Web', filterDesktop: 'Escritorio', filterIntegrations: 'Integraciones',
      filterOne: ' proyecto mostrado', filterMany: ' proyectos mostrados',
      cmdK: 'Buscar...', cmdKTitle: 'Paleta de comandos', cmdKPlaceholder: 'Ir a pÃ¡gina, proyecto o acciÃ³n...',
      cmdNoResults: 'Sin resultados', cmdPages: 'PÃ¡ginas', cmdProjects: 'Proyectos', cmdActions: 'Acciones',
      cmdTheme: 'Cambiar tema', cmdLang: 'Cambiar idioma', cmdTop: 'Volver arriba',
      caseChallenge: 'El desafÃ­o', caseSolution: 'La soluciÃ³n', caseStack: 'Stack', caseDecisions: 'Decisiones tÃ©cnicas',
      caseLearned: 'Lo que aprendÃ­', caseNext: 'PrÃ³ximos pasos', caseGallery: 'GalerÃ­a', caseLinks: 'Enlaces',
      caseBack: 'Todos los proyectos', caseNotFound: 'Caso no encontrado',
      available: 'Disponible para oportunidades', heroRole: 'Desarrollador Full Stack en formaciÃ³n',
      viewProjects: 'Ver proyectos', contactMe: 'Contactarme',
      featuredLabel: 'Proyectos destacados', featuredSub: 'Casos seleccionados con contexto, stack y decisiones.',
      viewCase: 'Ver caso', viewCode: 'CÃ³digo', viewDemo: 'Demo',
      scrollHint: 'DesplÃ¡zate para explorar',
    },
    fr: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training Â· 17 Â· Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services â€” with clear scope, visual polish, and respect for what is actually implemented.",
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
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned â€” without inflating stage.",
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
      themeLight: 'ThÃ¨me clair', themeDark: 'ThÃ¨me sombre',
      themeAriaLight: 'Passer au thÃ¨me clair', themeAriaDark: 'Passer au thÃ¨me sombre',
      copied: 'CopiÃ©', copyDiscord: 'Copier @nlyny', copyFallback: '@nlyny',
      status_online: 'EN LIGNE', status_idle: 'INACTIF', status_dnd: 'NE PAS DÃ‰RANGER', status_offline: 'HORS LIGNE',
      statusStale: 'DERNIER STATUT Â· BOT HORS LIGNE', statusWaiting: 'EN ATTENTE DE PRÃ‰SENCE', statusUnavailable: 'STATUT INDISPONIBLE',
      discordHandle: '@nlyny', discordLoading: 'RÃ©cupÃ©ration du statut...', discordMeta: 'Statut et activitÃ© via bot dÃ©diÃ©',
      discordCta: 'Ouvrir le profil Discord',
      contactLabel: 'DISCORD', activityNone: 'Aucune activitÃ© publique pour le moment.',
      discordProfile: 'Profil Discord',
      filterAll: 'Tous', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'IntÃ©grations',
      filterOne: ' projet affichÃ©', filterMany: ' projets affichÃ©s',
      cmdK: 'Rechercher...', cmdKTitle: 'Palette de commandes', cmdKPlaceholder: 'Aller Ã  une page, projet ou action...',
      cmdNoResults: 'Aucun rÃ©sultat', cmdPages: 'Pages', cmdProjects: 'Projets', cmdActions: 'Actions',
      cmdTheme: 'Changer de thÃ¨me', cmdLang: 'Changer de langue', cmdTop: 'Retour en haut',
      caseChallenge: 'Le dÃ©fi', caseSolution: 'La solution', caseStack: 'Stack', caseDecisions: 'DÃ©cisions techniques',
      caseLearned: 'Ce que j\'ai appris', caseNext: 'Prochaines Ã©tapes', caseGallery: 'Galerie', caseLinks: 'Liens',
      caseBack: 'Tous les projets', caseNotFound: 'Cas non trouvÃ©',
      available: 'Disponible pour des opportunitÃ©s', heroRole: 'DÃ©veloppeur Full Stack en formation',
      viewProjects: 'Voir les projets', contactMe: 'Me contacter',
      featuredLabel: 'Projets en vedette', featuredSub: 'Cas sÃ©lectionnÃ©s avec contexte, stack et dÃ©cisions.',
      viewCase: 'Voir le cas', viewCode: 'Code', viewDemo: 'DÃ©mo',
      scrollHint: 'Faites dÃ©filer pour explorer',
    },
    de: {
    heroArtLabel: "Abstract portrait / living system",
    heroEyebrow: "Full Stack Developer in training Â· 17 Â· Brazil",
    heroDesc: "I build web products, desktop software, and integrations between apps and services â€” with clear scope, visual polish, and respect for what is actually implemented.",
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
    aboutBioP2: "I prefer showing what is implemented, what is in development, and what is still planned â€” without inflating stage.",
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
      status_online: 'ONLINE', status_idle: 'ABWESEND', status_dnd: 'BITTE NICHT STÃ–REN', status_offline: 'OFFLINE',
      statusStale: 'LETZTER STATUS Â· BOT OFFLINE', statusWaiting: 'WARTE AUF PRÃ„SENZ', statusUnavailable: 'STATUS NICHT VERFÃœGBAR',
      discordHandle: '@nlyny', discordLoading: 'Status wird abgerufen...', discordMeta: 'Status und AktivitÃ¤t Ã¼ber eigenen Bot',
      discordCta: 'Discord-Profil Ã¶ffnen',
      contactLabel: 'DISCORD', activityNone: 'Gerade keine Ã¶ffentliche AktivitÃ¤t.',
      discordProfile: 'Discord-Profil',
      filterAll: 'Alle', filterWeb: 'Web', filterDesktop: 'Desktop', filterIntegrations: 'Integrationen',
      filterOne: ' Projekt angezeigt', filterMany: ' Projekte angezeigt',
      cmdK: 'Suchen...', cmdKTitle: 'Befehlspalette', cmdKPlaceholder: 'Zu Seite, Projekt oder Aktion...',
      cmdNoResults: 'Keine Ergebnisse', cmdPages: 'Seiten', cmdProjects: 'Projekte', cmdActions: 'Aktionen',
      cmdTheme: 'Design wechseln', cmdLang: 'Sprache Ã¤ndern', cmdTop: 'Nach oben',
      caseChallenge: 'Die Herausforderung', caseSolution: 'Die LÃ¶sung', caseStack: 'Stack', caseDecisions: 'Technische Entscheidungen',
      caseLearned: 'Was ich gelernt habe', caseNext: 'NÃ¤chste Schritte', caseGallery: 'Galerie', caseLinks: 'Links',
      caseBack: 'Alle Projekte', caseNotFound: 'Fall nicht gefunden',
      available: 'VerfÃ¼gbar fÃ¼r MÃ¶glichkeiten', heroRole: 'Full-Stack-Entwickler in Ausbildung',
      viewProjects: 'Projekte ansehen', contactMe: 'Kontakt aufnehmen',
      featuredLabel: 'AusgewÃ¤hlte Projekte', featuredSub: 'AusgewÃ¤hlte Cases mit Kontext, Stack und Entscheidungen.',
      viewCase: 'Case ansehen', viewCode: 'Code', viewDemo: 'Demo',
      scrollHint: 'Scrollen zum Entdecken',
    },
  };

  // --- legacy row-based translation (keeps old pages working) ---
  const rows = [
    ['Pular para o conteÃºdo', 'Skip to content', 'Saltar al contenido', 'Aller au contenu', 'Zum Inhalt springen'],
    ['Menu', 'Menu', 'MenÃº', 'Menu', 'MenÃ¼'],
    ['InÃ­cio', 'Home', 'Inicio', 'Accueil', 'Start'],
    ['Projetos', 'Projects', 'Proyectos', 'Projets', 'Projekte'],
    ['Sistemas', 'Systems', 'Sistemas', 'SystÃ¨mes', 'Systeme'],
    ['Contato', 'Contact', 'Contacto', 'Contact', 'Kontakt'],
    ['VOLTAR AO TOPO â†‘', 'BACK TO TOP â†‘', 'VOLVER ARRIBA â†‘', 'RETOUR EN HAUT â†‘', 'NACH OBEN â†‘'],
  ];
  const dictionaries = {};
  rows.forEach(([pt, en, es, fr, de]) => {
    dictionaries.en ??= {}; dictionaries.es ??= {}; dictionaries.fr ??= {}; dictionaries.de ??= {};
    dictionaries.en[pt] = en; dictionaries.es[pt] = es; dictionaries.fr[pt] = fr; dictionaries.de[pt] = de;
  });
  // Keep legacy aria/metadata support for old pages
  const ariaTranslations = {
    'NavegaÃ§Ã£o principal': { en: 'Main navigation', es: 'NavegaciÃ³n principal', fr: 'Navigation principale', de: 'Hauptnavigation' },
    'Selecionar idioma': { en: 'Select language', es: 'Seleccionar idioma', fr: 'SÃ©lectionner la langue', de: 'Sprache auswÃ¤hlen' },
    'Redes sociais': { en: 'Social links', es: 'Redes sociales', fr: 'RÃ©seaux sociaux', de: 'Soziale Links' },
    'Abrir perfil no Discord': { en: 'Open Discord profile', es: 'Abrir perfil de Discord', fr: 'Ouvrir le profil Discord', de: 'Discord-Profil Ã¶ffnen' },
    'Copiar @nlyny': { en: 'Copy @nlyny', es: 'Copiar @nlyny', fr: 'Copier @nlyny', de: '@nlyny kopieren' },
    'Filtrar projetos': { en: 'Filter projects', es: 'Filtrar proyectos', fr: 'Filtrer les projets', de: 'Projekte filtern' },
  };
  const metadata = {
    'index.html': {
      'pt-BR': ['Marcos Vinicius â€” Desenvolvedor Full Stack', 'PortfÃ³lio de Marcos Vinicius. Desenvolvimento web, software para desktop e integraÃ§Ãµes, com cases, processo e contato direto.', 'Marcos Vinicius â€” Desenvolvedor Full Stack', 'Desenvolvedor full stack em formaÃ§Ã£o. Cases reais, processo claro e contato direto.'],
      en: ['Marcos Vinicius â€” Full-Stack Developer', 'Portfolio of Marcos Vinicius. Web development, desktop software, and integrations with cases, process, and direct contact.', 'Marcos Vinicius â€” Full-Stack Developer', 'Full-stack developer in training. Real cases, clear process, direct contact.'],
      es: ['Marcos Vinicius â€” Desarrollador Full Stack', 'Portafolio de Marcos Vinicius. Desarrollo web, software de escritorio e integraciones con casos, proceso y contacto directo.', 'Marcos Vinicius â€” Desarrollador Full Stack', 'Desarrollador full stack en formaciÃ³n. Casos reales, proceso claro y contacto directo.'],
      fr: ['Marcos Vinicius â€” DÃ©veloppeur Full Stack', 'Portfolio de Marcos Vinicius. DÃ©veloppement web, logiciels desktop et intÃ©grations avec cas, processus et contact direct.', 'Marcos Vinicius â€” DÃ©veloppeur Full Stack', 'DÃ©veloppeur full stack en formation. Cas rÃ©els, processus clair, contact direct.'],
      de: ['Marcos Vinicius â€” Full-Stack-Entwickler', 'Portfolio von Marcos Vinicius. Webentwicklung, Desktop-Software und Integrationen mit Cases, Prozess und direktem Kontakt.', 'Marcos Vinicius â€” Full-Stack-Entwickler', 'Full-Stack-Entwickler in Ausbildung. Echte Cases, klarer Prozess, direkter Kontakt.'],
    },
    'projetos.html': {
      'pt-BR': ['Projetos | Marcos Vinicius', 'Cases de software: web, desktop e integraÃ§Ãµes com contexto, stack e decisÃµes.', 'Projetos | Marcos Vinicius', 'Cases de software com contexto, stack e decisÃµes.'],
      en: ['Projects | Marcos Vinicius', 'Software cases: web, desktop, and integrations with context, stack, and decisions.', 'Projects | Marcos Vinicius', 'Software cases with context, stack, and decisions.'],
      es: ['Proyectos | Marcos Vinicius', 'Casos de software: web, escritorio e integraciones con contexto, stack y decisiones.', 'Proyectos | Marcos Vinicius', 'Casos de software con contexto, stack y decisiones.'],
      fr: ['Projets | Marcos Vinicius', 'Cas logiciels : web, desktop et intÃ©grations avec contexte, stack et dÃ©cisions.', 'Projets | Marcos Vinicius', 'Cas logiciels avec contexte, stack et dÃ©cisions.'],
      de: ['Projekte | Marcos Vinicius', 'Software-Cases: Web, Desktop und Integrationen mit Kontext, Stack und Entscheidungen.', 'Projekte | Marcos Vinicius', 'Software-Cases mit Kontext, Stack und Entscheidungen.'],
    },
    'contato.html': {
      'pt-BR': ['Contato | Marcos Vinicius', 'Fale com Marcos Vinicius no Discord ou veja o perfil completo.', 'Contato | Marcos Vinicius', 'Contato direto via Discord.'],
      en: ['Contact | Marcos Vinicius', 'Reach Marcos Vinicius on Discord or view the full profile.', 'Contact | Marcos Vinicius', 'Direct contact via Discord.'],
      es: ['Contacto | Marcos Vinicius', 'Contacta a Marcos Vinicius en Discord o ve el perfil completo.', 'Contacto | Marcos Vinicius', 'Contacto directo por Discord.'],
      fr: ['Contact | Marcos Vinicius', 'Contactez Marcos Vinicius sur Discord ou consultez le profil complet.', 'Contact | Marcos Vinicius', 'Contact direct via Discord.'],
      de: ['Kontakt | Marcos Vinicius', 'Erreiche Marcos Vinicius auf Discord oder sieh dir das Profil an.', 'Kontakt | Marcos Vinicius', 'Direkter Kontakt Ã¼ber Discord.'],
    },
    '404.html': {
      'pt-BR': ['PÃ¡gina nÃ£o encontrada | Marcos Vinicius', 'A pÃ¡gina que vocÃª procurou nÃ£o existe.', '404 | Marcos Vinicius', 'PÃ¡gina nÃ£o encontrada.'],
      en: ['Page not found | Marcos Vinicius', 'The page you requested does not exist.', '404 | Marcos Vinicius', 'Page not found.'],
      es: ['PÃ¡gina no encontrada | Marcos Vinicius', 'La pÃ¡gina que buscaste no existe.', '404 | Marcos Vinicius', 'PÃ¡gina no encontrada.'],
      fr: ['Page introuvable | Marcos Vinicius', 'La page demandÃ©e n\'existe pas.', '404 | Marcos Vinicius', 'Page introuvable.'],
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

