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

export interface ProjectSpecRow {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProjectEntry {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  stackPills: string[];
  fullStack: string[];
  layers: LayerKey[];
  architecture: ProjectLayerDetail[];
  decisions: LocalizedText[];
  outcomes: LocalizedText[];
  specPlate: {
    headerLabel: string;
    statusBadge: LocalizedText;
    rows: ProjectSpecRow[];
    flow: LocalizedText;
  };
  // Opcional: coloca capturas en public/projects/<nombre>.jpg y asigna './projects/<nombre>.jpg'
  previewImage?: string;
  previewAlt?: LocalizedText;
  previewMode?: 'scroll' | 'cover';
  previewScrollSeconds?: number;
  demoUrl?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
}

export const CONTACT = {
  brand: 'Eduardo Valenzuela',
  fullName: 'Elmer Eduardo Valenzuela Mejía',
  location: { es: 'La Paz, Honduras', en: 'La Paz, Honduras' },
  university: 'UNAH',
  email: 'mejiavalenzuelaed@gmail.com',
  github: 'https://github.com/EduardoVal3',
  githubHandle: 'github.com/EduardoVal3',
  linkedin: 'https://www.linkedin.com/in/eduardo-valenzuela-m',
  linkedinHandle: 'linkedin.com/in/eduardo-valenzuela-m',
  cvPath: './CV_Elmer_Valenzuela_.pdf',
  cvFileName: 'CV_Eduardo_Valenzuela.pdf',
} as const;

export const LAYER_LABELS: Record<LayerKey, LocalizedText> = {
  UI: { es: 'UI', en: 'UI' },
  API: { es: 'API', en: 'API' },
  Datos: { es: 'Datos', en: 'Data' },
  Cloud: { es: 'Infra', en: 'Infra' },
};

export const UI_COPY = {
  metaTitle: {
    es: 'Eduardo Valenzuela — Full-Stack, Backend y Bases de Datos',
    en: 'Eduardo Valenzuela — Full-Stack, Backend & Databases',
  },
  nav: {
    about: { es: 'Sobre mí', en: 'About' },
    projects: { es: 'Proyectos', en: 'Projects' },
    education: { es: 'Formación', en: 'Education' },
    contact: { es: 'Contacto', en: 'Contact' },
    cv: { es: 'CV', en: 'CV' },
    downloadCv: { es: 'Descargar CV', en: 'Download CV' },
    menuLabel: { es: 'Menú', en: 'Menu' },
    openMenu: { es: 'Abrir menú de navegación', en: 'Open navigation menu' },
    closeMenu: { es: 'Cerrar menú de navegación', en: 'Close navigation menu' },
    languageLabel: { es: 'Idioma', en: 'Language' },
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
  profile: {
    heading: { es: 'Sobre mí', en: 'About' },
    bioStart: {
      es: 'Hola, soy Eduardo, desarrollador full-stack enfocado en ',
      en: "Hi, I'm Eduardo, a full-stack developer focused on ",
    },
    bioHighlight1: {
      es: 'arquitectura backend, bases de datos y plataformas web completas',
      en: 'backend architecture, databases, and end-to-end web platforms',
    },
    bioMid: {
      es: '. Diseño, pruebo y despliego sistemas en producción cuidando tanto el ',
      en: '. I design, test, and ship production systems with equal care for ',
    },
    bioHighlight2: {
      es: 'diseño UI/UX',
      en: 'UI/UX craft',
    },
    bioTail: {
      es: ' como el rendimiento en ',
      en: ' as well as ',
    },
    bioHighlight3: {
      es: 'SQL, APIs REST seguras, CI/CD y pipelines analíticos',
      en: 'SQL, secure REST APIs, CI/CD, and analytical pipelines',
    },
    bioEnd: {
      es: '.',
      en: '.',
    },
    metaLine: {
      es: 'La Paz, Honduras · Español (nativo) · Inglés (B1)',
      en: 'La Paz, Honduras · Spanish (native) · English (B1)',
    },
    stackHeading: { es: 'Stack principal', en: 'Core stack' },
    groups: [
      {
        id: 'frontend',
        label: { es: 'Frontend', en: 'Frontend' },
        items: 'TypeScript · React · Next.js · Vite · Tailwind CSS · UI/UX · Zod · React Flow',
      },
      {
        id: 'backend',
        label: { es: 'Backend', en: 'Backend' },
        items: 'NestJS · Node.js · Prisma · REST / OpenAPI · JWT · Kong · C# / .NET',
      },
      {
        id: 'data',
        label: { es: 'Datos y BI', en: 'Data & BI' },
        items: 'SQL · PostgreSQL (PL/pgSQL) · Oracle (PL/SQL) · SQL Server (T-SQL) · MongoDB · SSIS · SSAS · Power BI · SSRS',
      },
      {
        id: 'infra',
        label: { es: 'Infra y QA', en: 'Infra & QA' },
        items: 'Docker · CI/CD (GitHub Actions) · Cloudflare Pages · Render · Neon · Jest · Vitest',
      },
    ],
  },
  projects: {
    heading: { es: 'Proyectos', en: 'Projects' },
    openDemo: { es: 'Ver demo', en: 'Live demo' },
    openRepo: { es: 'GitHub', en: 'GitHub' },
    privateRepo: { es: 'Repo privado', en: 'Private repo' },
    inspectCta: { es: 'Arquitectura', en: 'Architecture' },
    closeCta: { es: 'Cerrar', en: 'Close' },
    closeModalLabel: { es: 'Cerrar desglose técnico', en: 'Close technical breakdown' },
    problemTitle: { es: 'Problema que resuelve', en: 'Problem solved' },
    architectureTitle: { es: 'Arquitectura por capas', en: 'Layered architecture' },
    decisionsTitle: { es: 'Decisiones técnicas clave', en: 'Key engineering decisions' },
    outcomesTitle: { es: 'Resultado verificable', en: 'Verifiable outcomes' },
    stackTitle: { es: 'Stack completo', en: 'Full stack' },
    moreOnGithub: {
      es: 'Más proyectos en',
      en: 'More projects on',
    },
  },
  education: {
    heading: { es: 'Formación y certificaciones', en: 'Education & certifications' },
    degree: { es: 'Ingeniería en Sistemas', en: 'B.S. in Systems Engineering' },
    school: 'Universidad Nacional Autónoma de Honduras (UNAH)',
    period: { es: '2023 – Presente', en: '2023 – Present' },
    bullets: [
      {
        es: 'Desarrollo full-stack en TypeScript, React, Next.js y NestJS con pruebas automatizadas.',
        en: 'Full-stack engineering in TypeScript, React, Next.js, and NestJS with automated testing.',
      },
      {
        es: 'Bases de datos relacionales y analíticas: PostgreSQL, Oracle PL/SQL, SQL Server y Data Warehousing.',
        en: 'Relational and analytical databases: PostgreSQL, Oracle PL/SQL, SQL Server, and Data Warehousing.',
      },
      {
        es: 'Arquitectura de software, ecosistema Microsoft (C#, .NET, ASP.NET MVC) y despliegue con Docker.',
        en: 'Software architecture, Microsoft ecosystem (C#, .NET, ASP.NET MVC), and Docker deployments.',
      },
    ],
    certsTitle: { es: 'Certificaciones', en: 'Certifications' },
    certs: [
      {
        title: { es: 'NestJS: Desarrollo Backend Escalable', en: 'NestJS: Scalable Backend Development' },
        issuer: {
          es: 'Udemy · PostgreSQL, MongoDB, Docker y WebSockets',
          en: 'Udemy · PostgreSQL, MongoDB, Docker & WebSockets',
        },
      },
      {
        title: {
          es: 'Desarrollo Web Completo: HTML5, CSS3, JavaScript, PHP y MySQL',
          en: 'Complete Web Development: HTML5, CSS3, JavaScript, PHP & MySQL',
        },
        issuer: {
          es: 'Udemy · Patrón MVC, autenticación y pasarelas de pago',
          en: 'Udemy · MVC pattern, authentication & payment gateways',
        },
      },
    ],
  },
  contact: {
    heading: { es: 'Contacto', en: 'Contact' },
    lead: {
      es: 'Disponible para proyectos y posiciones Full-Stack, Backend o Bases de Datos.',
      en: 'Open to Full-Stack, Backend, or Database roles and collaborations.',
    },
    cards: {
      emailLabel: { es: 'Correo', en: 'Email' },
      emailCopyHint: { es: 'Copiar dirección', en: 'Copy address' },
      emailCopied: { es: 'Correo copiado', en: 'Email copied' },
      githubLabel: { es: 'GitHub', en: 'GitHub' },
      linkedinLabel: { es: 'LinkedIn', en: 'LinkedIn' },
      cvLabel: { es: 'Currículum', en: 'Resume' },
      cvValue: { es: 'Descargar CV', en: 'Download CV' },
    },
    footerNote: {
      es: 'Diseñado y construido por Eduardo Valenzuela',
      en: 'Designed & built by Eduardo Valenzuela',
    },
  },
} as const;

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'rutauv',
    number: '01',
    title: { es: 'RutaUV', en: 'RutaUV' },
    subtitle: {
      es: 'Planificación académica y proyección curricular',
      en: 'Academic planning & graduation forecasting',
    },
    category: { es: 'Full-Stack · Producción', en: 'Full-Stack · Production' },
    summary: {
      es: 'Planificador académico que convierte mallas curriculares con prerrequisitos, electivas y requisitos de graduación en recomendaciones explicadas de matrícula y proyección real de egreso.',
      en: 'Academic planner that turns complex prerequisite graphs, elective caps, and graduation requirements into explained enrollment recommendations and realistic graduation projections.',
    },
    problem: {
      es: 'Planificar la matrícula manualmente con PDFs estáticos impide ver cadenas de prerrequisitos, cupos electivos o el impacto real de reprobar o retirar una asignatura. RutaUV centraliza el historial por intentos y calcula qué materias cursar en el siguiente período y por qué.',
      en: 'Planning enrollment manually with static PDFs hides prerequisite chains, elective caps, and the real impact of failing or dropping a course. RutaUV centralizes per-attempt history and calculates which courses to take next and why.',
    },
    stackPills: ['Next.js 15', 'NestJS 11', 'PostgreSQL 17', 'Prisma 6', 'Zod'],
    fullStack: [
      'TypeScript',
      'Next.js 15',
      'React 19',
      'NestJS 11',
      'Prisma 6',
      'PostgreSQL 17',
      'Zod',
      'nestjs-zod',
      'React Hook Form',
      'argon2',
      'JWT',
      'Docker',
      'pnpm workspaces',
      'Cloudflare Pages',
      'Render',
      'Neon',
    ],
    layers: ['UI', 'API', 'Datos', 'Cloud'],
    architecture: [
      {
        layer: 'UI',
        label: { es: 'Frontend Web', en: 'Web Frontend' },
        tech: 'Next.js 15 · React 19 · CSS Modules',
        detail: {
          es: 'Malla visual interactiva, historial por intentos, seguimiento de requisitos de graduación y consola administrativa con formularios validados en Zod.',
          en: 'Interactive curriculum graph, per-attempt history, graduation requirements tracking, and admin console with Zod-validated forms.',
        },
      },
      {
        layer: 'API',
        label: { es: 'Motor y API REST', en: 'Core Engine & REST API' },
        tech: 'NestJS 11 · @contratos · @nucleo',
        detail: {
          es: 'Motor puro de grafos de prerrequisitos y cupos electivos desacoplado del framework, validación compartida con nestjs-zod, argon2 y JWT + refresh httpOnly.',
          en: 'Framework-agnostic prerequisite graph and elective cap engine, shared nestjs-zod validation, argon2 hashing, and JWT + httpOnly refresh cookies.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Base de Datos', en: 'Database' },
        tech: 'PostgreSQL 17 · Prisma 6',
        detail: {
          es: 'Planes de estudio versionados, historial académico por intento, importación CSV auditada y semilla idempotente protegida con pg_advisory_lock.',
          en: 'Versioned curricula, per-attempt academic history, audited CSV import with dry-run simulation, and idempotent seeding guarded by pg_advisory_lock.',
        },
      },
      {
        layer: 'Cloud',
        label: { es: 'Infraestructura', en: 'Infrastructure' },
        tech: 'Docker · GitHub Actions · Cloudflare · Render · Neon',
        detail: {
          es: 'Monorepo pnpm con CI/CD en GitHub Actions y despliegue separado de web en Cloudflare Pages, API en Render y base en Neon.',
          en: 'pnpm monorepo with GitHub Actions CI/CD deploying web to Cloudflare Pages, API to Render, and PostgreSQL on Neon.',
        },
      },
    ],
    decisions: [
      {
        es: 'Contratos únicos end-to-end: un mismo paquete Zod valida formularios en cliente y endpoints en NestJS sin divergencias.',
        en: 'Single end-to-end contracts: one shared Zod package validates client forms and NestJS endpoints without drift.',
      },
      {
        es: 'Motor curricular puro sin dependencias de framework, permitiendo probar reglas de grafos y proyección de forma determinista.',
        en: 'Pure curriculum engine free of framework dependencies, enabling deterministic unit testing of graph and forecasting rules.',
      },
      {
        es: 'Planes versionados con overrides por malla para preservar históricos estudiantiles cuando una carrera se actualiza.',
        en: 'Versioned plans with per-curriculum overrides so student history stays intact across curriculum updates.',
      },
    ],
    outcomes: [
      {
        es: '10 planes de estudio curados y validados por pruebas automatizadas.',
        en: '10 curated degree curricula verified by automated tests.',
      },
      {
        es: 'Más de 130 pruebas automatizadas entre contratos (13), motor curricular (89) y lógica web (28).',
        en: '130+ automated tests across contracts (13), curriculum engine (89), and web logic (28).',
      },
      {
        es: 'Operativa en producción en rutauv.pages.dev.',
        en: 'Running live in production at rutauv.pages.dev.',
      },
    ],
    specPlate: {
      headerLabel: 'rutauv.pages.dev',
      statusBadge: { es: 'En producción', en: 'Live' },
      rows: [
        {
          label: { es: 'Arquitectura', en: 'Architecture' },
          value: { es: 'Monorepo pnpm · @contratos + @nucleo', en: 'pnpm monorepo · @contratos + @nucleo' },
        },
        {
          label: { es: 'Planes curados', en: 'Curated plans' },
          value: { es: '10 carreras validadas', en: '10 validated degree plans' },
        },
        {
          label: { es: 'Cobertura QA', en: 'Test suite' },
          value: { es: '130+ pruebas automatizadas', en: '130+ automated tests' },
        },
        {
          label: { es: 'Integridad DB', en: 'DB integrity' },
          value: { es: 'Versionado + pg_advisory_lock', en: 'Versioned + pg_advisory_lock' },
        },
      ],
      flow: {
        es: 'Next.js 15 → NestJS 11 → PostgreSQL 17',
        en: 'Next.js 15 → NestJS 11 → PostgreSQL 17',
      },
    },
    previewImage: './projects/rutauv.jpg',
    previewAlt: {
      es: 'Captura completa de la página principal de RutaUV mostrando la ruta crítica de asignaturas y proyección por período',
      en: 'Full-page capture of RutaUV landing page showing prerequisite critical path and graduation forecast',
    },
    previewMode: 'scroll',
    previewScrollSeconds: 7.2,
    demoUrl: 'https://rutauv.pages.dev',
    repoPrivate: true,
  },
  {
    id: 'grammalab',
    number: '02',
    title: { es: 'GrammaLab', en: 'GrammaLab' },
    subtitle: {
      es: 'Laboratorio interactivo de gramáticas formales y autómatas',
      en: 'Interactive formal grammars & automata lab',
    },
    category: { es: 'Full-Stack · Motor Formal', en: 'Full-Stack · Formal Engine' },
    summary: {
      es: 'Laboratorio web para construir gramáticas formales, simular paso a paso autómatas (AFD, PDA y CYK) y diagnosticar cadenas rechazadas con corrección mínima verificable y tutor pedagógico con IA respaldado por un motor determinista.',
      en: 'Web lab for authoring formal grammars, stepping through automata simulations (DFA, PDA, CYK), and diagnosing rejected strings with verifiable minimal corrections and an AI pedagogical tutor backed by a deterministic engine.',
    },
    problem: {
      es: 'Estudiar gramáticas regulares y libres de contexto suele limitarse a trazas en papel sin retroalimentación inmediata. GrammaLab permite editar gramáticas en vivo, visualizar estados, pilas y árboles de derivación paso a paso y diagnosticar exactamente por qué falla una cadena.',
      en: 'Studying regular and context-free grammars is often stuck on paper traces with zero immediate feedback. GrammaLab lets students edit grammars live, visualize states, stacks, and parse trees step by step, and diagnose exactly why a string is rejected.',
    },
    stackPills: ['React 19', 'React Flow', 'NestJS 11', 'PostgreSQL 17', 'Vitest / Jest'],
    fullStack: [
      'TypeScript',
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      'React Flow',
      'NestJS 11',
      'Prisma 6',
      'PostgreSQL 17',
      'JWT',
      'bcrypt',
      'Vitest',
      'Jest',
      'Docker',
    ],
    layers: ['UI', 'API', 'Datos', 'Cloud'],
    architecture: [
      {
        layer: 'API',
        label: { es: 'Motor Formal Compartido', en: 'Shared Formal Engine' },
        tech: '@grammalab/formal-engine (TS puro)',
        detail: {
          es: 'Parser textual/estructurado, clasificador de Chomsky (Tipo 3 vs. Tipo 2), AFN-ε → AFD, simulación PDA acotada, conversión a FNC + CYK con árbol y corrección mínima.',
          en: 'Text/structured parser, Chomsky classifier (Type 3 vs. Type 2), ε-NFA → DFA conversion, bounded PDA simulation, CNF + CYK parse trees, and minimal edit repair.',
        },
      },
      {
        layer: 'UI',
        label: { es: 'Laboratorio Visual', en: 'Visual Lab UI' },
        tech: 'React 19 · Vite 8 · React Flow · Tailwind v4',
        detail: {
          es: 'Grafos interactivos de estados AFD, pila PDA animada, tabla triangular CYK, editor dual y modo invitado con migración automática al iniciar sesión.',
          en: 'Interactive DFA state graphs, animated PDA stack, triangular CYK chart, dual grammar builder, and instant guest mode migrating progress on login.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Backend y Tutor', en: 'Backend & Tutor API' },
        tech: 'NestJS 11 · Prisma 6 · PostgreSQL 17',
        detail: {
          es: 'Autenticación JWT + bcrypt, biblioteca de gramáticas, evaluador autoritativo de ejercicios y tutor pedagógico con cascada Gemini → Groq y respaldo determinista.',
          en: 'JWT + bcrypt auth, grammar library, authoritative exercise grader, and pedagogical tutor integrating Gemini → Groq with automatic deterministic fallback.',
        },
      },
      {
        layer: 'Cloud',
        label: { es: 'Calidad y Entorno', en: 'Quality & Setup' },
        tech: 'npm workspaces · Vitest · Jest · Docker',
        detail: {
          es: 'Monorepo con 196 pruebas automatizadas en motor formal, cliente y API, más Docker Compose para entorno reproducible de PostgreSQL 17.',
          en: 'Monorepo with 196 automated tests across formal engine, frontend, and API, plus Docker Compose for reproducible PostgreSQL 17.',
        },
      },
    ],
    decisions: [
      {
        es: 'Separación estricta entre cálculo formal determinista y tutor pedagógico: el tutor solo explica diagnósticos ya verificados y cae a modo determinista ante límites o timeouts.',
        en: 'Strict boundary between deterministic formal math and pedagogical guidance: the tutor only explains verified diagnostics and falls back deterministically on timeouts or quotas.',
      },
      {
        es: 'Acceso inmediato en modo invitado (x-session-key) migrando historial e intentos automáticamente a la cuenta al autenticarse.',
        en: 'Zero-friction guest sessions (x-session-key) migrating progress and attempts seamlessly upon registration or login.',
      },
      {
        es: 'Límites explícitos de pasos y configuraciones en PDA y CYK para evitar bucles o explosión combinatoria en el servidor.',
        en: 'Explicit step and configuration bounds in PDA and CYK solvers to prevent infinite loops or combinatorial blowups.',
      },
    ],
    outcomes: [
      {
        es: '196 pruebas automatizadas en verde (Vitest en motor/web y Jest en backend).',
        en: '196 passing automated tests (Vitest for engine/web and Jest for backend).',
      },
      {
        es: '6 plantillas oficiales de gramáticas, 9 ejercicios en 3 modalidades/dificultades y generación paramétrica.',
        en: '6 official grammar templates, 9 seeded exercises across 3 modes/difficulties, plus parametric generation.',
      },
      {
        es: 'Demo en vivo en grammalab.pages.dev y repositorio público documentado.',
        en: 'Live demo at grammalab.pages.dev with public documented repository.',
      },
    ],
    specPlate: {
      headerLabel: 'grammalab.pages.dev',
      statusBadge: { es: 'Demo + Repo', en: 'Live + Repo' },
      rows: [
        {
          label: { es: 'Motor puro', en: 'Pure engine' },
          value: { es: 'AFN-ε → AFD · PDA · FNC / CYK', en: 'ε-NFA → DFA · PDA · CNF / CYK' },
        },
        {
          label: { es: 'Cobertura QA', en: 'Test suite' },
          value: { es: '196 pruebas (Vitest + Jest)', en: '196 tests (Vitest + Jest)' },
        },
        {
          label: { es: 'Tutor IA', en: 'AI Tutor' },
          value: {
            es: 'Gemini → Groq + respaldo determinista',
            en: 'Gemini → Groq + deterministic fallback',
          },
        },
        {
          label: { es: 'Persistencia', en: 'Persistence' },
          value: { es: 'Modo invitado → migración JWT', en: 'Guest mode → JWT migration' },
        },
      ],
      flow: {
        es: 'React Flow → @formal-engine → NestJS + PostgreSQL',
        en: 'React Flow → @formal-engine → NestJS + PostgreSQL',
      },
    },
    previewImage: './projects/grammalab.jpg',
    previewAlt: {
      es: 'Captura completa de GrammaLab mostrando el simulador interactivo de autómatas AFD y pila, plantillas oficiales y diagnóstico de cadenas',
      en: 'Full-page capture of GrammaLab showing interactive DFA and PDA simulator, official grammar templates, and string diagnostics',
    },
    previewMode: 'scroll',
    previewScrollSeconds: 4.2,
    demoUrl: 'https://grammalab.pages.dev',
    repoUrl: 'https://github.com/EduardoVal3/grammalab',
  },
  {
    id: 'aethelgard',
    number: '03',
    title: { es: 'Aethelgard', en: 'Aethelgard' },
    subtitle: {
      es: 'RPG táctico por turnos con motor autoritativo en servidor',
      en: 'Turn-based tactical RPG with server-authoritative engine',
    },
    category: { es: 'Full-Stack · API Gateway', en: 'Full-Stack · API Gateway' },
    summary: {
      es: 'RPG táctico por turnos en la web donde toda la lógica de combate, captura y economía se resuelve en el servidor, respaldado por 44 rutas REST, PostgreSQL y API Gateway con control de tráfico.',
      en: 'Turn-based tactical web RPG where all combat, capture, and economy rules run server-side, backed by 44 REST routes, PostgreSQL, and a rate-limited API Gateway.',
    },
    problem: {
      es: 'Delegar reglas de combate o progresión al navegador expone inconsistencias y manipulación del estado. Aethelgard centraliza el 100 % de las reglas en el backend y aísla los datos externos en PostgreSQL local para partidas consistentes y auditables.',
      en: 'Running combat or progression rules in the browser invites state drift and tampering. Aethelgard centralizes 100% of game rules on the backend and normalizes third-party data into local PostgreSQL for fast, auditable sessions.',
    },
    stackPills: ['React 19', 'NestJS 10', 'PostgreSQL 17', 'Kong 3.9.5', 'OpenAPI'],
    fullStack: [
      'TypeScript',
      'React 19',
      'Vite 8',
      'Tailwind CSS v4',
      '8bitcn/ui',
      'React Hook Form',
      'Zod',
      'NestJS 10',
      'Prisma 6',
      'PostgreSQL 17',
      'JWT',
      'Swagger / OpenAPI',
      'Kong 3.9.5',
      'Docker',
      'Cloudflare Pages',
      'Render',
      'Neon',
    ],
    layers: ['UI', 'API', 'Datos', 'Cloud'],
    architecture: [
      {
        layer: 'UI',
        label: { es: 'Cliente Interactivo', en: 'Interactive Client' },
        tech: 'React 19 · Vite 8 · Zod · Web Audio API',
        detail: {
          es: '15 vistas activas (exploración, combate táctico, equipo de 6 criaturas, almacén, tienda, curación, historial y bestiario) con dioramas en Canvas.',
          en: '15 active views (exploration, tactical combat, 6-creature party, storage, shop, healing, history, and bestiary) with Canvas dioramas.',
        },
      },
      {
        layer: 'API',
        label: { es: 'Motor Autoritativo', en: 'Authoritative API' },
        tech: 'NestJS 10 · 15 módulos · 44 rutas REST',
        detail: {
          es: 'Fórmulas de daño elemental, 51 efectos mecánicos, captura, economía y progresión resueltas en servidor, documentadas en Swagger/OpenAPI.',
          en: 'Elemental damage formulas, 51 combat effects, capture odds, economy, and progression resolved server-side and documented in Swagger/OpenAPI.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Catálogo y Persistencia', en: 'Catalog & Persistence' },
        tech: 'PostgreSQL 17 · Prisma 6 · Open5e',
        detail: {
          es: 'Adaptador que normaliza 30 especies desde Open5e hacia PostgreSQL local en siembra, eliminando latencia y fallos externos en partida.',
          en: 'Seed-time adapter normalizing 30 species from Open5e into local PostgreSQL, removing runtime latency and third-party downtime.',
        },
      },
      {
        layer: 'Cloud',
        label: { es: 'Gateway y Seguridad', en: 'Gateway & Security' },
        tech: 'Kong 3.9.5 DB-less · Docker · 268 pruebas',
        detail: {
          es: 'API Gateway declarativo con key-auth, CORS y rate-limiting verificado (401/200/429), desplegado en Cloudflare Pages, Render y Neon.',
          en: 'Declarative API Gateway with key-auth, CORS, and verified rate-limiting (401/200/429), deployed across Cloudflare Pages, Render, and Neon.',
        },
      },
    ],
    decisions: [
      {
        es: 'Soberanía total del servidor: el cliente nunca calcula daño, captura ni recompensas; toda identidad se extrae del JWT verificado.',
        en: 'Strict server authority: the client never computes damage, captures, or rewards; identity comes exclusively from verified JWTs.',
      },
      {
        es: 'Aleatoriedad inyectable (GeneradorAleatorio) para probar deterministamente casos borde de combate y captura.',
        en: 'Injectable randomness interface enabling deterministic test coverage of combat and capture edge cases.',
      },
      {
        es: 'Ingesta offline desde Open5e durante el seed para aislar completamente el juego de dependencias de terceros.',
        en: 'Seed-time ingestion from Open5e to decouple live gameplay completely from external API reliability.',
      },
    ],
    outcomes: [
      {
        es: '268 pruebas automatizadas en verde (unitarias, integración y E2E de seguridad).',
        en: '268 passing automated tests (unit, integration, and security E2E).',
      },
      {
        es: '44 rutas REST documentadas en OpenAPI y verificación reproducible de 401/200/429 sobre Kong Gateway.',
        en: '44 REST routes documented in OpenAPI with reproducible 401/200/429 verification on Kong Gateway.',
      },
      {
        es: 'Demo pública en aethelgardrpg.pages.dev y repositorio abierto.',
        en: 'Live demo at aethelgardrpg.pages.dev and public repository.',
      },
    ],
    specPlate: {
      headerLabel: 'aethelgardrpg.pages.dev',
      statusBadge: { es: 'Demo + Repo', en: 'Live + Repo' },
      rows: [
        {
          label: { es: 'Superficie API', en: 'API surface' },
          value: { es: '15 módulos · 44 rutas REST (OpenAPI)', en: '15 modules · 44 REST routes (OpenAPI)' },
        },
        {
          label: { es: 'Reglas servidor', en: 'Server rules' },
          value: { es: '51 efectos · 30 especies Open5e', en: '51 effects · 30 Open5e species' },
        },
        {
          label: { es: 'Cobertura QA', en: 'Test suite' },
          value: { es: '268 pruebas (unitarias + E2E)', en: '268 tests (unit + E2E)' },
        },
        {
          label: { es: 'API Gateway', en: 'API Gateway' },
          value: { es: 'Kong 3.9.5 · key-auth + 429 rate-limit', en: 'Kong 3.9.5 · key-auth + 429 rate-limit' },
        },
      ],
      flow: {
        es: 'React 19 → Kong 3.9.5 → NestJS 10 → PostgreSQL 17',
        en: 'React 19 → Kong 3.9.5 → NestJS 10 → PostgreSQL 17',
      },
    },
    previewImage: './projects/aethelgard.jpg',
    previewAlt: {
      es: 'Captura del mapa principal de Aethelgard mostrando el archipiélago isométrico, equipo de criaturas y navegación del juego',
      en: 'Capture of Aethelgard overworld hub showing isometric archipelago, creature party bar, and game navigation',
    },
    previewMode: 'cover',
    demoUrl: 'https://aethelgardrpg.pages.dev',
    repoUrl: 'https://github.com/EduardoVal3/aventura-web-criaturas',
  },
  {
    id: 'dw-esports',
    number: '04',
    title: { es: 'DW_ESPORTS', en: 'DW_ESPORTS' },
    subtitle: {
      es: 'Data Warehouse corporativo y plataforma de Business Intelligence',
      en: 'Corporate Data Warehouse & Business Intelligence suite',
    },
    category: { es: 'Datos · Data Warehouse & BI', en: 'Data · Data Warehouse & BI' },
    summary: {
      es: 'Data Warehouse corporativo que integra 4 fuentes heterogéneas (Oracle, SQL Server, Excel y MongoDB) mediante pipelines ETL en SSIS hacia 4 datamarts en esquema estrella, cubos OLAP y tableros ejecutivos.',
      en: 'Corporate Data Warehouse integrating 4 heterogeneous sources (Oracle, SQL Server, Excel, MongoDB) via SSIS ETL pipelines into 4 star-schema datamarts, OLAP cubes, and executive dashboards.',
    },
    problem: {
      es: 'Los datos operativos suelen fragmentarse entre bases transaccionales, sistemas internos, hojas de cálculo y colecciones NoSQL con tipos incompatibles. DW_ESPORTS consolida las cuatro fuentes en un almacén histórico unificado listo para análisis multidimensional.',
      en: 'Operational data is often fragmented across transactional engines, internal HR systems, spreadsheets, and NoSQL collections with incompatible types. DW_ESPORTS unifies all four sources into a single historical store ready for multidimensional analytics.',
    },
    stackPills: ['SQL Server', 'Oracle', 'SSIS · SSAS', 'Power BI', 'SSRS'],
    fullStack: [
      'SQL Server',
      'Oracle Database',
      'MongoDB',
      'Node.js',
      'SSIS',
      'SSAS (OLAP)',
      'Power BI',
      'SSRS',
      'T-SQL',
      'PL/SQL',
      'Docker',
    ],
    layers: ['Datos', 'Cloud'],
    architecture: [
      {
        layer: 'Datos',
        label: { es: '4 Fuentes Heterogéneas', en: '4 Heterogeneous Sources' },
        tech: 'Oracle · SQL Server · Excel · MongoDB + Node.js',
        detail: {
          es: 'Base transaccional en Oracle, RRHH en SQL Server, hojas Excel de metas/lista negra y colecciones MongoDB extraídas con scripts Node.js.',
          en: 'Oracle transactional DB, SQL Server HR DB, Excel goal/blacklist sheets, and MongoDB collections extracted via Node.js scripts.',
        },
      },
      {
        layer: 'API',
        label: { es: 'Staging y ETL', en: 'Staging & ETL' },
        tech: '6 paquetes SSIS · T-SQL MERGE (SCD Tipo 2)',
        detail: {
          es: 'Normalización Unicode/no-Unicode entre Oracle y SQL Server, limpieza en staging y carga incremental histórica SCD Tipo 2 en RRHH.',
          en: 'Unicode/non-Unicode normalization across Oracle and SQL Server, staging cleansing, and incremental SCD Type 2 history loads for HR.',
        },
      },
      {
        layer: 'Datos',
        label: { es: 'Modelo Dimensional y OLAP', en: 'Dimensional Model & OLAP' },
        tech: 'SQL Server · 4 Datamarts · 4 Cubos SSAS',
        detail: {
          es: 'Cuatro datamarts independientes en esquema estrella (Ingresos, Comportamiento, Calidad de Torneos y Auditoría) alimentando cubos OLAP en SSAS.',
          en: 'Four independent star-schema datamarts (Revenue, User Behavior, Tournament Quality, and Security/Audit) feeding SSAS OLAP cubes.',
        },
      },
      {
        layer: 'UI',
        label: { es: 'Visualización y Reportes', en: 'Dashboards & Reporting' },
        tech: 'Power BI (Live Connection) · SSRS',
        detail: {
          es: 'Cuatro tableros ejecutivos en Power BI conectados en vivo a los cubos OLAP y reportería corporativa estructurada en SSRS.',
          en: 'Four executive Power BI dashboards on Live Connection over OLAP cubes paired with formal corporate reports in SSRS.',
        },
      },
    ],
    decisions: [
      {
        es: 'Dimensiones con historial real (SCD Tipo 2) implementadas con MERGE para preservar versiones históricas sin sobrescribir métricas pasadas.',
        en: 'True historical tracking (SCD Type 2) via T-SQL MERGE so past metrics remain accurate as employee attributes change.',
      },
      {
        es: 'Cuatro datamarts modulares en lugar de un modelo monolítico para procesar y validar cada dominio de forma independiente.',
        en: 'Four modular datamarts instead of a monolith so each business domain processes and validates independently.',
      },
      {
        es: 'Validación cruzada de conteos entre SQL Server, cubos OLAP en SSAS y Power BI tras resolver conflictos de tipos entre motores.',
        en: 'Cross-layer row-count reconciliation across SQL Server, SSAS cubes, and Power BI after resolving cross-engine type conflicts.',
      },
    ],
    outcomes: [
      {
        es: 'Pipeline BI completo de extremo a extremo: 4 fuentes → Staging → 6 paquetes SSIS → 4 datamarts → 4 cubos OLAP → 4 dashboards Power BI + SSRS.',
        en: 'End-to-end BI architecture: 4 sources → Staging → 6 SSIS packages → 4 datamarts → 4 OLAP cubes → 4 Power BI dashboards + SSRS.',
      },
      {
        es: 'Repositorio público con scripts SQL, paquetes SSIS/SSAS/SSRS y proyectos Power BI.',
        en: 'Public repository containing SQL scripts, SSIS/SSAS/SSRS packages, and Power BI workbooks.',
      },
    ],
    specPlate: {
      headerLabel: 'esports-data-warehouse-bi',
      statusBadge: { es: 'Suite BI · Repo', en: 'BI Suite · Repo' },
      rows: [
        {
          label: { es: 'Fuentes', en: 'Sources' },
          value: { es: 'Oracle · SQL Server · Excel · MongoDB', en: 'Oracle · SQL Server · Excel · MongoDB' },
        },
        {
          label: { es: 'Pipelines ETL', en: 'ETL pipelines' },
          value: { es: '6 paquetes SSIS · MERGE SCD Tipo 2', en: '6 SSIS packages · MERGE SCD Type 2' },
        },
        {
          label: { es: 'Almacén OLAP', en: 'OLAP layer' },
          value: { es: '4 datamarts estrella · 4 cubos SSAS', en: '4 star datamarts · 4 SSAS cubes' },
        },
        {
          label: { es: 'Reportería', en: 'Reporting' },
          value: { es: '4 dashboards Power BI + SSRS', en: '4 Power BI dashboards + SSRS' },
        },
      ],
      flow: {
        es: '4 Fuentes → SSIS ETL → 4 Cubos OLAP → Power BI + SSRS',
        en: '4 Sources → SSIS ETL → 4 OLAP Cubes → Power BI + SSRS',
      },
    },
    repoUrl: 'https://github.com/EduardoVal3/esports-data-warehouse-bi',
  },
];
