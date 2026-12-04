// Columns share a fixed order so a missing locale fails during the build.
export const languages = { 'pt-BR': 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch' };
const keys = Object.keys(languages);
const labels = {
  skip: 'Pular para o conteúdo|Skip to content|Saltar al contenido|Aller au contenu|Zum Inhalt',
  home: 'Início|Home|Inicio|Accueil|Start',
  work: 'Projetos|Projects|Proyectos|Projets|Projekte',
  systems: 'Sistemas|Systems|Sistemas|Systèmes|Systeme',
  about: 'Sobre|About|Sobre mí|À propos|Über mich',
  contact: 'Contato|Contact|Contacto|Contact|Kontakt',
  menu: 'Menu|Menu|Menú|Menu|Menü',
  theme: 'Alternar tema|Switch theme|Cambiar tema|Changer de thème|Design wechseln',
  lang: 'Idioma|Language|Idioma|Langue|Sprache',
  role: 'Desenvolvedor Full Stack|Full Stack Developer|Desarrollador Full Stack|Développeur Full Stack|Full-Stack-Entwickler',
  intro: 'Desenvolvo aplicações web, automações e ferramentas para desktop.|I build web apps, automations and desktop tools.|Desarrollo aplicaciones web, automatizaciones y herramientas de escritorio.|Je développe des applications web, des automatisations et des outils de bureau.|Ich entwickle Webanwendungen, Automatisierungen und Desktop-Tools.',
  show: 'Ver projetos|Explore projects|Ver proyectos|Voir les projets|Projekte ansehen',
  explore: 'Role para explorar|Scroll to explore|Desliza para explorar|Défiler pour explorer|Zum Entdecken scrollen',
  available: 'Disponível para projetos|Available for work|Disponible para proyectos|Disponible pour des projets|Verfügbar für Projekte',
  soundOff: 'Som desligado|Sound off|Sonido apagado|Son désactivé|Ton aus',
  soundOn: 'Som ligado|Sound on|Sonido activado|Son activé|Ton an',
  rotate: 'Girar escultura 3D|Rotate 3D sculpture|Girar escultura 3D|Faire pivoter la sculpture 3D|3D-Skulptur drehen',
  pause: 'Pausar animação|Pause animation|Pausar animación|Suspendre l’animation|Animation anhalten',
  play: 'Retomar animação|Resume animation|Reanudar animación|Reprendre l’animation|Animation fortsetzen',
  selected: 'Projetos em destaque|Selected projects|Proyectos destacados|Projets sélectionnés|Ausgewählte Projekte',
  all: 'Todos|All|Todos|Tous|Alle',
  allWork: 'Todos os projetos|All projects|Todos los proyectos|Tous les projets|Alle Projekte',
  read: 'Ver projeto|View project|Ver proyecto|Voir le projet|Projekt ansehen',
  next: 'Próximo projeto|Next project|Siguiente proyecto|Projet suivant|Nächstes Projekt',
  art: 'Representação abstrata|Abstract study|Representación abstracta|Illustration abstraite|Abstrakte Darstellung',
  engineering: 'Desenvolvimento|Development|Desarrollo|Développement|Entwicklung',
  craft: 'Como trabalho|How I work|Cómo trabajo|Ma méthode|Meine Arbeitsweise',
  web: 'Aplicações web|Web applications|Aplicaciones web|Applications web|Webanwendungen',
  desktop: 'Ferramentas desktop|Desktop tools|Herramientas de escritorio|Outils de bureau|Desktop-Tools',
  api: 'Integrações e bots|Integrations and bots|Integraciones y bots|Intégrations et bots|Integrationen und Bots',
  software: 'Tecnologias|Technologies|Tecnologías|Technologies|Technologien',
  learn: 'Mais sobre mim|More about me|Más sobre mí|Mon parcours|Mehr über mich',
  bio: 'Sou Marcos Vinicius, desenvolvedor full stack em formação no Brasil. Comecei criando ferramentas para o meu dia a dia, de um painel de finanças a um utilitário para configurar celulares Android.|I’m Marcos Vinicius, a full stack developer in training based in Brazil. I started by building tools for my daily routine, from a finance dashboard to a utility for setting up Android phones.|Soy Marcos Vinicius, desarrollador full stack en formación en Brasil. Empecé creando herramientas para mi día a día, desde un panel financiero hasta una utilidad para configurar móviles Android.|Je suis Marcos Vinicius, développeur full stack en formation au Brésil. J’ai commencé par créer mes propres outils, d’un tableau de bord financier à un utilitaire de configuration Android.|Ich bin Marcos Vinicius, angehender Full-Stack-Entwickler aus Brasilien. Angefangen habe ich mit Werkzeugen für meinen Alltag, von einem Finanzdashboard bis hin zur Einrichtung von Android-Geräten.',
  approach: 'Antes de escolher a tecnologia, procuro entender onde a pessoa perde tempo. Desenho o fluxo, construo uma primeira versão e registro as decisões que vão orientar as próximas mudanças.|Before picking a technology, I look for where people lose time. I map the workflow, build a first version and document the decisions behind future changes.|Antes de elegir una tecnología, busco dónde se pierde tiempo. Diseño el flujo, construyo una primera versión y documento las decisiones para los próximos cambios.|Avant de choisir une technologie, je cherche où les utilisateurs perdent du temps. Je dessine le parcours, réalise une première version et documente les décisions qui guideront la suite.|Vor der Technikwahl untersuche ich, wo Zeit verloren geht. Ich skizziere den Ablauf, entwickle eine erste Version und dokumentiere die Entscheidungen für spätere Änderungen.',
  community: 'Comunidades do Discord|Discord communities|Comunidades de Discord|Communautés Discord|Discord-Communitys',
  history: 'Atuei na moderação de mais de 30 comunidades do Discord, hoje inativas. Elas somavam cerca de 15 milhões de membros, com possíveis repetições entre servidores.|I helped moderate more than 30 Discord communities that are now inactive. Together they had about 15 million memberships, including people on multiple servers.|Moderé más de 30 comunidades de Discord, hoy inactivas. Sumaban unos 15 millones de miembros, con posibles repeticiones entre servidores.|J’ai modéré plus de 30 communautés Discord désormais inactives. Elles comptaient environ 15 millions d’inscriptions, doublons possibles entre serveurs compris.|Ich moderierte über 30 inzwischen inaktive Discord-Communitys mit zusammen rund 15 Millionen Mitgliedschaften, einschließlich Mehrfachmitgliedschaften.',
  tools: 'Ferramentas|Tools|Herramientas|Outils|Werkzeuge',
  code: 'Linguagens e estudos|Languages and studies|Lenguajes y estudios|Langages et études|Sprachen und Lernfelder',
  initiative: 'Iniciativa em formação|Early-stage initiative|Iniciativa en formación|Initiative en préparation|Initiative im Aufbau',
  svr: 'A SVR é uma iniciativa de tecnologia em fase de fundação. Estou definindo qual problema abordar primeiro e o que precisa entrar na primeira versão do produto.|SVR is a technology initiative in its early stages. I’m defining which problem to tackle first and what the first product release needs to include.|SVR es una iniciativa tecnológica en fase de fundación. Estoy definiendo qué problema abordar primero y qué debe incluir la primera versión del producto.|SVR est une initiative technologique en cours de création. Je définis le premier problème à résoudre et les fonctions essentielles du premier produit.|SVR ist eine Technologieinitiative im Aufbau. Ich kläre gerade, welches Problem zuerst gelöst werden soll und was die erste Produktversion braucht.',
  discuss: 'Vamos conversar?|Let’s talk.|¿Hablamos?|On en parle ?|Reden wir?',
  invitation: 'Me conte o que você quer construir, o que já existe e onde posso ajudar.|Tell me what you want to build, what you have so far and where I can help.|Cuéntame qué quieres construir, qué tienes y cómo puedo ayudar.|Parlez-moi de votre projet, de ce qui existe et de ce que je peux apporter.|Erzähl mir, was du bauen möchtest, was schon da ist und wo ich helfen kann.',
  copy: 'Copiar|Copy|Copiar|Copier|Kopieren',
  copied: 'Copiado|Copied|Copiado|Copié|Kopiert',
  context: 'Contexto|Context|Contexto|Contexte|Kontext',
  problem: 'Problema|Problem|Problema|Problème|Problem',
  solution: 'Solução|Solution|Solución|Solution|Lösung',
  contribution: 'Minha contribuição|My contribution|Mi aporte|Ma contribution|Mein Beitrag',
  decisions: 'Decisões técnicas|Technical decisions|Decisiones técnicas|Choix techniques|Technische Entscheidungen',
  top: 'Voltar ao topo|Back to top|Volver arriba|Retour en haut|Nach oben',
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
