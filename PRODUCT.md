# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (static SPA), Tailwind CSS v4 + CSS Custom Properties, Motion (`motion/react` with `prefers-reduced-motion` support), custom lightweight Canvas 2D / WebGL2 visual effect module (no heavy 3D/effect libraries), and a zero-dependency typed ES/EN i18n dictionary + React Context.

## Users

- **Primary:** Technical recruiters and engineering leads hiring for internships or junior/mid-level Full-Stack, Backend, or Data/Systems Engineering roles. They arrive from a CV, LinkedIn, or GitHub link with limited time (often scanning on mobile first or desktop at work) and need to quickly verify engineering judgment, end-to-end depth, and execution quality, then reach out or download the CV.

## Product Purpose

A bilingual (Spanish default, instant switch to English) personal engineering portfolio for Eduardo Valenzuela that proves real full-stack systems capability—from frontend UI and APIs down to relational databases, corporate BI/Data Warehousing, and real deployment—rather than claiming it through a generic student resume page. Success means a technical evaluator leaves remembering concrete systems craft and takes a direct action: contacting Eduardo via email/LinkedIn, inspecting GitHub, or downloading his CV PDF.

## Positioning

End-to-end Full-Stack Systems Engineer: unlike typical university or junior portfolios limited to static frontend demos, Eduardo builds and deploys complete platforms spanning modern web interfaces (React, Next.js, TypeScript), scalable APIs (NestJS, .NET), transactional and analytical databases (Oracle PL/SQL, SQL Server, PostgreSQL, Data Warehouses/OLAP/Power BI), and cloud/Docker deployments—supported by branch/PR workflows and AI-assisted engineering.

## Operating Context

- Evaluated on both **mobile** (e.g., opening a link from LinkedIn/email on a phone) and **desktop** (engineering managers reviewing alongside GitHub and the PDF CV).
- Must function as a fast, zero-backend static site deployable on standard static hosting (Vercel, Cloudflare Pages, GitHub Pages, or self-hosted VM).
- Projects list is actively evolving: initial build showcases the 4 real projects from the CV inside a clean, modular data structure designed for effortless replacement or expansion with repositories from `github.com/EduardoVal3`.

## Capabilities and Constraints

- **Bilingual (ES/EN) + Day/Dusk atmospheric theme:** Spanish (`es`) by default with an instant client-side toggle to English (`en`), plus an instant **Día / Atardecer (Day / Dusk)** atmospheric theme switch that smoothly transitions both the living oil-painted 2.5D landscape (sunlit morning highlands -> golden-hour twilight with lit village windows and glowing camp lantern) and the entire UI color palette without page reload.
- **Responsive Mobile-first + Desktop-grade:** Designed intentionally for mobile first while ensuring desktop feels bespoke rather than stretched.
- **Custom visual effects constraint:** Living 2.5D oil-painting canvas effect (multi-plane depth parallax on scroll/pointer, drifting painted cherry petals, soft atmospheric cloud/light movement, and subtle animated code on the foreground laptop screen), strictly **no pixel-art aesthetic**, and must degrade gracefully to crisp static stillness under `prefers-reduced-motion`.
- **Painterly-harmonized UI components:** Buttons, toggles, dividers, badges, and project dossiers are crafted to harmonize materially with the oil painting (warm primed-linen/gesso surfaces, pigmented mountain-slate/twilight-indigo ink, weathered brass/ochre accents, brushstroke/atelier framing) while maintaining strict WCAG contrast, readability, and keyboard accessibility.
- **Image generation constraint:** All visual comps, plates, textures, and graphic assets in this project must be generated exclusively via `gflow image`.
- **Public contact channels:** Email (`mejiavalenzuelaed@gmail.com`), GitHub (`github.com/EduardoVal3`), LinkedIn (`linkedin.com/in/eduardo-valenzuela-m`), and direct PDF CV download. Personal phone number (`+504 3251-1540`) is **excluded** from the public site.
- **Truthfulness / no fabrication:** Do not invent metrics, employers, testimonials, live demo URLs, or GitHub stars not backed by real evidence. Pending repo/demo links must be clearly structured for future insertion without fake claims.
- **No UI code before visual sign-off:** Implementation waits until the visual direction and winning comp are approved.

## Brand Commitments

- **Display name:** Eduardo Valenzuela (consistent with GitHub `EduardoVal3` and LinkedIn `eduardo-valenzuela-m`; full legal name on CV is Elmer Eduardo Valenzuela Mejía, Honduras / UNAH).
- **No personal portrait photo (faceless POV vignette instead):** No face or headshot photo; instead, the oil-painted highland landscape includes an understated, faceless first-person/lookout vignette representing Eduardo at work (weathered wooden lookout edge or wool field blanket, casual trousers/sneakers with zero face shown, open laptop displaying dark-mode code, ceramic coffee mug, and a brass camp lantern that lights up in Dusk mode).
- **Originality bar:** Must feel unmistakable and custom-crafted—never a generic AI portfolio template.
- **Pinned visual reference (user-supplied):** Oil-painted sunlit highland landscape with sea of clouds, layered blue-slate mountains, golden-ochre meadow, serene expansive atmosphere, restrained dark-bark cherry-blossom framing (balanced, architectural, never overly feminine), plus its matching golden-hour twilight/dusk state (sunset glow, lit village windows, warm glowing lantern). Explicitly ignore all cartoon mascots and wine/sandal picnic elements from the references. Archived at `.impeccable/reference/user-oil-landscape-ref.jpg` and `.impeccable/reference/user-oil-dusk-ref.jpg`.

## Evidence on Hand

- `cv.md` and `CV_Elmer_Valenzuela_.pdf` (source of truth for profile, education at UNAH Comayagua 2023–Present, certifications, technical stack, and 4 real projects):
  1. **eSports Platform** — Full-Stack platform (Next.js, NestJS, TypeScript, Docker Compose, Azure deploy config, Oracle transactional DB with PL/SQL packages, audit triggers, views, rollback scripts).
  2. **Aventura Web de Exploración y Criaturas (ISC-305)** — React web game with REST API, PostgreSQL persistence, React Hook Form + Zod, Open5e normalized catalog (30 creatures), unit & E2E tests, branch/PR phased workflow.
  3. **Sistema de Plan de Estudios** — Individual academic tracking platform built for university authorities presentation; zero-cost cloud architecture (Frontend, API, and DB on a single Oracle Cloud VM).
  4. **DW_ESPORTS** — End-to-end Corporate Data Warehouse integrating 4 heterogeneous sources (Oracle, SQL Server, Excel, MongoDB), 4 datamarts, SSIS ETL, SSAS OLAP cubes, Power BI executive dashboards, and SSRS corporate reporting.
- **Absences not to fabricate:** Live production URLs, individual repository URLs (beyond `github.com/EduardoVal3`), project screenshots (none supplied yet), user metrics, or client testimonials.

## Product Principles

1. **Systems proof over buzzwords:** Show architecture layers, real technical decisions, and full-stack depth instead of skill-bar percentages or empty claims.
2. **Immediate signal on any screen:** A recruiter on a phone or desktop grasps Eduardo's positioning, real work, and contact/CV path within seconds.
3. **Crafted restraint in motion and effects:** Custom visual effects serve identity and spatial feedback, never obscure content, and degrade gracefully under `prefers-reduced-motion`.
4. **Effortless maintainability:** Project entries and bilingual copy live in clean, typed data modules so adding new GitHub projects takes minutes.

## Accessibility & Inclusion

- Strict support for `prefers-reduced-motion: reduce` (disabling/simplifying custom canvas/shader and motion choreography while keeping full polish).
- High readability, semantic HTML, full keyboard navigation, and accessible focus states across both languages and viewports.
