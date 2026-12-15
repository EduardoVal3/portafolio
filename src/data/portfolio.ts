export type Lang = 'es' | 'en';
export type Theme = 'day' | 'dusk';
export type LayerKey = 'UI' | 'API' | 'Datos' | 'Cloud';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectLayerDetail {
  layer: LayerKey;
  label: LocalizedText;
  tech: string;
  detail: LocalizedText;
}

export interface ProjectEntry {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  stackLine: string;
  layers: LayerKey[];
  summary: LocalizedText;
  architecture: ProjectLayerDetail[];
  highlights: LocalizedText[];
  status: LocalizedText;
  // Campos opcionales listos para enlazar capturas y repositorios de github.com/EduardoVal3
  // Ejemplo de captura: sube la imagen a public/projects/esports.png y asigna './projects/esports.png'
  previewImage?: string;
  previewAlt?: LocalizedText;
  repoUrl?: string;
  demoUrl?: string;
}

export const CONTACT = {
  brand: 'Eduardo Valenzuela',
  fullName: 'Elmer Eduardo Valenzuela Mejía',
  location: { es: 'Comayagua, Honduras', en: 'Comayagua, Honduras' },
  university: 'UNAH',
  email: 'mejiavalenzuelaed@gmail.com',
  github: 'https://github.com/EduardoVal3',
  githubHandle: 'github.com/EduardoVal3',
  linkedin: 'https://www.linkedin.com/in/eduardo-valenzuela-m',
  cvPath: './CV_Elmer_Valenzuela_.pdf',
  cvFileName: 'CV_Eduardo_Valenzuela.pdf',
} as const;

export const LAYER_LABELS: Record<LayerKey, LocalizedText> = {
  UI: { es: 'UI', en: 'UI' },
  API: { es: 'API', en: 'API' },
  Datos: { es: 'Datos', en: 'Data' },
  Cloud: { es: 'Cloud', en: 'Cloud' },
};

export const UI_COPY = {
  metaTitle: {
    es: 'Eduardo Valenzuela — Ingeniería Full-Stack, Datos y Cloud',
    en: 'Eduardo Valenzuela — Full-Stack, Data & Cloud Engineering',
  },
  nav: {
    systems: { es: 'Sistemas', en: 'Systems' },
    capabilities: { es: 'Capas', en: 'Stack' },
    contact: { es: 'Contacto', en: 'Contact' },
    cv: { es: 'CV', en: 'CV' },
    themeToDusk: { es: 'Cambiar a tema Atardecer', en: 'Switch to Dusk theme' },
    themeToDay: { es: 'Cambiar a tema Día', en: 'Switch to Day theme' },
    switchLang: { es: 'Cambiar idioma', en: 'Switch language' },
  },
  hero: {
    subtitleLine1: { es: 'Ingeniería Full-Stack,', en: 'Full-Stack, Data &' },
    subtitleLine2: { es: 'Datos y Cloud', en: 'Cloud Engineering' },
    downloadCv: { es: 'Descargar CV', en: 'Download CV' },
    exploreSystems: { es: 'Explorar sistemas', en: 'Explore systems' },
  },
  projects: {
    inspectCta: { es: 'Inspeccionar arquitectura', en: 'Inspect architecture' },
    closeCta: { es: 'Cerrar desglose', en: 'Close breakdown' },
    closeModalLabel: { es: 'Cerrar modal de arquitectura', en: 'Close architecture modal' },
    previewReadyBadge: { es: 'Captura / Landing', en: 'Preview / Landing' },
    previewReadyHint: {
      es: 'Espacio listo para la captura del sistema',
      en: 'Slot ready for system landing capture',
    },
    filterAll: { es: 'Todas las capas', en: 'All layers' },
    filterLabel: { es: 'Filtrar por capa:', en: 'Filter by layer:' },
    highlightsTitle: { es: 'Decisiones técnicas y alcance', en: 'Engineering scope & decisions' },
    architectureTitle: { es: 'Arquitectura por capa', en: 'Layer architecture' },
    githubArchiveNote: {
      es: 'Más proyectos y repositorios activos en progreso disponibles en',
      en: 'Additional projects and active repositories available on',
    },
    viewGithubProfile: { es: 'Explorar GitHub', en: 'Browse GitHub' },
    repoPending: {
      es: 'Repositorio en preparación — disponible bajo consulta o en perfil de GitHub',
      en: 'Repository link pending — available on request or via GitHub profile',
    },
    openRepo: { es: 'Ver repositorio', en: 'View repository' },
    openDemo: { es: 'Ver demo', en: 'Open demo' },
  },
  capabilities: {
    heading: { es: 'Arquitectura de extremo a extremo', en: 'End-to-end architecture' },
    lead: {
      es: 'Desde interfaces modernas en React y APIs escalables hasta modelado relacional, Data Warehousing corporativo y despliegue en la nube.',
      en: 'From modern React interfaces and scalable APIs down to relational database logic, corporate Data Warehousing, and cloud deployment.',
    },
    groups: [
      {
        layer: 'UI' as LayerKey,
        title: { es: 'Interfaz y Frontend', en: 'Interface & Frontend' },
        items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3 / SCSS', 'React Hook Form + Zod', 'DevExtreme'],
      },
      {
        layer: 'API' as LayerKey,
        title: { es: 'Backend y APIs', en: 'Backend & APIs' },
        items: ['NestJS', 'Node.js', 'C# / .NET', 'ASP.NET MVC', 'WebSockets', 'PHP (MVC)', 'Integración de pasarelas de pago'],
      },
      {
        layer: 'Datos' as LayerKey,
        title: { es: 'Bases de Datos y BI', en: 'Databases & BI' },
        items: ['Oracle PL/SQL', 'SQL Server', 'PostgreSQL (PL/pgSQL)', 'MySQL', 'MongoDB', 'Data Warehousing', 'SSIS · SSAS · SSRS', 'Power BI'],
      },
      {
        layer: 'Cloud' as LayerKey,
        title: { es: 'Infraestructura y Flujo', en: 'Infrastructure & Workflow' },
        items: ['Docker & Compose', 'Microsoft Azure', 'Oracle Cloud VM', 'Git (ramas y PRs)', 'Pruebas unitarias y E2E', 'SCRUM / Clean Code', 'Desarrollo asistido por IA'],
      },
    ],
  },
  education: {
    heading: { es: 'Formación y certificaciones', en: 'Education & certifications' },
    degree: { es: 'Ingeniería en Sistemas', en: 'B.S. in Systems Engineering' },
    school: 'Universidad Nacional Autónoma de Honduras (UNAH) · Comayagua',
    period: { es: '2023 – Presente (4.º año)', en: '2023 – Present (4th year)' },
    focus: {
      es: 'Especialización práctica en bases de datos transaccionales (PL/SQL, migración PostgreSQL → Oracle), Data Warehousing corporativo en SQL Server y desarrollo en el ecosistema Microsoft (.NET / C# / MVC).',
      en: 'Practical focus in transactional databases (PL/SQL, PostgreSQL → Oracle migration), corporate Data Warehousing on SQL Server, and Microsoft ecosystem development (.NET / C# / MVC).',
    },
    certsTitle: { es: 'Certificaciones', en: 'Certifications' },
    certs: [
      {
        title: { es: 'NestJS: Desarrollo Backend Escalable', en: 'NestJS: Scalable Backend Development' },
        issuer: 'Udemy · PostgreSQL, MongoDB, Docker, WebSockets',
      },
      {
        title: { es: 'Desarrollo Web Completo: HTML5, CSS3, JS, PHP y MySQL', en: 'Complete Web Development: HTML5, CSS3, JS, PHP & MySQL' },
        issuer: 'Udemy · Patrón MVC, autenticación y pasarelas de pago',
      },
    ],
  },
  contact: {
    heading: { es: 'Conversemos sobre ingeniería', en: "Let's talk engineering" },
    lead: {
      es: 'Disponible para pasantías y roles junior/mid en desarrollo Full-Stack, Backend o Ingeniería de Datos. Respondo rápido por correo o LinkedIn.',
      en: 'Open to internships and junior/mid roles in Full-Stack, Backend, or Data Engineering. Fast replies via email or LinkedIn.',
    },
    copyEmail: { es: 'Copiar correo', en: 'Copy email' },
    emailCopied: { es: 'Correo copiado', en: 'Email copied' },
    sendEmail: { es: 'Escribir correo', en: 'Send email' },
    downloadCv: { es: 'Descargar CV (PDF)', en: 'Download CV (PDF)' },
    footerNote: {
      es: 'Honduras · Español (nativo) · Inglés (A2)',
      en: 'Honduras · Spanish (native) · English (A2)',
    },
  },
} as const;

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'esports-platform',
    number: '01',
    title: { es: 'eSports Platform', en: 'eSports Platform' },
    subtitle: {
      es: 'Plataforma Full-Stack para eSports (Web, API y Oracle PL/SQL)',
      en: 'Full-Stack eSports Platform (Web, API & Oracle PL/SQL)',
    },
    stackLine: '(Next.js · NestJS · Oracle PL/SQL · Docker · Azure)',
    layers: ['UI', 'API', 'Datos', 'Cloud'],
    summary: {
      es: 'Plataforma transaccional completa con módulos de usuarios, tienda, transacciones, torneos, inscripciones y auditoría, respaldada por lógica de negocio en paquetes PL/SQL sobre Oracle.',
      en: 'End-to-end transactional platform covering users, store, transactions, tournaments, registrations, and auditing, backed by Oracle PL/SQL business logic packages.',
    },
    architecture: [
      {
        layer: 'UI',
        label: { es: 'Frontend Web', en: 'Web Frontend' },
        tech: 'Next.js · TypeScript',
        detail: {
          es: 'Interfaz modular orientada a gestión de torneos, tienda y perfiles de usuario.',
          en: 'Modular interface for tournament brackets, store catalog, and user accounts.',
        },
      },
      {
        layer: 'API',
        label: { es: 'API Backend', en: 'Backend API' },
        tech: 'NestJS · TypeScript',
        detail: {
          es: 'Servicios tipados para usuarios, transacciones, inscripciones y registros de auditoría.',
          en: 'Typed services for users, transactions, registrations, and audit trails.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Base de Datos', en: 'Database' },
        tech: 'Oracle · PL/SQL',
        detail: {
          es: 'Scripts DDL/DML, paquetes PL/SQL con lógica de negocio, triggers de auditoría, vistas y scripts de ejecución y rollback.',
          en: 'DDL/DML scripts, PL/SQL business logic packages, audit triggers, views, and execution/rollback scripts.',
        },
      },
      {
        layer: 'Cloud',
        label: { es: 'Orquestación', en: 'Orchestration' },
        tech: 'Docker Compose · Azure',
        detail: {
          es: 'Servicios contenerizados con Docker Compose y configuración preparada para despliegue en Azure.',
          en: 'Containerized services orchestrated with Docker Compose and Azure deployment configuration.',
        },
      },
    ],
    highlights: [
      {
        es: 'Separación estricta entre capa de aplicación (NestJS) y reglas críticas en paquetes PL/SQL.',
        en: 'Strict separation between application services (NestJS) and critical business rules inside PL/SQL packages.',
      },
      {
        es: 'Trazabilidad completa mediante triggers de auditoría y scripts reversibles (rollback).',
        en: 'Full traceability via database audit triggers and reversible execution/rollback scripts.',
      },
    ],
    status: { es: 'Arquitectura Full-Stack + Oracle', en: 'Full-Stack + Oracle Architecture' },
    repoUrl: 'https://github.com/EduardoVal3/esports-platform',
  },
  {
    id: 'dw-esports',
    number: '02',
    title: { es: 'DW_ESPORTS', en: 'DW_ESPORTS' },
    subtitle: {
      es: 'Data Warehouse Corporativo e Inteligencia de Negocios',
      en: 'Corporate Data Warehouse & Business Intelligence',
    },
    stackLine: '(SQL Server · SSIS · SSAS OLAP · Power BI · SSRS)',
    layers: ['Datos', 'Cloud'],
    summary: {
      es: 'Diseño y construcción end-to-end de un Data Warehouse corporativo que integra cuatro fuentes heterogéneas en cuatro datamarts dimensionales con cubos OLAP y tableros ejecutivos.',
      en: 'End-to-end design and implementation of a corporate Data Warehouse integrating four heterogeneous data sources into four dimensional datamarts with OLAP cubes and executive dashboards.',
    },
    architecture: [
      {
        layer: 'Datos',
        label: { es: 'Fuentes y ETL', en: 'Sources & ETL' },
        tech: 'Oracle · SQL Server · Excel · MongoDB · SSIS',
        detail: {
          es: 'Pipelines ETL con SSIS consolidando y limpiando datos desde 4 motores y formatos heterogéneos.',
          en: 'SSIS ETL pipelines consolidating and cleansing records from four heterogeneous data engines.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Modelo Dimensional', en: 'Dimensional Model' },
        tech: 'SQL Server · 4 Datamarts · SSAS',
        detail: {
          es: 'Esquemas estrella en 4 datamarts analíticos y cubos multidimensionales OLAP en SSAS.',
          en: 'Star schemas across four analytical datamarts powering SSAS multidimensional OLAP cubes.',
        },
      },
      {
        layer: 'UI',
        label: { es: 'Visualización y Reportes', en: 'Analytics & Reporting' },
        tech: 'Power BI · SSRS',
        detail: {
          es: 'Dashboards ejecutivos interactivos en Power BI y reportería corporativa estructurada en SSRS.',
          en: 'Executive interactive dashboards in Power BI paired with formal corporate reporting in SSRS.',
        },
      },
    ],
    highlights: [
      {
        es: 'Integración unificada de bases relacionales (Oracle, SQL Server), documentos (MongoDB) y hojas Excel.',
        en: 'Unified integration of relational DBs (Oracle, SQL Server), documents (MongoDB), and Excel sheets.',
      },
      {
        es: 'Flujo analítico completo desde ingesta y staging hasta cubos OLAP y métricas de negocio.',
        en: 'Complete analytical pipeline from ingestion and staging to OLAP cubes and executive KPIs.',
      },
    ],
    status: { es: 'UNAH · Bases de Datos II', en: 'UNAH · Databases II' },
    repoUrl: 'https://github.com/EduardoVal3/esports-data-warehouse-bi',
  },
  {
    id: 'aventura-criaturas',
    number: '03',
    title: { es: 'Aventura de Exploración', en: 'Creature Exploration RPG' },
    subtitle: {
      es: 'Juego Web Interactivo con API REST, PostgreSQL y Pruebas E2E',
      en: 'Interactive Web Game with REST API, PostgreSQL & E2E Tests',
    },
    stackLine: '(React · Hook Form · Zod · REST API · PostgreSQL)',
    layers: ['UI', 'API', 'Datos'],
    summary: {
      es: 'Proyecto integrador ISC-305: juego web con autenticación, gestión de equipo de hasta 6 criaturas, exploración, combate por turnos y bestiario de 30 criaturas normalizado desde Open5e.',
      en: 'ISC-305 capstone web game featuring authentication, 6-creature party management, world exploration, turn-based combat, and a 30-creature bestiary normalized from Open5e.',
    },
    architecture: [
      {
        layer: 'UI',
        label: { es: 'Cliente Interactivo', en: 'Interactive Client' },
        tech: 'React · React Hook Form · Zod · Audio',
        detail: {
          es: 'Formularios validados con esquemas Zod, interfaz temática con audio integrado, inventario y compendio.',
          en: 'Zod-validated forms, themed interface with integrated audio, inventory, combat UI, and compendium.',
        },
      },
      {
        layer: 'API',
        label: { es: 'API y Normalización', en: 'API & Normalization' },
        tech: 'REST API · Open5e + Snapshot local',
        detail: {
          es: 'Catálogo normalizado desde Open5e con contingencia local, sets de 4 movimientos y tablas de aparición.',
          en: 'Catalog normalized from Open5e with local fallback snapshot, 4-move sets, and encounter tables.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Persistencia y Calidad', en: 'Persistence & QA' },
        tech: 'PostgreSQL · Unit & E2E Tests',
        detail: {
          es: 'Persistencia de cuentas, personajes, historial y desarrollo por fases con ramas, PRs y pruebas automatizadas.',
          en: 'Account, character, and match-history persistence built in branch/PR phases with unit and E2E tests.',
        },
      },
    ],
    highlights: [
      {
        es: 'Snapshot local de contingencia para garantizar disponibilidad aun si falla la API externa Open5e.',
        en: 'Local fallback snapshot ensuring uninterrupted availability if the external Open5e API fails.',
      },
      {
        es: 'Flujo de ingeniería disciplinado: ramas de funcionalidad, pull requests, pruebas unitarias y E2E.',
        en: 'Disciplined workflow: feature branches, pull requests, and automated unit + E2E test coverage.',
      },
    ],
    status: { es: 'Proyecto Integrador ISC-305', en: 'ISC-305 Capstone Project' },
    repoUrl: 'https://github.com/EduardoVal3/aventura-web-criaturas',
  },
  {
    id: 'plan-de-estudios',
    number: '04',
    title: { es: 'Plan de Estudios UNAH', en: 'UNAH Curriculum Tracker' },
    subtitle: {
      es: 'Plataforma de Acompañamiento Académico en Arquitectura Costo Cero',
      en: 'Academic Progress Platform on Zero-Cost Cloud Architecture',
    },
    stackLine: '(Web App · REST API · Base de Datos · Oracle Cloud VM)',
    layers: ['UI', 'API', 'Datos', 'Cloud'],
    summary: {
      es: 'Plataforma web individual orientada a autoridades universitarias para visualizar avance curricular y requisitos, desplegada íntegramente en una infraestructura cloud de costo cero.',
      en: 'Solo-built academic tracking platform designed for university leadership to monitor degree progress and prerequisites, deployed end-to-end on zero-cost cloud infrastructure.',
    },
    architecture: [
      {
        layer: 'UI',
        label: { es: 'Seguimiento Curricular', en: 'Curriculum UI' },
        tech: 'Frontend Web',
        detail: {
          es: 'Visualización clara de asignaturas cursadas, requisitos y proyección de avance del estudiante.',
          en: 'Clear visualization of completed courses, prerequisite chains, and graduation progress.',
        },
      },
      {
        layer: 'API',
        label: { es: 'Lógica Académica', en: 'Academic API' },
        tech: 'Backend REST',
        detail: {
          es: 'Validación de prerrequisitos, cálculo de avance y gestión de estado del plan académico.',
          en: 'Prerequisite graph validation, progress calculation, and student plan state management.',
        },
      },
      {
        layer: 'Cloud',
        label: { es: 'Despliegue Costo Cero', en: 'Zero-Cost Cloud' },
        tech: 'Oracle Cloud VM',
        detail: {
          es: 'Frontend, API y base de datos administrados de forma autónoma en una sola máquina virtual de Oracle Cloud.',
          en: 'Frontend, API, and database self-hosted cleanly on a single Oracle Cloud virtual machine.',
        },
      },
    ],
    highlights: [
      {
        es: 'Desarrollada de principio a fin de forma individual y orientada a presentación institucional.',
        en: 'Designed, implemented, and deployed end-to-end solo for institutional university presentation.',
      },
      {
        es: 'Operación completa de pila web + API + base de datos optimizada para costo cero en nube.',
        en: 'Full web + API + database stack engineered to run reliably at zero cloud cost.',
      },
    ],
    status: { es: 'Despliegue individual · Oracle VM', en: 'Solo Build · Oracle Cloud VM' },
  },
];
