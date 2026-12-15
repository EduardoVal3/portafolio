import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Check, Copy, Download, ExternalLink, Mail } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import {
  CONTACT,
  LAYER_LABELS,
  PROJECTS,
  UI_COPY,
  type Lang,
  type LayerKey,
  type ProjectEntry,
  type Theme,
} from './data/portfolio';
import { HeroMirador } from './components/HeroMirador';
import { ProjectDossier } from './components/ProjectDossier';
import { ArchitectureModal } from './components/ArchitectureModal';
import linenTexture from '../assets/plates/linen-texture.png';

const ALL_LAYERS: LayerKey[] = ['UI', 'API', 'Datos', 'Cloud'];

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'day';
  const param = new URLSearchParams(window.location.search).get('theme');
  if (param === 'dusk' || param === 'day') return param;
  const stored = window.localStorage.getItem('portfolio-theme');
  return stored === 'dusk' ? 'dusk' : 'day';
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const stored = window.localStorage.getItem('portfolio-lang');
  return stored === 'en' ? 'en' : 'es';
}

function BrushDivider() {
  return (
    <div className="mx-auto max-w-5xl px-[4.6%] min-[960px]:px-10" aria-hidden="true">
      <svg
        viewBox="0 0 800 14"
        preserveAspectRatio="none"
        className="brush-divider"
      >
        <path
          d="M0 7 C140 2, 260 11, 400 6.5 C540 2, 670 10, 800 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [inspectedProject, setInspectedProject] = useState<ProjectEntry | null>(null);
  const [activeLayer, setActiveLayer] = useState<LayerKey | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dusk' ? '#161b24' : '#2e3d4b');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY.metaTitle[lang];
    window.localStorage.setItem('portfolio-lang', lang);
  }, [lang]);

  const visibleProjects = useMemo(() => {
    if (!activeLayer) return PROJECTS;
    return PROJECTS.filter((p) => p.layers.includes(activeLayer));
  }, [activeLayer]);

  const handleToggleLayer = (layer: LayerKey) => {
    setActiveLayer((prev) => (prev === layer ? null : layer));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const folioStyle = {
    '--linen-plate-url': `url("${linenTexture}")`,
  } as CSSProperties;

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-canvas" style={folioStyle}>
        <HeroMirador
          lang={lang}
          theme={theme}
          reducedMotion={reducedMotion}
          onToggleTheme={() => setTheme((prev) => (prev === 'day' ? 'dusk' : 'day'))}
          onToggleLang={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        />

        <main className="relative z-10 w-full">
          {/* Sección 1: Sistemas construidos en láminas texturizadas con espacio para captura */}
          <section
            id="sistemas"
            aria-label={UI_COPY.nav.systems[lang]}
            className="relative z-10 mx-auto max-w-5xl px-[4.6%] pt-6 pb-14 min-[960px]:px-10 min-[960px]:pt-8 min-[960px]:pb-20"
          >
            {/* Filtro de capas con etiquetas artesanales */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold tracking-[0.09em] uppercase text-[var(--ink-muted)]">
                {UI_COPY.projects.filterLabel[lang]}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-active={activeLayer === null}
                  onClick={() => setActiveLayer(null)}
                  className="stamp-tag px-3 py-1 text-xs"
                >
                  {UI_COPY.projects.filterAll[lang]}
                </button>
                {ALL_LAYERS.map((layer) => (
                  <button
                    key={layer}
                    type="button"
                    data-active={activeLayer === layer}
                    onClick={() => handleToggleLayer(layer)}
                    className="stamp-tag px-3 py-1 text-xs"
                  >
                    {LAYER_LABELS[layer][lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6 min-[960px]:space-y-7">
              {visibleProjects.map((project) => (
                <ProjectDossier
                  key={project.id}
                  project={project}
                  lang={lang}
                  activeLayer={activeLayer}
                  onInspect={() => setInspectedProject(project)}
                  onSelectLayer={handleToggleLayer}
                />
              ))}
            </div>

            {/* Nota modular de archivo GitHub */}
            <div className="atelier-panel mt-8 px-5 py-4 min-[960px]:px-6">
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <p className="m-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {UI_COPY.projects.githubArchiveNote[lang]}{' '}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {CONTACT.githubHandle}
                  </strong>
                  .
                </p>
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-painterly-secondary px-4 py-2 text-sm no-underline"
                >
                  <span>{UI_COPY.projects.viewGithubProfile[lang]}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <BrushDivider />

          {/* Sección 2: Capacidades técnicas por capa real */}
          <section
            id="capacidades"
            className="relative z-10 py-14 min-[960px]:py-20"
          >
            <div className="mx-auto max-w-5xl px-[4.6%] min-[960px]:px-10">
              <div className="max-w-2xl">
                <h2
                  className="m-0 text-3xl font-bold tracking-tight min-[960px]:text-4xl"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.capabilities.heading[lang]}
                </h2>
                <p className="mt-3 mb-0 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {UI_COPY.capabilities.lead[lang]}
                </p>
              </div>

              <div className="mt-8 grid gap-6 min-[720px]:grid-cols-2">
                {UI_COPY.capabilities.groups.map((group) => (
                  <div key={group.layer} className="atelier-panel p-5 min-[960px]:p-6">
                    <div className="relative z-10">
                      <div
                        className="flex items-center justify-between gap-2 border-b pb-3"
                        style={{ borderColor: 'var(--border-rule)' }}
                      >
                        <h3
                          className="m-0 text-xl font-bold"
                          style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                        >
                          {group.title[lang]}
                        </h3>
                        <span className="stamp-tag pointer-events-none px-2.5 py-0.5 text-xs">
                          {LAYER_LABELS[group.layer][lang]}
                        </span>
                      </div>
                      <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
                        {group.items.map((tech) => (
                          <li
                            key={tech}
                            className="atelier-subplate px-2.5 py-1 text-sm text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <BrushDivider />

          {/* Sección 3: Formación (UNAH) y certificaciones */}
          <section
            id="formacion"
            className="relative z-10 py-14 min-[960px]:py-20"
          >
            <div className="mx-auto max-w-5xl px-[4.6%] min-[960px]:px-10">
              <h2
                className="m-0 text-3xl font-bold tracking-tight min-[960px]:text-4xl"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
              >
                {UI_COPY.education.heading[lang]}
              </h2>

              <div className="mt-8 grid gap-6 min-[860px]:grid-cols-[1.2fr_1fr]">
                <div className="atelier-panel p-6">
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        className="m-0 text-2xl font-bold"
                        style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                      >
                        {UI_COPY.education.degree[lang]}
                      </h3>
                      <span className="text-sm font-semibold text-[var(--accent-brass-strong)]">
                        {UI_COPY.education.period[lang]}
                      </span>
                    </div>
                    <p className="mt-1.5 mb-0 text-sm font-medium text-[var(--ink-muted)]">
                      {UI_COPY.education.school}
                    </p>
                    <p className="mt-4 mb-0 text-base leading-relaxed text-[var(--ink-secondary)]">
                      {UI_COPY.education.focus[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <h3 className="m-0 text-xs font-semibold tracking-[0.09em] uppercase text-[var(--ink-muted)]">
                    {UI_COPY.education.certsTitle[lang]}
                  </h3>
                  {UI_COPY.education.certs.map((cert, i) => (
                    <div key={i} className="atelier-panel p-4">
                      <div className="relative z-10">
                        <p className="m-0 font-semibold text-[var(--ink-primary)]">
                          {cert.title[lang]}
                        </p>
                        <p className="mt-1 mb-0 text-sm text-[var(--ink-secondary)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <BrushDivider />

          {/* Sección 4: Contacto directo y cierre */}
          <footer
            id="contacto"
            className="relative z-10 py-14 min-[960px]:py-20"
          >
            <div className="mx-auto max-w-5xl px-[4.6%] min-[960px]:px-10">
              <div className="atelier-panel p-6 min-[960px]:p-10">
                <div className="relative z-10">
                  <div className="max-w-2xl">
                    <h2
                      className="m-0 text-3xl font-bold tracking-tight min-[960px]:text-4xl"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                    >
                      {UI_COPY.contact.heading[lang]}
                    </h2>
                    <p className="mt-3 mb-0 text-base leading-relaxed text-[var(--ink-secondary)]">
                      {UI_COPY.contact.lead[lang]}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="btn-painterly-primary px-5 py-3 text-sm no-underline min-[960px]:text-base"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{UI_COPY.contact.sendEmail[lang]}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-painterly-secondary px-4 py-3 text-sm min-[960px]:text-base"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {copiedEmail ? UI_COPY.contact.emailCopied[lang] : CONTACT.email}
                      </span>
                    </button>

                    <a
                      href={CONTACT.cvPath}
                      download={CONTACT.cvFileName}
                      className="btn-painterly-secondary px-4 py-3 text-sm no-underline min-[960px]:text-base"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{UI_COPY.contact.downloadCv[lang]}</span>
                    </a>
                  </div>

                  <div
                    className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm text-[var(--ink-muted)]"
                    style={{ borderColor: 'var(--border-rule)' }}
                  >
                    <div>
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {CONTACT.fullName}
                      </span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{UI_COPY.contact.footerNote[lang]}</span>
                    </div>
                    <div className="flex items-center gap-5">
                      <a
                        href={CONTACT.github}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-[var(--ink-primary)] underline underline-offset-4 hover:opacity-80"
                      >
                        GitHub
                      </a>
                      <a
                        href={CONTACT.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-[var(--ink-primary)] underline underline-offset-4 hover:opacity-80"
                      >
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </main>

        <ArchitectureModal
          project={inspectedProject}
          lang={lang}
          onClose={() => setInspectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
