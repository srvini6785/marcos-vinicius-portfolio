/**
 * Fonte única dos cases de projeto.
 * Conteúdo factual — não inventar métricas, clientes ou resultados.
 */
export const STAGE_LABELS = {
  implemented:    { pt: 'Implementado', en: 'Implemented', es: 'Implementado', fr: 'Implémenté', de: 'Implementiert' },
  'in-development': { pt: 'Em desenvolvimento', en: 'In development', es: 'En desarrollo', fr: 'En développement', de: 'In Entwicklung' },
  prototype:      { pt: 'Protótipo', en: 'Prototype', es: 'Prototipo', fr: 'Prototype', de: 'Prototyp' },
  planned:        { pt: 'Planejado', en: 'Planned', es: 'Planeado', fr: 'Planifié', de: 'Geplant' },
};

export const CATEGORY_LABELS = {
  web:         { pt: 'Web', en: 'Web', es: 'Web', fr: 'Web', de: 'Web' },
  desktop:     { pt: 'Desktop', en: 'Desktop', es: 'Escritorio', fr: 'Bureau', de: 'Desktop' },
  integration: { pt: 'Integrações', en: 'Integrations', es: 'Integraciones', fr: 'Intégrations', de: 'Integrationen' },
  system:      { pt: 'Sistema', en: 'System', es: 'Sistema', fr: 'Système', de: 'System' },
};

export const projects = [
  {
    id: 'occds',
    name: { pt: 'OCCDS BETA', en: 'OCCDS BETA', es: 'OCCDS BETA', fr: 'OCCDS BETA', de: 'OCCDS BETA' },
    tagline: {
      pt: 'Dashboard financeiro pessoal com visão de fluxo, contas e recorrências.',
      en: 'Personal finance dashboard with cash flow, accounts, and recurring items.',
      es: 'Panel financiero personal con flujo de caja, cuentas y recurrencias.',
      fr: 'Tableau de bord financier personnel avec flux, comptes et récurrences.',
      de: 'Persönliches Finanz-Dashboard mit Cashflow, Konten und Wiederholungen.',
    },
    category: 'web',
    stage: 'implemented',
    year: '2025',
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    featured: true,
    links: {
      repo: 'https://github.com/srvini6785/marcos-vinicius-portfolio',
      demo: null,
    },
    context: {
      pt: 'Projeto de estudo e uso pessoal para organizar finanças com interface clara e sem depender de backend.',
      en: 'Study and personal-use project to organize finances with a clear interface, without depending on a backend.',
      es: 'Proyecto de estudio y uso personal para organizar finanzas con una interfaz clara, sin depender de backend.',
      fr: 'Projet d\'étude et d\'usage personnel pour organiser les finances avec une interface claire, sans backend.',
      de: 'Studien- und Eigenprojekt zur Organisation von Finanzen mit klarer Oberfläche, ohne Backend.',
    },
    problem: {
      pt: 'Planilhas soltas dificultam ver saldo, contas a pagar e recorrências no mesmo lugar.',
      en: 'Scattered spreadsheets make it hard to see balance, bills, and recurring items in one place.',
      es: 'Las hojas de cálculo dispersas dificultan ver saldo, cuentas y recurrencias en un solo lugar.',
      fr: 'Des feuilles de calcul dispersées rendent difficile la vue d\'ensemble du solde, des factures et des récurrences.',
      de: 'Verstreute Tabellen erschweren es, Saldo, Rechnungen und Wiederholungen an einem Ort zu sehen.',
    },
    solution: {
      pt: 'Dashboard web local com painéis de resumo, cadastro de transações e persistência no navegador.',
      en: 'Local web dashboard with summary panels, transaction entry, and browser persistence.',
      es: 'Panel web local con resúmenes, registro de transacciones y persistencia en el navegador.',
      fr: 'Tableau de bord web local avec résumés, saisie de transactions et persistance navigateur.',
      de: 'Lokales Web-Dashboard mit Übersichten, Transaktionserfassung und Browser-Persistenz.',
    },
    contribution: {
      pt: 'Defini a estrutura de dados, implementei a interface responsiva e a lógica de cálculo e persistência.',
      en: 'Defined the data structure, implemented the responsive UI and the calculation/persistence logic.',
      es: 'Definí la estructura de datos, implementé la interfaz responsiva y la lógica de cálculo y persistencia.',
      fr: 'J\'ai défini la structure de données, implémenté l\'UI responsive et la logique de calcul/persistance.',
      de: 'Ich definierte die Datenstruktur, implementierte die responsive UI und die Berechnungs-/Persistenzlogik.',
    },
    decisions: [
      { pt: 'Persistência local para uso pessoal sem servidor.', en: 'Local persistence for personal use without a server.', es: 'Persistencia local para uso personal sin servidor.', fr: 'Persistance locale pour un usage personnel sans serveur.', de: 'Lokale Persistenz für persönliche Nutzung ohne Server.' },
      { pt: 'Interface focada em leitura rápida de saldo e pendências.', en: 'Interface focused on quick reading of balance and pending items.', es: 'Interfaz enfocada en lectura rápida de saldo y pendientes.', fr: 'Interface centrée sur la lecture rapide du solde et des éléments en attente.', de: 'Oberfläche für schnelles Erfassen von Saldo und offenen Posten.' },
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
      fr: 'J\'ai modélisé les données, implémenté les hooks WooCommerce et l\'interface admin.',
      de: 'Ich modellierte die Daten, implementierte WooCommerce-Hooks und die Admin-Oberfläche.',
    },
    decisions: [
      { pt: 'Tabela dedicada para evitar colisões com pedidos.', en: 'Dedicated table to avoid collisions with orders.', es: 'Tabla dedicada para evitar colisiones con pedidos.', fr: 'Table dédiée pour éviter les collisions avec les commandes.', de: 'Eigene Tabelle, um Kollisionen mit Bestellungen zu vermeiden.' },
      { pt: 'Reserva temporária de número para evitar conflito no checkout.', en: 'Temporary number reservation to avoid checkout conflicts.', es: 'Reserva temporal de número para evitar conflicto en el checkout.', fr: 'Réservation temporaire pour éviter les conflits au checkout.', de: 'Temporäre Nummernreservierung zur Vermeidung von Checkout-Konflikten.' },
    ],
  },
  {
    id: 'bot-discord',
    name: { pt: 'Bot Discord', en: 'Discord Bot', es: 'Bot de Discord', fr: 'Bot Discord', de: 'Discord-Bot' },
    tagline: {
      pt: 'Bot para automação de comunidade com comandos, moderação e integrações.',
      en: 'Community automation bot with commands, moderation, and integrations.',
      es: 'Bot para automatización de comunidad con comandos, moderación e integraciones.',
      fr: 'Bot d\'automatisation de communauté avec commandes, modération et intégrations.',
      de: 'Bot zur Community-Automatisierung mit Befehlen, Moderation und Integrationen.',
    },
    category: 'integration',
    stage: 'prototype',
    year: '2024',
    stack: ['Node.js', 'discord.js', 'APIs'],
    featured: true,
    links: { repo: null, demo: null },
    context: {
      pt: 'Projeto de estudo para automatizar rotinas de comunidades no Discord, com foco em comandos e moderação.',
      en: 'Study project to automate Discord community routines, focused on commands and moderation.',
      es: 'Proyecto de estudio para automatizar rutinas de comunidades en Discord, con foco en comandos y moderación.',
      fr: 'Projet d\'étude pour automatiser les routines de communautés Discord, centré sur les commandes et la modération.',
      de: 'Studienprojekt zur Automatisierung von Discord-Community-Routinen mit Fokus auf Befehle und Moderation.',
    },
    problem: {
      pt: 'Tarefas repetitivas de moderação e organização consomem tempo de quem administra a comunidade.',
      en: 'Repetitive moderation and organization tasks consume community admin time.',
      es: 'Las tareas repetitivas de moderación y organización consumen tiempo de administración.',
      fr: 'Les tâches répétitives de modération et d\'organisation consomment du temps d\'administration.',
      de: 'Wiederholte Moderations- und Organisationsaufgaben kosten Admin-Zeit.',
    },
    solution: {
      pt: 'Bot modular com comandos de utilidade, fluxos básicos de moderação e estrutura pronta para novas integrações.',
      en: 'Modular bot with utility commands, basic moderation flows, and a structure ready for new integrations.',
      es: 'Bot modular con comandos de utilidad, flujos básicos de moderación y estructura lista para nuevas integraciones.',
      fr: 'Bot modulaire avec commandes utilitaires, flux de modération de base et structure prête pour de nouvelles intégrations.',
      de: 'Modularer Bot mit Utility-Befehlen, grundlegenden Moderationsabläufen und erweiterbarer Struktur.',
    },
    contribution: {
      pt: 'Estruturei os comandos, implementei handlers de eventos e organizei o projeto para evolução incremental.',
      en: 'Structured commands, implemented event handlers, and organized the project for incremental evolution.',
      es: 'Estructuré los comandos, implementé handlers de eventos y organicé el proyecto para evolución incremental.',
      fr: 'J\'ai structuré les commandes, implémenté les handlers d\'événements et organisé le projet pour évoluer.',
      de: 'Ich strukturierte Befehle, implementierte Event-Handler und organisierte das Projekt für inkrementelle Weiterentwicklung.',
    },
    decisions: [
      { pt: 'Arquitetura modular para adicionar comandos sem mexer no núcleo.', en: 'Modular architecture to add commands without touching the core.', es: 'Arquitectura modular para añadir comandos sin tocar el núcleo.', fr: 'Architecture modulaire pour ajouter des commandes sans toucher au cœur.', de: 'Modulare Architektur, um Befehle ohne Kernänderungen hinzuzufügen.' },
      { pt: 'Separação clara entre eventos, comandos e serviços.', en: 'Clear separation between events, commands, and services.', es: 'Separación clara entre eventos, comandos y servicios.', fr: 'Séparation claire entre événements, commandes et services.', de: 'Klare Trennung zwischen Events, Befehlen und Services.' },
    ],
  },
  {
    id: 'android-tool',
    name: { pt: 'Android Utility Tool', en: 'Android Utility Tool', es: 'Herramienta Android', fr: 'Outil Android', de: 'Android-Tool' },
    tagline: {
      pt: 'Utilitário desktop para automação de tarefas ADB em dispositivos Android.',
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
    links: { repo: null, demo: null },
    context: {
      pt: 'Ferramenta pessoal para agilizar tarefas repetitivas ao configurar dispositivos Android.',
      en: 'Personal tool to speed up repetitive tasks when setting up Android devices.',
      es: 'Herramienta personal para agilizar tareas repetitivas al configurar dispositivos Android.',
      fr: 'Outil personnel pour accélérer les tâches répétitives lors de la configuration d\'appareils Android.',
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
      fr: 'J\'ai prototypé l\'UI, cartographié les commandes et implémenté le retour d\'exécution.',
      de: 'Ich prototypisierte die UI, kartierte Befehle und implementierte Ausführungsfeedback.',
    },
    decisions: [
      { pt: 'Python + Tkinter para protótipo rápido sem dependências pesadas.', en: 'Python + Tkinter for a fast prototype without heavy dependencies.', es: 'Python + Tkinter para prototipo rápido sin dependencias pesadas.', fr: 'Python + Tkinter pour un prototype rapide sans dépendances lourdes.', de: 'Python + Tkinter für einen schnellen Prototyp ohne schwere Abhängigkeiten.' },
      { pt: 'Log visível de cada comando para depuração.', en: 'Visible log of each command for debugging.', es: 'Log visible de cada comando para depuración.', fr: 'Journal visible de chaque commande pour le débogage.', de: 'Sichtbares Log jedes Befehls zur Fehlersuche.' },
    ],
  },
];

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
