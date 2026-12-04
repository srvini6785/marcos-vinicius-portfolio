(() => {
  const supported = ['pt-BR', 'en', 'es', 'fr', 'de'];
  const STORAGE_KEY = 'mv-lang';
  const dictionaries = {
    'pt-BR': {
      skipToContent: 'Pular para o conteúdo',
      navProjects: 'Projetos', navAbout: 'Sobre', navContact: 'Contato',
      changeTheme: 'Alternar tema', theme: 'Tema', language: 'Idioma',
      status: 'Disponível para oportunidades',
      heroKicker: 'Desenvolvedor Full Stack',
      heroLead: 'Construo produtos web, software desktop e integrações com clareza, cuidado técnico e foco no que realmente precisa ser entregue.',
      heroCtaProjects: 'Ver projetos', heroCtaContact: 'Entrar em contato',
      heroMeta1Label: 'Base', heroMeta1Value: 'Goiânia, Brasil',
      heroMeta2Label: 'Foco', heroMeta2Value: 'Web · Desktop · Integrações',
      heroMeta3Label: 'Atuação', heroMeta3Value: 'Remoto / Freelance',
      heroScroll: 'Role para explorar',
      marquee1: 'Desenvolvimento Web', marquee2: 'Software Desktop', marquee3: 'Integrações', marquee4: 'Automação', marquee5: 'Cibersegurança', marquee6: 'Sistemas',
      identityKicker: 'Quem eu sou',
      identityTitle: 'Construo com intenção, não com ruído.',
      identityLead: 'Sou Marcos Vinicius, desenvolvedor em formação em Goiânia. Gosto de pegar problemas reais e transformar em software claro, útil e bem acabado — do front ao back, do script ao produto.',
      identityP1: 'Meu trabalho fica na interseção entre produto, engenharia e cuidado. Não me interessa só "fazer funcionar": quero entender o contexto, escolher a solução certa e entregar algo que outra pessoa consiga usar e manter.',
      identityP2: 'Hoje meu foco está em desenvolvimento web, desktop e integrações, sempre com atenção à segurança, performance e clareza.',
      aboutLink: 'Mais sobre mim',
      capKicker: 'O que eu faço',
      capTitle: 'Capacidades construídas na prática.',
      capWebTitle: 'Produtos Web', capWebDesc: 'Sites e aplicações com front-end cuidado, performance e base pronta para crescer.',
      capDesktopTitle: 'Software Desktop', capDesktopDesc: 'Ferramentas para Windows com C#/.NET, integração com sistema e fluxos práticos.',
      capArchTitle: 'Arquitetura & produto', capArchDesc: 'Organização de projeto, documentação, decisões de escopo e cuidado com o que é prometido.',
      workKicker: 'Trabalhos selecionados',
      workTitle: 'Projetos com contexto, não vitrine vazia.',
      workLead: 'Cada case mostra o que existe, o estágio real e o papel que eu desempenhei.',
      allProjects: 'Ver todos os projetos',
      svrKicker: 'Iniciativa em fundação',
      svrTitle: 'SVR',
      svrLead: 'Uma iniciativa em fase de fundação, focada em definir escopo, proposta de valor e primeiros produtos com calma antes de prometer demais.',
      svrStatusLabel: 'Estágio', svrStatusValue: 'Em fundação',
      svrFocusLabel: 'Foco', svrFocusValue: 'Produto, sistemas e operações',
      svrNextLabel: 'Próximo passo', svrNextValue: 'Definir MVP e validar demanda',
      svrLink: 'Saber mais sobre a SVR',
      contactKicker: 'Contato',
      contactTitle: 'Vamos construir algo sério.',
      contactLead: 'Aberto a freelas, colaborações e oportunidades remotas. Se você tem um projeto real, me conta o contexto.',
      contactEmailLabel: 'E-mail', contactDiscordLabel: 'Discord',
      nameLabel: 'Nome', emailLabel: 'E-mail', messageLabel: 'Mensagem',
      namePh: 'Seu nome', emailPh: 'voce@exemplo.com', messagePh: 'Conte sobre o projeto, prazo e contexto...',
      send: 'Enviar mensagem',
      footerRights: 'Todos os direitos reservados.',
      footerBuilt: 'Desenhado e desenvolvido por Marcos Vinicius.',
      projectsPageKicker: 'Projetos',
      projectsPageTitle: 'Casos, experimentos e sistemas.',
      projectsPageLead: 'Um panorama honesto do que construí, do que está em andamento e do que foi explorado. Sem inflar estágio.',
      filterAll: 'Todos', filterWeb: 'Web', filterDesktop: 'Desktop', filterBots: 'Bots', filterExperiments: 'Experimentos',
      aboutPageKicker: 'Sobre',
      aboutPageTitle: 'Engenharia com cuidado, sem teatro.',
      aboutPageLead: 'Desenvolvedor em formação, baseado em Goiânia. Meu interesse é construir software que funcione, que seja claro de manter e que resolva um problema real.',
      trajectoryKicker: 'Trajetória',
      trajectoryTitle: 'Como cheguei aqui',
      traj1Title: 'Primeiros passos na web', traj1Desc: 'Comecei pelo front-end — HTML, CSS, JS — entendendo como interfaces ganham forma e comportamento.',
      traj2Title: 'Back-end e automação', traj2Desc: 'Migrei para Node.js, APIs, bots e integrações. Aprendi a ligar sistemas e automatizar trabalho repetitivo.',
      traj3Title: 'Desktop e sistemas', traj3Desc: 'Expandi para C#/.NET e ferramentas Windows, explorando software mais próximo do sistema operacional.',
      traj4Title: 'Produto e fundação', traj4Desc: 'Hoje penso além do código: escopo, clareza, documentação e a SVR como iniciativa em construção.',
      stackKicker: 'Ferramentas',
      stackTitle: 'Stack que uso no dia a dia',
      stackWeb: 'Web', stackDesktop: 'Desktop', stackInfra: 'Infra & Ferramentas',
      principlesKicker: 'Princípios',
      principlesTitle: 'Como eu gosto de trabalhar',
      principle1Title: 'Clareza antes de complexidade', principle1Desc: 'Prefiro a solução que eu consigo explicar a uma que só eu consigo manter.',
      principle2Title: 'Honestidade sobre estágio', principle2Desc: 'Não vendo protótipo como produto. Cada projeto tem seu estágio real declarado.',
      principle3Title: 'Cuidado com o detalhe', principle3Desc: 'Performance, acessibilidade e acabamento não são "extra" — fazem parte da entrega.',
      principle4Title: 'Aprendizado contínuo', principle4Desc: 'Ainda estou em formação e trato isso como vantagem: curiosidade, humildade e vontade de melhorar.',
      contactPageKicker: 'Contato',
      contactPageTitle: 'Vamos conversar.',
      contactPageLead: 'Se você tem um projeto, uma ideia ou uma oportunidade, me manda uma mensagem. Respondo assim que possível.',
      directContact: 'Canais diretos',
      availability: 'Disponibilidade', availabilityValue: 'Aberto a freelas e oportunidades remotas',
      location: 'Localização', locationValue: 'Goiânia, Brasil (GMT-3)',
      caseKicker: 'Case de projeto',
      caseOverview: 'Visão geral', caseProblem: 'Problema', caseSolution: 'Solução',
      caseStack: 'Stack', caseRole: 'Meu papel', caseResult: 'Resultado / Estado atual',
      caseGallery: 'Galeria', caseLinks: 'Links',
      casePrev: 'Projeto anterior', caseNext: 'Próximo projeto',
      backToProjects: 'Voltar para projetos',
      caseNotFound: 'Projeto não encontrado.',
      privateLinks: 'Links privados ou indisponíveis publicamente.',
      viewCase: 'Ver case', viewProject: 'Ver projeto',
      implemented: 'Implementado', inDev: 'Em desenvolvimento', prototype: 'Protótipo', planned: 'Planejado', private: 'Privado',
      catWeb: 'Web', catDesktop: 'Desktop', catBots: 'Bots', catExperiments: 'Experimentos',
      themeLight: 'Tema claro', themeDark: 'Tema escuro',
      themeAriaLight: 'Mudar para tema claro', themeAriaDark: 'Mudar para tema escuro',
      copied: 'Copiado!', copyDiscord: 'Copiar @nlyny',
      status_online: 'ONLINE', status_idle: 'AUSENTE', status_dnd: 'OCUPADO', status_offline: 'OFFLINE',
      formSending: 'Enviando...', formSuccess: 'Mensagem enviada. Obrigado!', formError: 'Não foi possível enviar. Tente por e-mail.',
    },
    en: {
      skipToContent: 'Skip to content',
      navProjects: 'Projects', navAbout: 'About', navContact: 'Contact',
      changeTheme: 'Toggle theme', theme: 'Theme', language: 'Language',
      status: 'Available for opportunities',
      heroKicker: 'Full Stack Developer',
      heroLead: 'I build web products, desktop software, and integrations with clarity, technical care, and focus on what actually needs to ship.',
      heroCtaProjects: 'View projects', heroCtaContact: 'Get in touch',
      heroMeta1Label: 'Based in', heroMeta1Value: 'Goiânia, Brazil',
      heroMeta2Label: 'Focus', heroMeta2Value: 'Web · Desktop · Integrations',
      heroMeta3Label: 'Work', heroMeta3Value: 'Remote / Freelance',
      heroScroll: 'Scroll to explore',
      marquee1: 'Web Development', marquee2: 'Desktop Software', marquee3: 'Integrations', marquee4: 'Automation', marquee5: 'Cybersecurity', marquee6: 'Systems',
      identityKicker: 'Who I am',
      identityTitle: 'I build with intention, not noise.',
      identityLead: "I'm Marcos Vinicius, a developer in training based in Goiânia. I like taking real problems and turning them into clear, useful, well-finished software — from front to back, from script to product.",
      identityP1: "My work sits at the intersection of product, engineering, and care. I'm not interested in just \"making it work\": I want to understand the context, choose the right solution, and deliver something someone else can use and maintain.",
      identityP2: 'Today my focus is on web development, desktop, and integrations, always with attention to security, performance, and clarity.',
      aboutLink: 'More about me',
      capKicker: 'What I do',
      capTitle: 'Capabilities built in practice.',
      capWebTitle: 'Web Products', capWebDesc: 'Sites and applications with careful front-end, performance, and a base ready to grow.',
      capDesktopTitle: 'Desktop Software', capDesktopDesc: 'Windows tools with C#/.NET, system integration, and practical workflows.',
      capArchTitle: 'Architecture & product', capArchDesc: 'Project organization, documentation, scope decisions, and care for what is promised.',
      workKicker: 'Selected work',
      workTitle: 'Projects with context, not an empty showcase.',
      workLead: 'Each case shows what exists, the real stage, and the role I played.',
      allProjects: 'View all projects',
      svrKicker: 'Founding initiative',
      svrTitle: 'SVR',
      svrLead: 'An initiative in the founding phase, focused on defining scope, value proposition, and first products calmly before overpromising.',
      svrStatusLabel: 'Stage', svrStatusValue: 'In foundation',
      svrFocusLabel: 'Focus', svrFocusValue: 'Product, systems, and operations',
      svrNextLabel: 'Next step', svrNextValue: 'Define MVP and validate demand',
      svrLink: 'Learn more about SVR',
      contactKicker: 'Contact',
      contactTitle: "Let's build something serious.",
      contactLead: "Open to freelance, collaborations, and remote opportunities. If you have a real project, tell me the context.",
      contactEmailLabel: 'Email', contactDiscordLabel: 'Discord',
      nameLabel: 'Name', emailLabel: 'Email', messageLabel: 'Message',
      namePh: 'Your name', emailPh: 'you@example.com', messagePh: 'Tell me about the project, timeline, and context...',
      send: 'Send message',
      footerRights: 'All rights reserved.',
      footerBuilt: 'Designed and built by Marcos Vinicius.',
      projectsPageKicker: 'Projects',
      projectsPageTitle: 'Cases, experiments, and systems.',
      projectsPageLead: "An honest overview of what I've built, what's in progress, and what was explored. No inflated stages.",
      filterAll: 'All', filterWeb: 'Web', filterDesktop: 'Desktop', filterBots: 'Bots', filterExperiments: 'Experiments',
      aboutPageKicker: 'About',
      aboutPageTitle: 'Engineering with care, no theater.',
      aboutPageLead: "A developer in training based in Goiânia. I'm interested in building software that works, is clear to maintain, and solves a real problem.",
      trajectoryKicker: 'Trajectory',
      trajectoryTitle: 'How I got here',
      traj1Title: 'First steps on the web', traj1Desc: 'I started with front-end — HTML, CSS, JS — understanding how interfaces take shape and behavior.',
      traj2Title: 'Back-end and automation', traj2Desc: 'Moved to Node.js, APIs, bots, and integrations. Learned to connect systems and automate repetitive work.',
      traj3Title: 'Desktop and systems', traj3Desc: 'Expanded to C#/.NET and Windows tools, exploring software closer to the operating system.',
      traj4Title: 'Product and foundation', traj4Desc: 'Today I think beyond code: scope, clarity, documentation, and SVR as an initiative under construction.',
      stackKicker: 'Tools',
      stackTitle: 'Stack I use day to day',
      stackWeb: 'Web', stackDesktop: 'Desktop', stackInfra: 'Infra & Tools',
      principlesKicker: 'Principles',
      principlesTitle: 'How I like to work',
      principle1Title: 'Clarity before complexity', principle1Desc: 'I prefer a solution I can explain over one only I can maintain.',
      principle2Title: 'Honesty about stage', principle2Desc: "I don't sell a prototype as a product. Every project has its real stage declared.",
      principle3Title: 'Care for detail', principle3Desc: 'Performance, accessibility, and polish are not "extras" — they are part of delivery.',
      principle4Title: 'Continuous learning', principle4Desc: "I'm still in training and I treat that as an advantage: curiosity, humility, and drive to improve.",
      contactPageKicker: 'Contact',
      contactPageTitle: "Let's talk.",
      contactPageLead: "If you have a project, an idea, or an opportunity, send me a message. I'll reply as soon as I can.",
      directContact: 'Direct channels',
      availability: 'Availability', availabilityValue: 'Open to freelance and remote opportunities',
      location: 'Location', locationValue: 'Goiânia, Brazil (GMT-3)',
      caseKicker: 'Project case',
      caseOverview: 'Overview', caseProblem: 'Problem', caseSolution: 'Solution',
      caseStack: 'Stack', caseRole: 'My role', caseResult: 'Result / Current state',
      caseGallery: 'Gallery', caseLinks: 'Links',
      casePrev: 'Previous project', caseNext: 'Next project',
      backToProjects: 'Back to projects',
      caseNotFound: 'Project not found.',
      privateLinks: 'Links are private or not publicly available.',
      viewCase: 'View case', viewProject: 'View project',
      implemented: 'Implemented', inDev: 'In development', prototype: 'Prototype', planned: 'Planned', private: 'Private',
      catWeb: 'Web', catDesktop: 'Desktop', catBots: 'Bots', catExperiments: 'Experiments',
      themeLight: 'Light theme', themeDark: 'Dark theme',
      themeAriaLight: 'Switch to light theme', themeAriaDark: 'Switch to dark theme',
      copied: 'Copied!', copyDiscord: 'Copy @nlyny',
      status_online: 'ONLINE', status_idle: 'IDLE', status_dnd: 'DND', status_offline: 'OFFLINE',
      formSending: 'Sending...', formSuccess: 'Message sent. Thank you!', formError: 'Could not send. Try email instead.',
    }
  };

  // fill other locales with en/pt fallback (minimal to keep file small but functional)
  for (const loc of ['es','fr','de']) {
    dictionaries[loc] = Object.assign({}, dictionaries.en, dictionaries['pt-BR'], dictionaries.en);
  }
  // better per-locale overrides
  Object.assign(dictionaries.es, {
    skipToContent:'Saltar al contenido', navProjects:'Proyectos', navAbout:'Sobre mí', navContact:'Contacto',
    changeTheme:'Cambiar tema', theme:'Tema', language:'Idioma', status:'Disponible para oportunidades',
    heroKicker:'Desarrollador Full Stack', heroLead:'Construyo productos web, software de escritorio e integraciones con claridad, cuidado técnico y foco en lo que realmente hay que entregar.',
    heroCtaProjects:'Ver proyectos', heroCtaContact:'Contactar', heroScroll:'Desplázate para explorar',
    identityKicker:'Quién soy', identityTitle:'Construyo con intención, no con ruido.',
    capKicker:'Lo que hago', capTitle:'Capacidades construidas en la práctica.',
    workKicker:'Trabajos seleccionados', workTitle:'Proyectos con contexto, no una vitrina vacía.',
    allProjects:'Ver todos los proyectos', contactKicker:'Contacto', contactTitle:'Construyamos algo serio.',
    send:'Enviar mensaje', footerRights:'Todos los derechos reservados.',
    projectsPageKicker:'Proyectos', projectsPageTitle:'Casos, experimentos y sistemas.',
    aboutPageKicker:'Sobre mí', aboutPageTitle:'Ingeniería con cuidado, sin teatro.',
    contactPageKicker:'Contacto', contactPageTitle:'Hablemos.',
    viewCase:'Ver caso', backToProjects:'Volver a proyectos', caseNotFound:'Proyecto no encontrado.',
    implemented:'Implementado', inDev:'En desarrollo', prototype:'Prototipo', planned:'Planeado', private:'Privado',
  });
  Object.assign(dictionaries.fr, {
    skipToContent:'Aller au contenu', navProjects:'Projets', navAbout:'À propos', navContact:'Contact',
    changeTheme:'Changer de thème', theme:'Thème', language:'Langue', status:'Disponible pour des opportunités',
    heroKicker:'Développeur Full Stack', heroLead:'Je construis des produits web, des logiciels desktop et des intégrations avec clarté, soin technique et focus sur ce qui doit vraiment être livré.',
    heroCtaProjects:'Voir les projets', heroCtaContact:'Me contacter', heroScroll:'Faites défiler pour explorer',
    identityKicker:'Qui je suis', identityTitle:"Je construis avec intention, pas avec du bruit.",
    capKicker:'Ce que je fais', capTitle:'Des capacités construites dans la pratique.',
    workKicker:'Travaux sélectionnés', workTitle:'Des projets avec du contexte, pas une vitrine vide.',
    allProjects:'Voir tous les projets', contactKicker:'Contact', contactTitle:'Construisons quelque chose de sérieux.',
    send:'Envoyer le message', footerRights:'Tous droits réservés.',
    projectsPageKicker:'Projets', projectsPageTitle:'Cas, expériences et systèmes.',
    aboutPageKicker:'À propos', aboutPageTitle:'Ingénierie avec soin, sans théâtre.',
    contactPageKicker:'Contact', contactPageTitle:'Parlons-en.',
    viewCase:'Voir le cas', backToProjects:'Retour aux projets', caseNotFound:'Projet introuvable.',
    implemented:'Implémenté', inDev:'En développement', prototype:'Prototype', planned:'Planifié', private:'Privé',
  });
  Object.assign(dictionaries.de, {
    skipToContent:'Zum Inhalt springen', navProjects:'Projekte', navAbout:'Über mich', navContact:'Kontakt',
    changeTheme:'Thema wechseln', theme:'Thema', language:'Sprache', status:'Verfügbar für Möglichkeiten',
    heroKicker:'Full-Stack-Entwickler', heroLead:'Ich baue Webprodukte, Desktop-Software und Integrationen mit Klarheit, technischer Sorgfalt und Fokus auf das, was wirklich geliefert werden muss.',
    heroCtaProjects:'Projekte ansehen', heroCtaContact:'Kontakt aufnehmen', heroScroll:'Scrollen zum Erkunden',
    identityKicker:'Wer ich bin', identityTitle:'Ich baue mit Absicht, nicht mit Lärm.',
    capKicker:'Was ich mache', capTitle:'Fähigkeiten aus der Praxis.',
    workKicker:'Ausgewählte Arbeiten', workTitle:'Projekte mit Kontext, keine leere Vitrine.',
    allProjects:'Alle Projekte ansehen', contactKicker:'Kontakt', contactTitle:'Lass uns etwas Ernstes bauen.',
    send:'Nachricht senden', footerRights:'Alle Rechte vorbehalten.',
    projectsPageKicker:'Projekte', projectsPageTitle:'Fälle, Experimente und Systeme.',
    aboutPageKicker:'Über mich', aboutPageTitle:'Ingenieurarbeit mit Sorgfalt, ohne Theater.',
    contactPageKicker:'Kontakt', contactPageTitle:'Lass uns sprechen.',
    viewCase:'Fall ansehen', backToProjects:'Zurück zu Projekten', caseNotFound:'Projekt nicht gefunden.',
    implemented:'Implementiert', inDev:'In Entwicklung', prototype:'Prototyp', planned:'Geplant', private:'Privat',
  });

  function normalize(raw) {
    if (!raw) return 'pt-BR';
    const l = String(raw).toLower();
    if (l.startsWith('pt')) return 'pt-BR';
    if (l.startsWith('en')) return 'en';
    if (l.startsWith('es')) return 'es';
    if (l.startsWith('fr')) return 'fr';
    if (l.startsWith('de')) return 'de';
    return 'pt-BR';
  }

  function detect() {
    const params = new URLSearchParams(location.search);
    const q = params.get('lang');
    if (q && supported.includes(normalize(q))) return normalize(q);
    try { const s = localStorage.getItem(STORAGE_KEY); if (s && supported.includes(s)) return s; } catch {}
    const nav = navigator.languages || [navigator.language];
    for (const n of nav) { const r = normalize(n); if (supported.includes(r)) return r; }
    return 'pt-BR';
  }

  let current = detect();
  document.documentElement.lang = current;

  function dict() { return dictionaries[current] || dictionaries['pt-BR']; }
  function t(key) { const d = dict(); return d[key] != null ? d[key] : (dictionaries['pt-BR'][key] != null ? dictionaries['pt-BR'][key] : key); }
  function tf(key, params) {
    let s = t(key);
    if (params) for (const [k,v] of Object.entries(params)) s = s.replace(`{${k}}`, v);
    return s;
  }

  function apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = t(k);
    });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (k) el.innerHTML = t(k);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (k) el.setAttribute('placeholder', t(k));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      if (k) el.setAttribute('aria-label', t(k));
    });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const k = el.getAttribute('data-i18n-title');
      if (k) el.setAttribute('title', t(k));
    });
  }

  function setLocale(next) {
    const r = normalize(next);
    if (!supported.includes(r)) return;
    current = r;
    document.documentElement.lang = r;
    try { localStorage.setItem(STORAGE_KEY, r); } catch {}
    apply(document);
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { locale: r } }));
  }

  const api = {
    supportedLocales: supported.slice(),
    getLocale: () => current,
    setLocale,
    t, tf, apply,
    getMessages: () => dict(),
  };
  window.I18N = api;
  window.portfolioI18n = api; // compat

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => apply(document));
  else apply(document);
})();
