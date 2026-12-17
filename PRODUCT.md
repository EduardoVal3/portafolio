# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (static SPA), Tailwind CSS v4 + CSS Custom Properties, Motion (`motion/react` with `prefers-reduced-motion` support), custom lightweight WebGL2 / Canvas 2D hero atmosphere module (no heavy 3D libraries), and a zero-dependency typed ES/EN i18n dictionary.

## Users

- **Primary:** Technical recruiters and engineering leads hiring for internships or junior/mid-level Full-Stack, Backend, or Data/Database Engineering roles. They arrive from a CV, LinkedIn, or GitHub link with limited time (often scanning on mobile first or desktop at work) and need to quickly verify engineering judgment, end-to-end depth, and execution quality, then inspect live demos/repos, download the CV, or reach out.

## Product Purpose

A bilingual (Spanish default, instant switch to English) personal engineering portfolio for Eduardo Valenzuela that proves real full-stack systems capability—from frontend UI and typed APIs down to relational databases, corporate BI/Data Warehousing, and production deployments—rather than claiming it through a generic student resume page. Success means a technical evaluator leaves remembering concrete systems craft and takes a direct action: testing a live demo, inspecting GitHub, downloading the CV PDF, or contacting Eduardo via email/LinkedIn.

## Positioning

Full-Stack Developer with strong focus on Backend and Databases: Eduardo designs, tests, and deploys complete platforms spanning modern web interfaces (TypeScript, React, Next.js), structured backend APIs (NestJS, Prisma, Kong Gateway, .NET), transactional and analytical databases (PostgreSQL, Oracle, SQL Server, MongoDB, SSIS/SSAS/Power BI/SSRS), and containerized cloud deployments (Docker, GitHub Actions, Cloudflare Pages, Render, Neon).

## Operating Context

- Evaluated on both **mobile** (e.g., opening a link from LinkedIn/email on a phone) and **desktop** (engineering managers reviewing alongside GitHub and the PDF CV).
- Must function as a fast, zero-backend static site deployable on standard static hosting (Cloudflare Pages, Vercel, or GitHub Pages).
- Projects showcase the 4 audited systems from `docs/proyectos.md` and `cv.md` inside a clean, typed data structure ready for future screenshots and additional repositories from `github.com/EduardoVal3`.

## Capabilities and Constraints

- **Bilingual (ES/EN) + Day/Dusk atmospheric theme:** Spanish (`es`) by default with an instant client-side toggle to English (`en`), plus an instant **Día / Atardecer (Day / Dusk)** atmospheric theme switch that smoothly transitions both the living oil-painted 2.5D landscape and the entire UI color palette without page reload.
- **Immutable Hero:** The animated Day ↔ Dusk hero (desktop and mobile) is approved and frozen; iterations below the hero preserve its visual seam (`--surface-ground`) and navigation anchors (`#sistemas`, `#capacidades`, `#contacto`).
- **Responsive Mobile-first + Desktop-grade:** Designed intentionally for mobile first while ensuring desktop feels editorial, airy, and bespoke.
- **Painterly-harmonized editorial UI:** Below the hero, alternating tonal surface bands (`--surface-ground` and `--surface-band`), crisp typography (`Dai Banna SIL` + `Hanken Grotesk`), weathered brass/amber hairlines, and restrained microinteractions keep content concise and scannable while honoring WCAG contrast and `prefers-reduced-motion`.
- **Public contact channels:** Email (`mejiavalenzuelaed@gmail.com`), GitHub (`github.com/EduardoVal3`), LinkedIn (`linkedin.com/in/eduardo-valenzuela-m`), and direct PDF CV download. Personal phone number is strictly **excluded** from every file and public surface in this repository.
- **Content discipline:** Keep portfolio copy focused strictly on engineered architecture, verified product capabilities (such as GrammaLab's deterministic formal engine with pedagogical tutor), and real system outcomes—without workflow hype, university course codes, or cloud-tier filler.
- **Truthfulness / no fabrication:** All metrics, live demo URLs, repository links, and stack details come strictly from audited repositories documented in `docs/proyectos.md` and `cv.md`.

## Brand Commitments

- **Display name:** Eduardo Valenzuela (consistent with GitHub `EduardoVal3` and LinkedIn `eduardo-valenzuela-m`; full legal name on CV is Elmer Eduardo Valenzuela Mejía, La Paz, Honduras / UNAH).
- **Languages:** Spanish (native) · English (B1).
- **No personal portrait photo (faceless POV vignette instead):** Represented through the sunlit/twilight highland lookout painting with open laptop, coffee mug, and camp lantern.
- **Originality bar:** Must feel unmistakable, editorial, and custom-crafted—never a generic portfolio template.

## Evidence on Hand

- `docs/proyectos.md` and `cv.md` (sources of truth for profile, education at UNAH Comayagua 2023–Present, Udemy certifications, technical stack, and 4 audited projects):
  1. **RutaUV** — Academic planning & graduation forecasting monorepo (`Next.js 15`, `React 19`, `NestJS 11`, `Prisma 6`, `PostgreSQL 17`, `Zod`, `Docker`; 10 curated curricula, 130+ automated tests; live at `rutauv.pages.dev`, private repo).
  2. **GrammaLab** — Interactive formal grammars & automata lab (`React 19`, `Vite 8`, `Tailwind CSS v4`, `React Flow`, `NestJS 11`, `Prisma 6`, `PostgreSQL 17`; DFA/PDA/CYK deterministic engine + AI pedagogical tutor with deterministic fallback, 196 automated tests; live at `grammalab.pages.dev`, public repo `EduardoVal3/grammalab`).
  3. **Aethelgard** — Turn-based tactical web RPG with server-authoritative engine (`React 19`, `Vite 8`, `NestJS 10`, `Prisma 6`, `PostgreSQL 17`, `Kong 3.9.5`, `Docker`; 44 REST routes, 51 combat effects, 30 normalized Open5e species, 268 automated tests; live at `aethelgardrpg.pages.dev`, public repo `EduardoVal3/aventura-web-criaturas`).
  4. **DW_ESPORTS** — Corporate Data Warehouse & Business Intelligence suite (`SQL Server`, `Oracle`, `MongoDB`, `Node.js`, `SSIS`, `SSAS OLAP`, `Power BI`, `SSRS`; 4 heterogeneous sources, 6 SSIS ETL packages with SCD Type 2, 4 star-schema datamarts, 4 OLAP cubes, 4 Power BI dashboards + SSRS reports; public repo `EduardoVal3/esports-data-warehouse-bi`).
- **Absences not to fabricate:** Project screenshots (slots ready via `previewImage`; until added, each project renders an audited architectural spec plate), user counts, or testimonials.

## Product Principles

1. **Systems proof over buzzwords:** Show concise problem framing, real architecture layers, verifiable tests/endpoints, and live demos instead of skill bars or filler text.
2. **Immediate signal on any screen:** A recruiter on mobile or desktop grasps Eduardo's positioning, core stack, and 4 real systems within seconds.
3. **Crafted restraint in motion and effects:** Motion serves hierarchy and feedback, never obscures content, and degrades cleanly under `prefers-reduced-motion`.
4. **Effortless maintainability:** Project entries and bilingual copy live in typed data modules so adding screenshots or new GitHub projects takes minutes.

## Accessibility & Inclusion

- Strict support for `prefers-reduced-motion: reduce`.
- High readability (≥4.5:1 contrast in Day and Dusk), semantic HTML, full keyboard navigation, and visible focus states across both languages and viewports.
