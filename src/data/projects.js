/**
 * Fonte única dos cases de projeto.
 * Conteúdo factual — não inventar métricas, clientes ou resultados.
 * Itens marcados [CONFIRMAR] são placeholders até o usuário responder.
 */

export const STAGE_LABELS = {
  implemented:     { pt: 'Implementado', en: 'Implemented', es: 'Implementado', fr: 'Implémenté', de: 'Implementiert' },
  'in-development': { pt: 'Em desenvolvimento', en: 'In development', es: 'En desarrollo', fr: 'En développement', de: 'In Entwicklung' },
  prototype:       { pt: 'Protótipo', en: 'Prototype', es: 'Prototipo', fr: 'Prototype', de: 'Prototyp' },
  planned:         { pt: 'Planejado', en: 'Planned', es: 'Planeado', fr: 'Planifié', de: 'Geplant' },
};

export const CATEGORY_LABELS = {
  web:         { pt: 'Web', en: 'Web', es: 'Web', fr: 'Web', de: 'Web' },
  desktop:     { pt: 'Desktop', en: 'Desktop', es: 'Escritorio', fr: 'Bureau', de: 'Desktop' },
  integration: { pt: 'Integrações', en: 'Integrations', es: 'Integraciones', fr: 'Intégrations', de: 'Integrationen' },
  system:      { pt: 'Sistema', en: 'System', es: 'Sistema', fr: 'Système', de: 'System' },
};

export const projects = [
  {
    id: 'kage-bot',
    name: { pt: 'Kage Bot', en: 'Kage Bot', es: 'Kage Bot', fr: 'Kage Bot', de: 'Kage Bot' },
    tagline: {
      pt: 'Bot administrativo e de moderação para Discord, modular e com funções de IA.',
      en: 'Discord admin and moderation bot, modular and with AI features.',
      es: 'Bot administrativo y de moderación para Discord, modular y con funciones de IA.',
      fr: 'Bot Discord d’administration et de modération, modulaire et doté de fonctions d’IA.',
      de: 'Discord-Bot für Verwaltung und Moderation, modular und mit KI-Funktionen.',
    },
    category: 'integration',
    stage: 'in-development',
    year: '2025',
    stack: ['Node.js', 'discord.js', 'MongoDB'],
    featured: true,
    visual: 'mock-bot',
    links: { repo: null, demo: null },
    context: {
      pt: 'Bot para rodar uma comunidade Discord com poucos bots: junta administração, moderação e automação num só lugar.',
      en: 'Bot to run a Discord community with few bots: combines administration, moderation and automation in one place.',
      es: 'Bot para gestionar una comunidad de Discord con pocos bots: une administración, moderación y automatización en un solo lugar.',
      fr: 'Bot pour faire tourner une communauté Discord avec peu de bots : il réunit administration, modération et automatisation.',
      de: 'Bot, um eine Discord-Community mit wenigen Bots zu betreiben: Verwaltung, Moderation und Automatisierung in einem.',
    },
    problem: {
      pt: 'Manter uma comunidade exige vários bots e muitos comandos, o que complica a gestão para quem administra.',
      en: 'Running a community takes several bots and many commands, which complicates management for admins.',
      es: 'Mantener una comunidad requiere varios bots y muchos comandos, lo que complica la gestión.',
      fr: 'Gérer une communauté demande plusieurs bots et de nombreuses commandes, ce qui complique la gestion.',
      de: 'Eine Community zu betreiben erfordert viele Bots und Befehle, was die Verwaltung erschwert.',
    },
    solution: {
      pt: 'Arquitetura modular com comandos de moderação, utilitários e automação, mais uma camada de IA para rotinas comuns.',
      en: 'Modular architecture with moderation commands, utilities and automation, plus an AI layer for common routines.',
      es: 'Arquitectura modular con comandos de moderación, utilidades y automatización, más una capa de IA para rutinas comunes.',
      fr: 'Architecture modulaire avec commandes de modération, utilitaires et automatisation, plus une couche d’IA pour les routines.',
      de: 'Modulare Architektur mit Moderations-, Utility- und Automatisierungsbefehlen plus KI-Schicht für häufige Routinen.',
    },
    contribution: {
      pt: 'Defini a arquitetura modular, implementei os módulos de moderação e a camada de integração com o banco.',
      en: 'Defined the modular architecture, implemented the moderation modules and the database integration layer.',
      es: 'Definí la arquitectura modular, implementé los módulos de moderación y la capa de integración con la base de datos.',
      fr: 'J’ai défini l’architecture modulaire, implémenté les modules de modération et la couche d’intégration base de données.',
      de: 'Ich definierte die modulare Architektur, implementierte die Moderationsmodule und die DB-Integrationsschicht.',
    },
    decisions: [
      { pt: 'Módulos isolados para adicionar funções sem mexer no núcleo.', en: 'Isolated modules to add features without touching the core.', es: 'Módulos aislados para añadir funciones sin tocar el núcleo.', fr: 'Modules isolés pour ajouter des fonctions sans toucher au cœur.', de: 'Isolierte Module, um Funktionen ohne Kernänderungen hinzuzufügen.' },
      { pt: 'Persistência em MongoDB para dados de configuração e histórico.', en: 'MongoDB persistence for configuration data and history.', es: 'Persistencia en MongoDB para datos de configuración e historial.', fr: 'Persistance MongoDB pour la configuration et l’historique.', de: 'MongoDB-Persistenz für Konfigurationsdaten und Verlauf.' },
      { pt: 'Camada de IA para responder rotinas comuns automaticamente.', en: 'AI layer to automatically answer common routines.', es: 'Capa de IA para responder rutinas comunes automáticamente.', fr: 'Couche d’IA pour répondre automatiquement aux routines.', de: 'KI-Schicht, um häufige Routinen automatisch zu beantworten.' },
    ],
  },
  {
    id: 'kyze',
    name: { pt: 'Kyze', en: 'Kyze', es: 'Kyze', fr: 'Kyze', de: 'Kyze' },
    tagline: {
      pt: 'Plataforma para freelancers e clientes se encontrarem e trabalharem de forma mais fácil.',
      en: 'Platform that makes it easier for freelancers and clients to connect and work together.',
      es: 'Plataforma para que freelancers y clientes se encuentren y trabajen de forma más fácil.',
      fr: 'Plateforme qui facilite la mise en relation et la collaboration entre freelances et clients.',
      de: 'Plattform, die Freelancern und Kunden Kontakt und Zusammenarbeit erleichtert.',
    },
    category: 'web',
    stage: 'in-development',
    year: '2025',
    stack: ['Web', 'API'],
    featured: true,
    visual: 'mock-marketplace',
    links: { repo: null, demo: null },
    context: {
      pt: 'Plataforma em desenvolvimento para conectar freelancers e clientes que procuram profissionais de forma mais direta.',
      en: 'Platform in development to connect freelancers and clients looking for professionals more directly.',
      es: 'Plataforma en desarrollo para conectar freelancers y clientes que buscan profesionales de forma más directa.',
      fr: 'Plateforme en développement pour connecter freelances et clients cherchant des professionnels plus directement.',
      de: 'Plattform in Entwicklung, die Freelancer und Kunden, die Fachleute suchen, direkter verbindet.',
    },
    problem: {
      pt: 'Achar um profissional ou um cliente de forma clara e direta ainda é um processo espalhado por várias plataformas.',
      en: 'Finding a professional or a client clearly and directly is still scattered across several platforms.',
      es: 'Encontrar un profesional o un cliente de forma clara y directa sigue disperso en varias plataformas.',
      fr: 'Trouver un professionnel ou un client de façon claire reste dispersé sur plusieurs plateformes.',
      de: 'Fachleute oder Kunden klar und direkt zu finden ist über mehrere Plattformen verstreut.',
    },
    solution: {
      pt: 'Mercado de serviços com perfis, busca e conexão direta entre quem oferece e quem procura trabalho.',
      en: 'Service marketplace with profiles, search and direct connection between offer and demand.',
      es: 'Mercado de servicios con perfiles, búsqueda y conexión directa entre oferta y demanda.',
      fr: 'Marché de services avec profils, recherche et connexion directe entre l’offre et la demande.',
      de: 'Dienstleistungsmarktplatz mit Profilen, Suche und direkter Verbindung zwischen Angebot und Nachfrage.',
    },
    contribution: {
      pt: 'Em desenvolvimento — estrutura de perfis, cadastro de serviços e o fluxo de conexão entre as partes. [CONFIRMAR]',
      en: 'In development — profile structure, service listing and the connection flow between parties. [CONFIRMAR]',
      es: 'En desarrollo — estructura de perfiles, registro de servicios y el flujo de conexión entre las partes. [CONFIRMAR]',
      fr: 'En développement — structure des profils, inscription des services et flux de connexion entre les parties. [CONFIRMAR]',
      de: 'In Entwicklung — Profilstruktur, Dienstleistungslisten und Verbindungsfluss zwischen den Parteien. [CONFIRMAR]',
    },
    decisions: [
      { pt: 'Foco na conexão direta e simples entre freelancer e cliente. [CONFIRMAR]', en: 'Focus on the direct, simple connection between freelancer and client. [CONFIRMAR]', es: 'Enfoque en la conexión directa y simple entre freelancer y cliente. [CONFIRMAR]', fr: 'Focus sur la connexion directe et simple entre freelance et client. [CONFIRMAR]', de: 'Fokus auf die direkte, einfache Verbindung zwischen Freelancer und Kunde. [CONFIRMAR]' },
    ],
  },
  {
    id: 'woocommerce-raffle',
    name: { pt: 'WooCommerce Raffle Plugin', en: 'WooCommerce Raffle Plugin', es: 'Plugin de Rifas WooCommerce', fr: 'Plugin Tirage WooCommerce', de: 'WooCommerce-Raffle-Plugin' },
    tagline: {
      pt: 'Plugin WordPress para rifas com numeração, sorteio e painel administrativo.',
      en: 'WordPress plugin for raffles with numbering, drawing, and admin panel.',
      es: 'Plugin WordPress para rifas con numeración, sorteo y panel administrativo.',
      fr: 'Plugin WordPress pour tirages avec numérotation, tirage au sort et panneau admin.',
      de: 'WordPress-Plugin für Verlosungen mit Nummerierung, Ziehung und Admin-Panel.',
    },
    category: 'web',
    stage: 'implemented',
    year: '2024',
    stack: ['PHP', 'WordPress', 'WooCommerce', 'MySQL'],
    featured: true,
    visual: 'mock-plugin',
    links: { repo: null, demo: null },
    context: {
      pt: 'Plugin sob medida para loja WooCommerce que precisava vender números de rifa com controle de estoque por número.',
      en: 'Custom plugin for a WooCommerce store that needed to sell raffle numbers with per-number stock control.',
      es: 'Plugin a medida para una tienda WooCommerce que necesitaba vender números de rifa con control por número.',
      fr: 'Plugin sur mesure pour une boutique WooCommerce devant vendre des numéros de tirage avec contrôle par numéro.',
      de: 'Maßgeschneidertes Plugin für einen WooCommerce-Shop, der Losnummern mit Bestand pro Nummer verkaufen musste.',
    },
    problem: {
      pt: 'WooCommerce padrão não controla números individuais nem sorteio.',
      en: 'Default WooCommerce does not handle individual numbers or drawing.',
      es: 'WooCommerce por defecto no controla números individuales ni sorteo.',
      fr: 'WooCommerce par défaut ne gère pas les numéros individuels ni le tirage.',
      de: 'Standard-WooCommerce verwaltet weder einzelne Nummern noch die Ziehung.',
    },
    solution: {
      pt: 'Plugin com tabela própria, reserva de número no checkout e tela de sorteio no admin.',
      en: 'Plugin with its own table, number reservation at checkout, and draw screen in admin.',
      es: 'Plugin con tabla propia, reserva de número en checkout y pantalla de sorteo en admin.',
      fr: 'Plugin avec table dédiée, réservation au checkout et écran de tirage en admin.',
      de: 'Plugin mit eigener Tabelle, Nummernreservierung beim Checkout und Ziehungsbildschirm im Admin.',
    },
    contribution: {
      pt: 'Modelei os dados, implementei hooks do WooCommerce e a interface de administração.',
      en: 'Modeled the data, implemented WooCommerce hooks and the admin interface.',
      es: 'Modelé los datos, implementé hooks de WooCommerce y la interfaz de administración.',
      fr: 'J’ai modélisé les données, implémenté les hooks WooCommerce et l’interface admin.',
      de: 'Ich modellierte die Daten, implementierte WooCommerce-Hooks und die Admin-Oberfläche.',
    },
    decisions: [
      { pt: 'Tabela dedicada para evitar colisões com pedidos.', en: 'Dedicated table to avoid collisions with orders.', es: 'Tabla dedicada para evitar colisiones con pedidos.', fr: 'Table dédiée pour éviter les collisions avec les commandes.', de: 'Eigene Tabelle, um Kollisionen mit Bestellungen zu vermeiden.' },
      { pt: 'Reserva temporária de número para evitar conflito no checkout.', en: 'Temporary number reservation to avoid checkout conflicts.', es: 'Reserva temporal de número para evitar conflicto en el checkout.', fr: 'Réservation temporaire pour éviter les conflits au checkout.', de: 'Temporäre Nummernreservierung zur Vermeidung von Checkout-Konflikten.' },
    ],
  },
  {
    id: 'android-tool',
    name: { pt: 'Android Utility Tool', en: 'Android Utility Tool', es: 'Herramienta Android', fr: 'Outil Android', de: 'Android-Tool' },
    tagline: {
      pt: 'Utilitário desktop para automatizar tarefas ADB em dispositivos Android.',
      en: 'Desktop utility for automating ADB tasks on Android devices.',
      es: 'Utilidad de escritorio para automatizar tareas ADB en dispositivos Android.',
      fr: 'Utilitaire bureau pour automatiser les tâches ADB sur appareils Android.',
      de: 'Desktop-Tool zur Automatisierung von ADB-Aufgaben auf Android-Geräten.',
    },
    category: 'desktop',
    stage: 'prototype',
    year: '2024',
    stack: ['Python', 'ADB', 'Tkinter'],
    featured: false,
    visual: 'mock-adb',
    links: { repo: null, demo: null },
    context: {
      pt: 'Ferramenta pessoal para agilizar tarefas repetitivas ao configurar dispositivos Android.',
      en: 'Personal tool to speed up repetitive tasks when setting up Android devices.',
      es: 'Herramienta personal para agilizar tareas repetitivas al configurar dispositivos Android.',
      fr: 'Outil personnel pour accélérer les tâches répétitives lors de la configuration d’appareils Android.',
      de: 'Persönliches Tool zur Beschleunigung repetitiver Aufgaben bei der Einrichtung von Android-Geräten.',
    },
    problem: {
      pt: 'Executar comandos ADB manualmente é lento e propenso a erro.',
      en: 'Running ADB commands manually is slow and error-prone.',
      es: 'Ejecutar comandos ADB manualmente es lento y propenso a errores.',
      fr: 'Exécuter des commandes ADB manuellement est lent et sujet aux erreurs.',
      de: 'ADB-Befehle manuell auszuführen ist langsam und fehleranfällig.',
    },
    solution: {
      pt: 'Interface gráfica simples que encapsula comandos ADB comuns em botões de ação.',
      en: 'Simple GUI that wraps common ADB commands into action buttons.',
      es: 'Interfaz gráfica simple que encapsula comandos ADB comunes en botones de acción.',
      fr: 'Interface graphique simple encapsulant les commandes ADB courantes en boutons.',
      de: 'Einfache GUI, die gängige ADB-Befehle in Aktionsschaltflächen kapselt.',
    },
    contribution: {
      pt: 'Prototipei a interface, mapeei os comandos e implementei feedback de execução.',
      en: 'Prototyped the UI, mapped commands, and implemented execution feedback.',
      es: 'Prototipé la interfaz, mapeé los comandos e implementé feedback de ejecución.',
      fr: 'J’ai prototypé l’UI, cartographié les commandes et implémenté le retour d’exécution.',
      de: 'Ich prototypisierte die UI, kartierte Befehle und implementierte Ausführungsfeedback.',
    },
    decisions: [
      { pt: 'Python + Tkinter para protótipo rápido sem dependências pesadas.', en: 'Python + Tkinter for a fast prototype without heavy dependencies.', es: 'Python + Tkinter para prototipo rápido sin dependencias pesadas.', fr: 'Python + Tkinter pour un prototype rapide sans dépendances lourdes.', de: 'Python + Tkinter für einen schnellen Prototyp ohne schwere Abhängigkeiten.' },
      { pt: 'Log visível de cada comando para depuração.', en: 'Visible log of each command for debugging.', es: 'Log visible de cada comando para depuración.', fr: 'Journal visible de chaque commande pour le débogage.', de: 'Sichtbares Log jedes Befehls zur Fehlersuche.' },
    ],
  },
];

// Objeto da iniciativa SVR (não é um case de código — é a empresa em fundação).
export const svr = {
  products: [
    { id: 'svr-mod', name: { pt: 'SVR MOD', en: 'SVR MOD', es: 'SVR MOD', fr: 'SVR MOD', de: 'SVR MOD' }, status: 'planned', summary: { pt: 'Bot de moderação para comunidades. [CONFIRMAR]', en: 'Moderation bot for communities. [CONFIRMAR]', es: 'Bot de moderación para comunidades. [CONFIRMAR]', fr: 'Bot de modération pour communautés. [CONFIRMAR]', de: 'Moderations-Bot für Communities. [CONFIRMAR]' } },
    { id: 'svr-creat', name: { pt: 'SVR Creat', en: 'SVR Creat', es: 'SVR Creat', fr: 'SVR Creat', de: 'SVR Creat' }, status: 'planned', summary: { pt: 'Ferramenta para criação e gestão de conteúdo. [CONFIRMAR]', en: 'Content creation and management tool. [CONFIRMAR]', es: 'Herramienta de creación y gestión de contenido. [CONFIRMAR]', fr: 'Outil de création et de gestion de contenu. [CONFIRMAR]', de: 'Tool für Content-Erstellung und -Verwaltung. [CONFIRMAR]' } },
    { id: 'svr-pulse', name: { pt: 'SVR Pulse', en: 'SVR Pulse', es: 'SVR Pulse', fr: 'SVR Pulse', de: 'SVR Pulse' }, status: 'planned', summary: { pt: 'Sistema de automação e monitoramento. [CONFIRMAR]', en: 'Automation and monitoring system. [CONFIRMAR]', es: 'Sistema de automatización y monitoreo. [CONFIRMAR]', fr: 'Système d’automatisation et de surveillance. [CONFIRMAR]', de: 'Automatisierungs- und Überwachungssystem. [CONFIRMAR]' } },
  ],
  phases: [
    { pt: 'Fundação', en: 'Foundation', es: 'Fundación', fr: 'Fondation', de: 'Gründung' },
    { pt: 'Estrutura', en: 'Structure', es: 'Estructura', fr: 'Structure', de: 'Aufbau' },
    { pt: 'Análise', en: 'Analysis', es: 'Análisis', fr: 'Analyse', de: 'Analyse' },
    { pt: 'Validação', en: 'Validation', es: 'Validación', fr: 'Validation', de: 'Validierung' },
  ],
};

export function getProjectById(id) {
  return projects.find((p) => p.id === id);
}
export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
export function getProjectsByCategory(category) {
  if (!category || category === 'all') return projects;
  return projects.filter((p) => p.category === category);
}
