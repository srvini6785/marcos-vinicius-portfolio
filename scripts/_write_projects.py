import io, os
path = r"C:\Users\Occds Santos\Desktop\portfolio\src\data\projects.js"
content = r'''/**
 * FONTE ÚNICA DOS CASES DE PROJETO
 */
export const STAGE_LABELS = {
  'implemented':    { pt: 'Implementado', en: 'Implemented', es: 'Implementado', fr: 'Implémenté', de: 'Implementiert' },
  'in-development': { pt: 'Em desenvolvimento', en: 'In development', es: 'En desarrollo', fr: 'En développement', de: 'In Entwicklung' },
  'prototype':      { pt: 'Protótipo', en: 'Prototype', es: 'Prototipo', fr: 'Prototype', de: 'Prototyp' },
  'planned':        { pt: 'Planejado', en: 'Planned', es: 'Planeado', fr: 'Planifié', de: 'Geplant' },
};

export const CATEGORY_LABELS = {
  'web':          { pt: 'Web', en: 'Web', es: 'Web', fr: 'Web', de: 'Web' },
  'desktop':      { pt: 'Desktop', en: 'Desktop', es: 'Escritorio', fr: 'Bureau', de: 'Desktop' },
  'integration':  { pt: 'Integrações', en: 'Integrations', es: 'Integraciones', fr: 'Intégrations', de: 'Integrationen' },
  'system':       { pt: 'Sistema', en: 'System', es: 'Sistema', fr: 'Système', de: 'System' },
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
    id: 'bot-discord',
    name: { pt: 'Bot Discord.js v14', en: 'Discord.js v14 Bot', es: 'Bot Discord.js v14', fr: 'Bot Discord.js v14', de: 'Discord.js v14 Bot' },
    tagline: {
      pt: 'Bot modular com comandos slash, automações e integração com API externa.',
      en: 'Modular bot with slash commands, automations, and external API integration.',
      es: 'Bot modular con comandos slash, automatizaciones e integración con API externa.',
      fr: 'Bot modulaire avec commandes slash, automatisations et intégration API externe.',
      de: 'Modularer Bot mit Slash-Commands, Automationen und externer API-Integration.',
    },
    category: 'integration',
    stage: 'implemented',
    year: '2025',
    stack: ['Node.js', 'Discord.js v14', 'REST API'],
    featured: true,
    links: {
      repo: 'https://github.com/srvini6785/marcos-vinicius-portfolio',
      demo: null,
    },
    context: {
      pt: 'Bot para servidor pessoal/comunidade, com foco em comandos úteis e presença online confiável.',
      en: 'Bot for a personal/community server, focused on useful commands and reliable online presence.',
      es: 'Bot para servidor personal/comunidad, enfocado en comandos útiles y presencia confiable.',
      fr: 'Bot pour serveur personnel/communauté, axé sur des commandes utiles et une présence fiable.',
      de: 'Bot für einen persönlichen/Community-Server, fokussiert auf nützliche Befehle und zuverlässige Präsenz.',
    },
    problem: {
      pt: 'Comandos espalhados e sem padrão dificultavam manutenção e evolução do bot.',
      en: 'Scattered, inconsistent commands made the bot hard to maintain and evolve.',
      es: 'Comandos dispersos y sin estándar dificultaban el mantenimiento y la evolución del bot.',
      fr: 'Des commandes dispersées et incohérentes rendaient le bot difficile à maintenir.',
      de: 'Verstreute, inkonsistente Befehle machten den Bot schwer wartbar.',
    },
    solution: {
      pt: 'Arquitetura modular com carregamento dinâmico de comandos, eventos e handlers separados.',
      en: 'Modular architecture with dynamic command loading, separate events and handlers.',
      es: 'Arquitectura modular con carga dinámica de comandos, eventos y handlers separados.',
      fr: 'Architecture modulaire avec chargement dynamique des commandes, événements et handlers séparés.',
      de: 'Modulare Architektur mit dynamischem Laden von Befehlen, separaten Events und Handlern.',
    },
    contribution: {
      pt: 'Estruturei os módulos, implementei comandos slash e integrei a API de perfil usada pelo portfólio.',
      en: 'Structured the modules, implemented slash commands, and integrated the profile API used by the portfolio.',
      es: 'Estructuré los módulos, implementé comandos slash e integré la API de perfil usada por el portafolio.',
      fr: 'J\'ai structuré les modules, implémenté les commandes slash et intégré l\'API de profil du portfolio.',
      de: 'Ich strukturierte die Module, implementierte Slash-Commands und integrierte die vom Portfolio genutzte Profil-API.',
    },
    decisions: [
      { pt: 'Discord.js v14 com slash commands nativos.', en: 'Discord.js v14 with native slash commands.', es: 'Discord.js v14 con comandos slash nativos.', fr: 'Discord.js v14 avec commandes slash natives.', de: 'Discord.js v14 mit nativen Slash-Commands.' },
      { pt: 'Separação de comandos/eventos para facilitar manutenção.', en: 'Command/event separation for easier maintenance.', es: 'Separación de comandos/eventos para facilitar mantenimiento.', fr: 'Séparation commandes/événements pour faciliter la maintenance.', de: 'Trennung von Befehlen/Events für einfachere Wartung.' },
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
      de: 'Individuelles Plugin für einen WooCommerce-Shop zum Verkauf von Losnummern mit Bestandskontrolle pro Nummer.',
    },
    problem: {
      pt: 'WooCommerce padrão não suporta venda de números individuais com reserva e sorteio.',
      en: 'Stock WooCommerce does not support selling individual numbers with reservation and drawing.',
      es: 'WooCommerce estándar no soporta vender números individuales con reserva y sorteo.',
      fr: 'WooCommerce standard ne supporte pas la vente de numéros individuels avec réservation et tirage.',
      de: 'Standard-WooCommerce unterstützt keinen Verkauf einzelner Nummern mit Reservierung und Ziehung.',
    },
    solution: {
      pt: 'Plugin com tipo de produto customizado, tabela própria, reserva temporária e sorteio auditável no admin.',
      en: 'Plugin with custom product type, own table, temporary reservation, and auditable admin drawing.',
      es: 'Plugin con tipo de producto personalizado, tabla propia, reserva temporal y sorteo auditable en admin.',
      fr: 'Plugin avec type de produit personnalisé, table propre, réservation temporaire et tirage auditable.',
      de: 'Plugin mit eigenem Produkttyp, eigener Tabelle, temporärer Reservierung und nachvollziehbarer Ziehung.',
    },
    contribution: {
      pt: 'Desenvolvi o plugin completo: modelagem, hooks WooCommerce, interface de seleção e painel de sorteio.',
      en: 'Built the full plugin: modeling, WooCommerce hooks, selection UI, and drawing panel.',
      es: 'Desarrollé el plugin completo: modelado, hooks WooCommerce, interfaz de selección y panel de sorteo.',
      fr: 'J\'ai développé le plugin complet : modélisation, hooks WooCommerce, UI de sélection et panneau de tirage.',
      de: 'Ich entwickelte das komplette Plugin: Modellierung, WooCommerce-Hooks, Auswahl-UI und Ziehungspanel.',
    },
    decisions: [
      { pt: 'Tabela própria para evitar sobrecarga no postmeta.', en: 'Own table to avoid postmeta overhead.', es: 'Tabla propia para evitar sobrecarga en postmeta.', fr: 'Table propre pour éviter la surcharge postmeta.', de: 'Eigene Tabelle, um Postmeta-Overhead zu vermeiden.' },
      { pt: 'Reserva temporária de números para evitar conflitos no checkout.', en: 'Temporary number reservation to avoid checkout conflicts.', es: 'Reserva temporal de números para evitar conflictos en el checkout.', fr: 'Réservation temporaire des numéros pour éviter les conflits au checkout.', de: 'Temporäre Nummernreservierung zur Vermeidung von Checkout-Konflikten.' },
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
'''
with io.open(path, 'w', encoding='utf-8', newline='\n') as f:
    f.write(content)
print('ok', os.path.getsize(path))
