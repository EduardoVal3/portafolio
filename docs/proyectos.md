# Documentación de Proyectos — Eduardo Valenzuela

> Fuente de verdad técnica y editorial para el CV ATS y el rediseño futuro del portafolio.  
> **Rol objetivo:** Desarrollador Full-Stack (con fortaleza en Backend y Bases de Datos).

---

## 01. RutaUV

- **Subtítulo (ES):** Planificación académica y proyección curricular
- **Subtitle (EN):** Academic planning & graduation forecasting
- **Demo en vivo:** `https://rutauv.pages.dev`
- **Repositorio:** Privado (`plan-estudios`)

### Descripción breve (estilo portafolio)

- **ES:** Planificador académico que convierte mallas curriculares con prerrequisitos, electivas y requisitos de graduación en recomendaciones explicadas de matrícula y proyección real de egreso.
- **EN:** Academic planner that turns complex prerequisite graphs, elective caps, and graduation requirements into explained enrollment recommendations and realistic graduation projections.

### Problema que resuelve

Los estudiantes universitarios suelen planificar su matrícula manualmente con PDFs estáticos, sin visibilidad clara sobre cadenas de prerrequisitos, cupos electivos, componentes prácticos ni el impacto de reprobar o retirar una asignatura en su fecha estimada de graduación. RutaUV centraliza el historial por intentos y calcula qué materias conviene cursar en el siguiente período y por qué.

### Arquitectura por capas

- **Frontend (`apps/web`):** Next.js 15 (App Router) + React 19 + TypeScript estricto + React Hook Form + Zod + CSS Modules con sistema de tokens propio (`tokens.css`). Landing estática y panel interactivo con malla visual, historial por intentos, requisitos de graduación y consola administrativa.
- **Paquetes compartidos (`packages/`):**
  - `@plan-estudios/contratos`: esquemas Zod y contratos tipados compartidos entre cliente y API.
  - `@plan-estudios/nucleo`: motor puro en TypeScript con grafo de prerrequisitos, cálculo de estado efectivo por intentos, cupos electivos topados, reglas de avance acumulado, recomendador explicado y proyección de graduación.
- **Backend (`apps/api`):** NestJS 11 + `nestjs-zod` (validación global con los mismos esquemas del cliente) + Prisma 6 + `argon2` + JWT de acceso + refresh tokens en cookie `httpOnly` + `helmet` + Nodemailer. Incluye consola administrativa con importación CSV v2 con simulación previa y registro de auditoría.
- **Base de datos:** PostgreSQL 17 con planes de estudio versionados, historial académico por intento, grupos electivos, requisitos de graduación y semilla idempotente protegida con `pg_advisory_lock`.
- **Infraestructura y despliegue:** Monorepo `pnpm`, Docker para entorno de base de datos/API, CI/CD con GitHub Actions y despliegue en Cloudflare Pages (frontend), Render (API) y Neon (PostgreSQL).

### Stack exacto

`TypeScript`, `Next.js 15`, `React 19`, `NestJS 11`, `Prisma 6`, `PostgreSQL 17`, `Zod`, `nestjs-zod`, `React Hook Form`, `argon2`, `JWT`, `Docker`, `pnpm workspaces`, `Cloudflare Pages`, `Render`, `Neon`.

### Decisiones técnicas clave

- **Contratos únicos end-to-end:** un solo paquete `@plan-estudios/contratos` valida tanto los formularios en React Hook Form como los endpoints REST en NestJS mediante `nestjs-zod`, eliminando divergencias de validación.
- **Motor curricular desacoplado:** las reglas de grafos, prerrequisitos, electivas y proyección viven en `@plan-estudios/nucleo` sin dependencias de framework, permitiendo probarlas de forma determinista y reutilizarlas.
- **Planes versionados sin corromper históricos:** overrides por plan (`nombre_en_plan`, `uv_en_plan`) y registro por intentos preservan el historial del estudiante aun cuando una carrera actualiza su malla curricular.
- **Semilla segura en nube:** carga por lotes con `createMany` y bloqueo consultivo (`pg_advisory_lock`) para actualizaciones idempotentes en arranque sin duplicar ni perder datos.

### Resultado verificable

- 10 planes de estudio curados y validados por pruebas automatizadas (`carreras-curadas.test.ts`).
- Más de 130 pruebas automatizadas distribuidas entre contratos (13), motor curricular (89) y lógica web (28).
- Aplicación desplegada y operativa en producción (`rutauv.pages.dev`).

---

## 02. GrammaLab

- **Subtítulo (ES):** Laboratorio interactivo de gramáticas formales y autómatas
- **Subtitle (EN):** Interactive formal grammars & automata lab
- **Demo en vivo:** `https://grammalab.pages.dev`
- **Repositorio:** `https://github.com/EduardoVal3/grammalab`

### Descripción breve (estilo portafolio)

- **ES:** Laboratorio web para construir gramáticas formales, simular paso a paso autómatas (AFD, PDA y CYK) y diagnosticar cadenas rechazadas con corrección mínima verificable y tutor pedagógico con IA respaldado por un motor determinista.
- **EN:** Web lab for authoring formal grammars, stepping through automata simulations (DFA, PDA, CYK), and diagnosing rejected strings with verifiable minimal corrections and an AI pedagogical tutor backed by a deterministic engine.

### Problema que resuelve

Estudiar gramáticas regulares y libres de contexto suele limitarse a trazas manuales en papel sin retroalimentación inmediata. GrammaLab permite editar gramáticas en tiempo real, visualizar cómo cambian estados, pilas y árboles de derivación paso a paso, y recibir diagnóstico exacto de por qué una cadena falla.

### Arquitectura por capas

- **Motor compartido (`packages/formal-engine`):** paquete TypeScript puro sin dependencias de runtime que implementa parser textual/estructurado, validador y clasificador de Chomsky (Tipo 3 vs. Tipo 2), conversión AFN-ε → AFD por subconjuntos, simulación PDA acotada, conversión a Forma Normal de Chomsky (FNC) + algoritmo CYK con árbol de derivación, diagnóstico de fallos con corrección mínima y generador paramétrico de ejercicios.
- **Frontend (`apps/web`):** React 19 + Vite 8 + Tailwind CSS v4 + React Flow (`@xyflow/react`) para grafos de estados AFD, visualización animada de pila PDA, tabla triangular CYK, constructor dual de gramáticas y acceso inmediato en modo invitado con migración de progreso al autenticarse.
- **Backend (`apps/api`):** NestJS 11 + Prisma 6 + PostgreSQL 17 + JWT + `bcrypt` + `@nestjs/throttler`. Expone autenticación, biblioteca de gramáticas, evaluador autoritativo de ejercicios y un módulo de tutor pedagógico que integra APIs LLM (cascada Gemini → Groq) con degradación automática a modo determinista.
- **Infraestructura:** Monorepo con `npm workspaces` y Docker Compose opcional para PostgreSQL 17.

### Stack exacto

`TypeScript`, `React 19`, `Vite 8`, `Tailwind CSS v4`, `React Flow`, `NestJS 11`, `Prisma 6`, `PostgreSQL 17`, `JWT`, `bcrypt`, `Vitest`, `Jest`, `Docker`.

### Decisiones técnicas clave

- **Separación estricta entre cálculo formal y asistencia pedagógica:** toda validación, simulación y calificación corre en `@grammalab/formal-engine` (100 % determinista); el módulo de tutor consume únicamente diagnósticos ya verificados y conmuta automáticamente a respuestas deterministas ante timeouts, límites de cuota o ausencia de claves externas.
- **Cero fricción con persistencia real:** soporte de sesiones de invitado (`x-session-key`) cuyos intentos e historial se migran automáticamente a la cuenta del usuario al registrarse o iniciar sesión.
- **Seguridad en evaluación:** el backend oculta la clasificación real de la gramática antes de responder en ejercicios de clasificación y aplica límites de pasos/configuraciones en PDA y CYK para evitar bucles o explosión combinatoria.

### Resultado verificable

- 196 pruebas automatizadas en verde (`Vitest` en motor formal y frontend, `Jest` en backend).
- 6 plantillas oficiales de gramáticas y 9 ejercicios semilla en 3 modalidades y 3 niveles de dificultad, más generación dinámica.
- Código público documentado y arquitectura verificable en `github.com/EduardoVal3/grammalab`.

---

## 03. Aethelgard

- **Subtítulo (ES):** RPG táctico por turnos con motor autoritativo en servidor
- **Subtitle (EN):** Turn-based tactical RPG with server-authoritative engine
- **Demo en vivo:** `https://aethelgardrpg.pages.dev`
- **Repositorio:** `https://github.com/EduardoVal3/aventura-web-criaturas`

### Descripción breve (estilo portafolio)

- **ES:** RPG táctico por turnos en la web donde toda la lógica de combate, captura y economía se resuelve en el servidor, respaldado por 44 rutas REST, PostgreSQL y API Gateway con control de tráfico.
- **EN:** Turn-based tactical web RPG where all combat, capture, and economy rules run server-side, backed by 44 REST routes, PostgreSQL, and a rate-limited API Gateway.

### Problema que resuelve

Muchos juegos web delegan reglas de combate o progresión al navegador, exponiendo inconsistencias y manipulación del estado. Aethelgard centraliza el 100 % de las reglas del juego en el backend y aísla su catálogo de datos externos para ofrecer partidas rápidas, consistentes y auditables.

### Arquitectura por capas

- **Frontend (`apps/web`):** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + `8bitcn/ui` + React Hook Form + Zod + Web Audio API. 15 pantallas activas (exploración, combate táctico, equipo de hasta 6 criaturas, almacén, tienda, inventario, curación, historial y bestiario) con assets WebP y dioramas animados en Canvas.
- **Backend (`apps/api`):** NestJS 10 + Prisma 6 + PostgreSQL 17 + Passport JWT + `bcrypt` + Swagger/OpenAPI. 15 módulos de dominio y 44 rutas REST (46 operaciones HTTP) que ejecutan fórmulas de daño elemental, 51 efectos mecánicos, probabilidades de captura, economía y progresión.
- **API Gateway e integración externa:** Kong 3.9.5 en modo declarativo DB-less (autenticación por `key-auth`, CORS y `rate-limiting` verificado con `429`), más adaptador que normaliza 30 especies desde Open5e (SRD 5.2) hacia PostgreSQL local para eliminar latencia y dependencias en vivo.
- **Calidad e infraestructura:** Monorepo `pnpm`, hooks Git para convenciones y protección de rama principal, Docker Compose (PostgreSQL + Kong) y despliegue en Cloudflare Pages, Render y Neon.

### Stack exacto

`TypeScript`, `React 19`, `Vite 8`, `Tailwind CSS v4`, `8bitcn/ui`, `React Hook Form`, `Zod`, `NestJS 10`, `Prisma 6`, `PostgreSQL 17`, `JWT`, `Swagger / OpenAPI`, `Kong 3.9.5`, `Docker`, `Cloudflare Pages`, `Render`, `Neon`.

### Decisiones técnicas clave

- **Soberanía total del servidor:** el cliente nunca calcula daño, captura ni recompensas; toda identidad (`usuarioId`, `personajeId`) se extrae del JWT verificado en el backend.
- **Aleatoriedad inyectable para testing:** las mecánicas probabilísticas usan una interfaz `GeneradorAleatorio` inyectable, permitiendo cubrir casos borde de combate y captura de forma determinista.
- **Aislamiento de APIs de terceros:** la ingesta desde Open5e ocurre en un script de normalización y siembra (`seed.ts`), evitando fallos o demoras externas durante el juego.

### Resultado verificable

- 268 pruebas automatizadas (unitarias, integración y E2E de seguridad) en verde.
- 44 rutas REST documentadas en OpenAPI (`swagger-openapi.json`) y verificación reproducible de `401`/`200`/`429` sobre Kong Gateway.
- Repositorio público (`github.com/EduardoVal3/aventura-web-criaturas`) y demo en vivo (`aethelgardrpg.pages.dev`).

---

## 04. DW_ESPORTS

- **Subtítulo (ES):** Data Warehouse corporativo y plataforma de Business Intelligence
- **Subtitle (EN):** Corporate Data Warehouse & Business Intelligence suite
- **Repositorio:** `https://github.com/EduardoVal3/esports-data-warehouse-bi`

### Descripción breve (estilo portafolio)

- **ES:** Data Warehouse corporativo que integra 4 fuentes heterogéneas (Oracle, SQL Server, Excel y MongoDB) mediante pipelines ETL en SSIS hacia 4 datamarts en esquema estrella, cubos OLAP y tableros ejecutivos.
- **EN:** Corporate Data Warehouse integrating 4 heterogeneous sources (Oracle, SQL Server, Excel, MongoDB) via SSIS ETL pipelines into 4 star-schema datamarts, OLAP cubes, and executive dashboards.

### Problema que resuelve

Los datos operativos de negocio suelen fragmentarse entre bases transaccionales, sistemas internos, hojas de cálculo y registros NoSQL con formatos incompatibles. DW_ESPORTS consolida esas cuatro fuentes en una única fuente analítica histórica, lista para consulta multidimensional y toma de decisiones.

### Arquitectura por capas

- **Fuentes heterogéneas:** base transaccional en Oracle, base de RRHH en SQL Server, archivos Excel de metas y lista negra, y colecciones documentales en MongoDB exportadas mediante scripts en Node.js.
- **Staging y ETL (`SSIS`):** 6 paquetes SSIS (`ETL_00_Staging` hasta `ETL_05_Fact_DM4_Auditoria`) que normalizan tipos de datos entre Oracle y SQL Server, limpian registros y cargan dimensiones e incremental histórico SCD Tipo 2 (RRHH) mediante `MERGE`.
- **Almacén dimensional y OLAP (`SQL Server` + `SSAS`):** 4 datamarts independientes en esquema estrella (Ingresos, Comportamiento de Usuario, Calidad de Torneos y Seguridad/Auditoría) que alimentan 4 cubos multidimensionales OLAP en SSAS.
- **Visualización y reportería:** 4 dashboards ejecutivos en Power BI conectados en vivo (Live Connection) sobre los cubos OLAP y reportes corporativos estructurados en SSRS.

### Stack exacto

`SQL Server`, `Oracle Database`, `MongoDB`, `Node.js`, `SSIS`, `SSAS (OLAP)`, `Power BI`, `SSRS`, `T-SQL`, `PL/SQL`, `Docker`.

### Decisiones técnicas clave

- **Dimensiones con historial real (SCD Tipo 2):** implementación manual de carga incremental con `MERGE` en RRHH para conservar versiones históricas de empleados sin sobrescribir métricas pasadas.
- **4 datamarts modulares en lugar de un modelo monolítico:** permite procesar, validar y mantener cada dominio de negocio de forma independiente.
- **Normalización entre motores:** resolución explícita de conflictos Unicode/no-Unicode entre Oracle y SQL Server durante la etapa ETL con validación cruzada de conteos entre SQL, cubos SSAS y Power BI.

### Resultado verificable

- Arquitectura BI completa de extremo a extremo (4 fuentes → Staging → 6 paquetes SSIS → 4 datamarts → 4 cubos OLAP → 4 dashboards Power BI + reportes SSRS).
- Repositorio público con scripts, paquetes SSIS/SSAS/SSRS y proyectos Power BI en `github.com/EduardoVal3/esports-data-warehouse-bi`.
