// Text is authored here. No external values enter these HTML templates.
const projects = [
  {
    teaser:'Sistemas e bots sob medida|Custom systems and bots|Sistemas y bots a medida|Systèmes et bots sur mesure|Individuelle Systeme und Bots',
    id:'svr', name:'SVR Company', stage:'buildingBadge', stack:['Node.js','Express','Vite','libSQL'],
    url:'https://svr-company.pages.dev/', art:'svr',
    problem:'Cada comunidade tem regras e rotinas próprias. Bots prontos nem sempre acompanham o trabalho da equipe.|Every community has its own rules and workflows. Off-the-shelf bots rarely cover them all.|Cada comunidad tiene sus propias reglas y rutinas. Los bots estándar no siempre se adaptan.|Les règles et les usages varient selon les communautés. Les bots standards ne couvrent pas tous les besoins.|Jede Community hat eigene Regeln und Abläufe. Standardbots passen selten zu allen Anforderungen.',
    work:'Fundei a SVR com Storm para desenvolver sistemas e bots sob medida. A prévia do site já apresenta a empresa, os produtos e as fases do projeto.|Storm and I founded SVR to build custom systems and bots. The site preview introduces the company, products and project phases.|Fundé SVR con Storm para crear sistemas y bots a medida. La vista previa presenta la empresa, los productos y las fases.|Avec Storm, j’ai fondé SVR pour créer des systèmes et des bots sur mesure. Le site présente déjà la société, les produits et les étapes.|Mit Storm gründete ich SVR für individuelle Systeme und Bots. Die Vorschau stellt das Unternehmen, die Produkte und die Phasen vor.',
    detail:'O SVR MOD está em desenvolvimento para que moderadores possam ajustar as regras de automação. Planejamos reutilizar módulos de bots e microsserviços com o SVR Creat e acompanhar a atividade das comunidades com o SVR Pulse.|SVR MOD is in development to let moderators configure automated rules. The plan is to reuse bot and microservice modules with SVR Creat and measure community activity with SVR Pulse.|SVR MOD está en desarrollo para configurar reglas automáticas. Planeamos reutilizar módulos con SVR Creat y medir la actividad con SVR Pulse.|SVR MOD permettra de régler la modération automatique. SVR Creat vise la réutilisation de modules et SVR Pulse le suivi de l’activité.|SVR MOD soll Moderationsregeln konfigurierbar machen. SVR Creat ist für wiederverwendbare Module geplant, SVR Pulse für Aktivitätsanalysen.',
  },
  {
    teaser:'Painel de moderação para Discord|Moderation dashboard for Discord|Panel de moderación para Discord|Tableau de modération pour Discord|Moderationsdashboard für Discord',
    id:'kage-bot', name:'Kage Bot', stage:'buildingBadge', stack:['Discord.js v14','MongoDB','Node.js'], art:'kage',
    url:'https://github.com/srvini6785/kage',
    problem:'Configurar cargos, permissões e regras em vários canais exige repetir etapas e conferir cada alteração.|Setting roles, permissions and rules across channels means repeating steps and reviewing every change.|Configurar roles, permisos y reglas en varios canales exige repetir pasos y revisar cada cambio.|Configurer les rôles, permissions et règles sur plusieurs salons multiplie les vérifications.|Rollen, Rechte und Regeln für viele Kanäle einzurichten erfordert viele wiederholte Prüfungen.',
    work:'Dividi o bot em módulos e criei um painel para montar servidores, editar embeds e revisar regras de moderação.|I split the bot into modules and built a dashboard for server setup, embed editing and moderation rules.|Dividí el bot en módulos y creé un panel para configurar servidores, editar embeds y revisar reglas.|J’ai créé des modules et un tableau de bord pour configurer les serveurs, les embeds et les règles.|Ich entwickelte Module und ein Dashboard für Serveraufbau, Embeds und Moderationsregeln.',
    detail:'O construtor organiza estrutura, cargos, mensagens e segurança em quatro etapas. É possível comparar versões, reutilizar modelos em JSON e desfazer edições. O assistente de IA aceita provedores compatíveis com a API da OpenAI.|The builder guides users through structure, roles, messages and security. It supports version comparisons, JSON templates, undo and an assistant for OpenAI-compatible providers.|El asistente recorre estructura, roles, mensajes y seguridad. Admite comparar versiones, reutilizar JSON, deshacer cambios e integrar IA compatible con OpenAI.|Le parcours couvre la structure, les rôles, les messages et la sécurité. Il permet les comparaisons, les modèles JSON, l’annulation et une IA compatible OpenAI.|Der Assistent führt durch Struktur, Rollen, Nachrichten und Sicherheit. Versionsvergleich, JSON-Vorlagen, Rückgängig und OpenAI-kompatible KI sind integriert.',
  },
  {
    id:'kyze', name:'Kyze', stage:'buildingBadge', stack:['Next.js','TypeScript','Prisma','PostgreSQL'], art:'kyze',
    problem:'Encontrar um freelancer, combinar o serviço e acompanhar o pedido costuma envolver ferramentas diferentes.|Finding a freelancer, discussing a service and tracking the order often takes several tools.|Encontrar un freelancer, acordar el servicio y seguir el pedido suele requerir varias herramientas.|Trouver un indépendant, discuter du service et suivre la commande demande souvent plusieurs outils.|Freelancer-Suche, Abstimmung und Auftragsverfolgung sind oft auf mehrere Tools verteilt.',
    work:'Estou desenvolvendo uma plataforma de serviços com catálogo, perfis de freelancers, pedidos e mensagens.|I am building a services marketplace with listings, freelancer profiles, orders and messaging.|Estoy creando una plataforma de servicios con catálogo, perfiles, pedidos y mensajes.|Je développe une plateforme avec catalogue, profils, commandes et messagerie.|Ich entwickle einen Marktplatz mit Katalog, Profilen, Aufträgen und Nachrichten.',
    detail:'A aplicação já tem rotas para explorar serviços, abrir perfis e acessar o painel de pedidos. A camada de dados usa Prisma com PostgreSQL. O projeto segue em desenvolvimento.|There are routes for browsing services, opening profiles and viewing orders. The data layer uses Prisma with PostgreSQL. Development is ongoing.|Ya hay rutas para explorar servicios, consultar perfiles y ver pedidos. La capa de datos usa Prisma y PostgreSQL. El proyecto sigue en desarrollo.|Les pages des services, des profils et des commandes existent déjà. Les données passent par Prisma et PostgreSQL. Le développement continue.|Es gibt bereits Seiten für Dienste, Profile und Aufträge. Die Datenebene nutzt Prisma mit PostgreSQL. Die Entwicklung läuft.',
  },
  {
    teaser:'Plugin de rifas para WooCommerce|Raffle plugin for WooCommerce|Plugin de rifas para WooCommerce|Extension de tombolas pour WooCommerce|Losverkauf für WooCommerce',
    id:'occds', name:'OCCDS', stage:'svrImplemented', stack:['WooCommerce','WordPress','PHP','MySQL'], art:'occds',
    problem:'Uma rifa precisa controlar a disponibilidade de cada número enquanto vários compradores escolhem e pagam.|A raffle must track individual numbers while multiple customers select tickets and check out.|Una rifa debe controlar cada número mientras varias personas eligen y pagan.|Une tombola doit suivre chaque numéro pendant la sélection et le paiement.|Bei gleichzeitigen Käufen muss die Verfügbarkeit jedes Loses feststehen.',
    work:'Integrei ao WooCommerce a seleção de números, as reservas no carrinho e os descontos por quantidade.|I integrated number selection, cart reservations and volume discounts into WooCommerce.|Integré selección de números, reservas y descuentos por cantidad en WooCommerce.|J’ai intégré le choix des numéros, les réservations et les remises par quantité à WooCommerce.|Ich integrierte Nummernwahl, Warenkorbreservierung und Mengenrabatte in WooCommerce.',
    detail:'Modelei os dados e conectei os estados de cada número ao fluxo do pedido. A grade diferencia números disponíveis, reservados e vendidos. A administração fica no WordPress.|I modeled the data and tied ticket states to orders. The grid distinguishes available, reserved and sold tickets. Administration is in WordPress.|Vinculé el estado de cada número al pedido. La cuadrícula distingue disponibles, reservados y vendidos. La gestión se hace en WordPress.|J’ai relié les numéros aux commandes. La grille distingue les numéros disponibles, réservés et vendus. La gestion passe par WordPress.|Ich verknüpfte Nummern mit Bestellungen. Das Raster zeigt freie, reservierte und verkaufte Lose. Die Verwaltung läuft in WordPress.',
  },
  {
    id:'android-tool', name:'Android', stage:'buildingBadge', stack:['ADB','Fastboot','Java','Python'], art:'android',
    problem:'Repetir comandos no terminal torna a configuração de aparelhos mais demorada e sujeita a erros.|Repeated terminal commands make device setup slower and prone to mistakes.|Repetir comandos hace la configuración más lenta y propensa a errores.|La répétition de commandes ralentit la configuration et augmente les erreurs.|Wiederholte Terminalbefehle kosten Zeit und begünstigen Fehler.',
    work:'Criei um protótipo desktop em Python para reunir tarefas de gerenciamento de dispositivos Android em uma interface gráfica.|I built a Python desktop prototype that groups Android management tasks in a graphical interface.|Creé un prototipo de escritorio con Python para gestionar dispositivos Android.|J’ai créé un prototype de bureau en Python pour gérer des appareils Android.|Ich erstellte einen Python-Desktopprototyp zur Verwaltung von Android-Geräten.',
    detail:'O escopo inclui ADB e Fastboot. Interface gráfica: [CONFIRMAR].|The scope includes ADB and Fastboot. GUI toolkit: [CONFIRMAR].|El alcance incluye ADB y Fastboot. Interfaz gráfica: [CONFIRMAR].|Le périmètre couvre ADB et Fastboot. Interface graphique : [CONFIRMAR].|Der Umfang umfasst ADB und Fastboot. GUI-Toolkit: [CONFIRMAR].',
  },
  {
    id:'whatsapp', name:'WhatsApp', stage:'pending', stack:['Java','Python','JavaScript'], art:'whatsapp',
    problem:'Automatizar tarefas repetitivas no WhatsApp.|Automating repeated tasks in WhatsApp.|Automatizar tareas repetitivas en WhatsApp.|Automatiser les tâches répétitives sur WhatsApp.|Wiederkehrende Aufgaben in WhatsApp automatisieren.',
    work:'O escopo da automação e a minha contribuição ainda não estão documentados para publicação.|Scope and contributions are pending documentation for publication.|El alcance y mi contribución están pendientes de documentación.|Le périmètre et ma contribution restent à documenter.|Umfang und eigener Beitrag sind noch nicht dokumentiert.',
    detail:'O diagrama ilustra o conceito de automação. As integrações e a etapa de desenvolvimento ainda precisam de confirmação.|The diagram illustrates the concept. Integrations and development stage are unconfirmed.|El diagrama ilustra el concepto. Las integraciones y el estado están por confirmar.|Le schéma illustre le concept. Les intégrations et l’état restent à préciser.|Die Grafik zeigt das Konzept. Anbindungen und Entwicklungsstand sind offen.',
  },
];
export function projectList(languageIndex) {
  return projects.map(item => {
    const result = { ...item };
    const fields = ['problem','work','detail'];
    if (item.teaser) fields.push('teaser');
    for (const key of fields) {
      const values = item[key].split('|');
      if (values.length !== 5 || values.some(value => !value.trim())) throw Error('Missing project locale ' + item.id);
      result[key] = values[languageIndex];
    }
    result.path = item.id === 'svr' ? '/svr' : '/cases/' + (item.id==='occds'?'woocommerce-raffle':item.id);
    return result;
  });
}
