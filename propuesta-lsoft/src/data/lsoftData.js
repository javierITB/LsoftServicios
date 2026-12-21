export const WHATSAPP_URL =
  'https://wa.me/56995377845?text=Hola%20LSOFT,%20quisiera%20conversar%20sobre%20un%20requerimiento%20tecnol%C3%B3gico%20para%20nuestra%20empresa';

export const NAV_CAPABILITIES = [
  {
    id: 'software',
    title: 'Software a medida y modernización',
    summary: 'Plataformas internas, portales web y evolución gradual de sistemas heredados.',
  },
  {
    id: 'integraciones',
    title: 'Integraciones, APIs y ecosistema ERP',
    summary: 'Conexión estable entre SAP, Softland, Defontana, Dynamics 365 y bases de datos.',
  },
  {
    id: 'cloud',
    title: 'Cloud, servidores y despliegue continuo',
    summary: 'Infraestructura y pipelines CI/CD sobre Microsoft Azure, AWS y Google Cloud.',
  },
  {
    id: 'datos',
    title: 'Datos SQL, seguridad y continuidad',
    summary: 'Modelamiento, optimización de consultas, resguardo de accesos y soporte evolutivo.',
  },
];

export const HERO_NODES = [
  {
    id: 'erp',
    code: 'CAPA 01',
    name: 'Sistemas actuales y ERP',
    detail: 'Conexión directa a SAP, Softland, Defontana, Dynamics 365 y bases corporativas sin interrumpir la operación diaria.',
    tags: ['REST / Web Services', 'Dynamics 365', 'ERP Local'],
    status: 'Sincronización bidireccional',
  },
  {
    id: 'core',
    code: 'CAPA 02',
    name: 'Ingeniería LSOFT a medida',
    detail: 'Aplicaciones web, lógica de negocio y bases de datos SQL diseñadas según las reglas reales de su organización.',
    tags: ['.NET / Python / Node', 'React / TypeScript', 'SQL Server / PostgreSQL'],
    status: 'Arquitectura mantenible',
  },
  {
    id: 'cloud',
    code: 'CAPA 03',
    name: 'Cloud, seguridad y continuidad',
    detail: 'Despliegues controlados, control de identidades, respaldos automatizados y acompañamiento evolutivo post puesta en marcha.',
    tags: ['Microsoft Azure', 'AWS Serverless', 'CI/CD & Monitoreo'],
    status: 'Operación resguardada',
  },
];

export const CAPABILITIES = [
  {
    id: 'software',
    tabLabel: 'Software y Legacy',
    title: 'Aplicaciones a medida y evolución segura de sistemas heredados',
    lead: 'Diseñamos herramientas internas, portales operativos y plataformas web adaptadas a los flujos reales de su equipo, o modernizamos software antiguo por etapas sin detener el negocio.',
    deliverables: [
      'Sistemas internos de gestión, operaciones, aprobaciones y reportería ejecutiva.',
      'Refactorización progresiva y desacoplamiento mediante APIs para plataformas legacy.',
      'Interfaces claras, rápidas y responsivas construidas para uso intensivo diario.',
    ],
    stack: ['C# / .NET', 'React', 'Next.js', 'TypeScript', 'Angular', 'Node.js'],
    blueprint: {
      title: 'Esquema de modernización gradual',
      mode: 'legacy',
      rows: [
        { label: 'Módulo heredado en operación', state: 'Activo sin cortes', tone: 'neutral' },
        { label: 'Capa puente de servicios API REST', state: 'Tráfico validado', tone: 'brand' },
        { label: 'Nueva interfaz web y lógica modular', state: 'En producción', tone: 'teal' },
      ],
      footnote: 'Transición controlada por módulos, preservando integridad histórica y continuidad.',
    },
  },
  {
    id: 'integraciones',
    tabLabel: 'Integraciones y ERP',
    title: 'Conexión limpia entre plataformas, ERPs y procesos operativos',
    lead: 'Eliminamos la doble digitación y los reprocesos manuales integrando sus sistemas comerciales, contables, logísticos y de terreno bajo una arquitectura trazable.',
    deliverables: [
      'APIs y servicios backend para conectar SAP, Softland, Defontana, SharePoint y Dynamics 365.',
      'Automatización de reglas de negocio, validaciones, notificaciones y sincronización de maestros.',
      'Tolerancia a contingencias con colas de reintento, registros de auditoría y control de errores.',
    ],
    stack: ['REST APIs', 'Web Services', 'Python', 'NestJS', 'Java / Spring Boot', 'Dynamics 365'],
    blueprint: {
      title: 'Flujo de integración transaccional',
      mode: 'integration',
      rows: [
        { label: 'ERP / Contabilidad y Bodega', state: 'Origen verificado', tone: 'neutral' },
        { label: 'Bus de integración y reglas LSOFT', state: 'Validación < 120 ms', tone: 'brand' },
        { label: 'Portal comercial y reportería', state: 'Datos conciliados', tone: 'teal' },
      ],
      footnote: 'Integrabilidad sobre las herramientas que su organización ya utiliza.',
    },
  },
  {
    id: 'cloud',
    tabLabel: 'Cloud y DevOps',
    title: 'Infraestructura en la nube, servidores y despliegues automatizados',
    lead: 'Ordenamos sus ambientes de desarrollo, pruebas y producción para que cada cambio salga con respaldo, trazabilidad de versiones y control presupuestario.',
    deliverables: [
      'Migración planificada y arquitectura sobre Microsoft Azure, AWS Serverless y Google Cloud.',
      'Pipelines CI/CD automatizados con Azure DevOps, GitHub Actions y contenedores Docker.',
      'Administración y endurecimiento de servidores Windows Server y Ubuntu Linux.',
    ],
    stack: ['Microsoft Azure', 'AWS Lambda & S3', 'Azure DevOps', 'Docker', 'Windows Server', 'Ubuntu'],
    blueprint: {
      title: 'Pipeline de entrega controlada',
      mode: 'cloud',
      rows: [
        { label: 'Repositorio y control de calidad', state: 'Build verificado', tone: 'neutral' },
        { label: 'Ambiente QA y pruebas de integración', state: 'Aprobación técnica', tone: 'brand' },
        { label: 'Despliegue Cloud con rollback seguro', state: 'Estable', tone: 'teal' },
      ],
      footnote: 'Ambientes separados, secretos protegidos en Key Vault / IAM y monitoreo activo.',
    },
  },
  {
    id: 'datos',
    tabLabel: 'Datos, Seguridad y Soporte',
    title: 'Bases de datos optimizadas, resguardo de activos y soporte evolutivo',
    lead: 'Aseguramos que la información crítica responda con velocidad, cuente con respaldos verificables y disponga de un equipo técnico que acompañe el crecimiento posterior al lanzamiento.',
    deliverables: [
      'Modelamiento relacional, optimización de consultas SQL lentas e índices de alto tráfico.',
      'Gestión de identidades, permisos mínimos (IAM / Azure Key Vault) y revisión preventiva de brechas.',
      'Mantenimiento correctivo, mejoras evolutivas y nuevas funcionalidades bajo acuerdo de continuidad.',
    ],
    stack: ['SQL Server', 'PostgreSQL', 'MySQL', 'Firestore', 'Azure Key Vault', 'AWS IAM'],
    blueprint: {
      title: 'Estado de plataforma y datos',
      mode: 'data',
      rows: [
        { label: 'Consultas críticas e índices SQL', state: 'Tiempo optimizado', tone: 'brand' },
        { label: 'Accesos, llaves y respaldos automáticos', state: 'Política activa', tone: 'teal' },
        { label: 'Mesa de soporte evolutivo LSOFT', state: 'Acompañamiento continuo', tone: 'neutral' },
      ],
      footnote: 'Gobernanza técnica clara desde el primer despliegue hasta la operación diaria.',
    },
  },
];

export const OPERATIONAL_SCENARIOS = [
  {
    domain: 'Operación comercial y financiera',
    challenge: 'Procesos fragmentados entre planillas, correo electrónico y el ERP generan demoras, errores de carga y poca visibilidad para la gerencia.',
    solution: 'Unificación mediante portales internos a medida e integraciones directas con su ERP y bases de datos corporativas.',
    outcome: 'Información consistente en una sola fuente y menor carga administrativa para su equipo.',
  },
  {
    domain: 'Sistemas críticos difíciles de mantener',
    challenge: 'Plataformas construidas hace años siguen sosteniendo el negocio, pero limitan nuevos requerimientos o implican riesgo operacional al modificarlas.',
    solution: 'Diagnóstico de arquitectura, estabilización de base de datos y modernización modular sin reemplazar todo de golpe.',
    outcome: 'Continuidad plena del servicio mientras la plataforma evoluciona a tecnologías vigentes.',
  },
  {
    domain: 'Crecimiento de carga e infraestructura',
    challenge: 'Despliegues manuales, servidores sin estandarización o cuellos de botella en consultas SQL afectan la disponibilidad en momentos clave.',
    solution: 'Ordenamiento de ambientes en Azure o AWS, automatización CI/CD, tuning de datos y esquemas de respaldo.',
    outcome: 'Puestas en producción predecibles, trazabilidad técnica y operación resguardada.',
  },
];

export const ENGAGEMENT_MODELS = [
  {
    id: 'llave-en-mano',
    title: 'Proyecto llave en mano',
    meta: 'Alcance e hitos definidos',
    description:
      'LSOFT asume la ejecución integral desde el levantamiento y diseño técnico hasta las pruebas, puesta en marcha y traspaso documentado.',
    points: [
      'Cronograma y entregables acordados antes de iniciar',
      'Validación periódica de avances junto a sus referentes operativos',
      'Acompañamiento de estabilización posterior a la salida a producción',
    ],
    ctaLabel: 'Cotizar proyecto cerrado',
  },
  {
    id: 'celula-especialistas',
    title: 'Célula o especialistas integrados',
    meta: 'Capacidad técnica flexible',
    description:
      'Incorporamos desarrolladores senior, arquitectos cloud o especialistas en datos respaldados por la supervisión técnica de LSOFT para acelerar su hoja de ruta.',
    points: [
      'Perfiles en .NET, React, Angular, Python, Node, Java, Cloud o SQL',
      'Integración directa a los repositorios y dinámicas de su organización',
      'Continuidad técnica resguardada sin fricción de reclutamiento interno',
    ],
    ctaLabel: 'Solicitar capacidad técnica',
    featured: true,
  },
  {
    id: 'soporte-evolutivo',
    title: 'Soporte evolutivo y continuidad',
    meta: 'Acompañamiento mensual',
    description:
      'Mantenimiento preventivo, mejoras funcionales, optimización de bases de datos y administración cloud para plataformas que ya están operando.',
    points: [
      'Acceso transversal a ingeniería web, backend, datos e infraestructura',
      'Atención ordenada según prioridad operacional de cada requerimiento',
      'Trazabilidad clara de mejoras aplicadas y estado de los sistemas',
    ],
    ctaLabel: 'Evaluar plan de continuidad',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico operacional',
    description:
      'Revisamos objetivos, procesos actuales, sistemas involucrados y restricciones técnicas antes de comprometer arquitectura o plazos.',
  },
  {
    step: '02',
    title: 'Diseño y desarrollo controlado',
    description:
      'Construimos por entregas verificables, con código limpio, estándares de seguridad y comunicación directa con su contraparte.',
  },
  {
    step: '03',
    title: 'Puesta en marcha y evolución',
    description:
      'Acompañamos pruebas finales, despliegue, adopción por parte de los usuarios y mejoras evolutivas para sostener el valor en el tiempo.',
  },
];

export const TECH_MATRIX = [
  {
    group: 'Microsoft & Negocio',
    items: ['Microsoft Azure', 'Azure DevOps', 'Azure Key Vault', 'Dynamics 365 Business Central', 'SharePoint'],
  },
  {
    group: 'Cloud & Serverless',
    items: ['AWS Lambda', 'Step Functions', 'Amazon S3', 'API Gateway', 'IAM', 'Firebase & Google Cloud'],
  },
  {
    group: 'Backend e Integraciones',
    items: ['C# / .NET', 'Python', 'Node.js', 'NestJS', 'Java / Spring Boot', 'REST APIs & Web Services'],
  },
  {
    group: 'Frontend & Aplicaciones Web',
    items: ['React', 'TypeScript', 'Next.js', 'Angular', 'Material UI', 'Tailwind CSS'],
  },
  {
    group: 'Bases de Datos',
    items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Firestore', 'Modelamiento & Tuning SQL'],
  },
  {
    group: 'Infraestructura & Control',
    items: ['Windows Server', 'Ubuntu Linux', 'Docker', 'Identidad y Accesos', 'Respaldo y Monitoreo'],
  },
];
