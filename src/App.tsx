import { useEffect, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { MotionConfig } from 'motion/react';
import {
  CONTACT,
  PROJECTS,
  UI_COPY,
  type Lang,
  type ProjectEntry,
  type Theme,
} from './data/portfolio';
import { HeroMirador } from './components/HeroMirador';
import { ProjectDossier } from './components/ProjectDossier';
import { ArchitectureModal } from './components/ArchitectureModal';
import linenTexture from '../assets/plates/linen-texture.png';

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

export function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [inspectedProject, setInspectedProject] = useState<ProjectEntry | null>(null);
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
          {/* Sección 1: Perfil y Stack compacto sobre el mismo fondo continuo del hero */}
          <section
            id="capacidades"
            aria-labelledby="heading-profile"
            className="mx-auto max-w-5xl px-[4.6%] pt-7 pb-10 min-[960px]:px-10 min-[960px]:pt-9 min-[960px]:pb-14"
          >
            <div className="grid items-start gap-7 min-[860px]:grid-cols-[1.02fr_1.18fr] min-[860px]:gap-12">
              {/* Perfil editorial breve */}
              <div>
                <div className="folio-section-rule mb-3" aria-hidden="true" />
                <h2
                  id="heading-profile"
                  className="m-0 text-2xl font-bold tracking-tight min-[960px]:text-3xl"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.profile.heading[lang]}
                </h2>
                <p className="mt-3 mb-0 max-w-[54ch] text-sm leading-relaxed text-[var(--ink-secondary)] min-[960px]:text-[0.96rem]">
                  {UI_COPY.profile.bioStart[lang]}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {UI_COPY.profile.bioHighlight1[lang]}
                  </strong>
                  {UI_COPY.profile.bioMid[lang]}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {UI_COPY.profile.bioHighlight2[lang]}
                  </strong>
                  {UI_COPY.profile.bioTail[lang]}
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    {UI_COPY.profile.bioHighlight3[lang]}
                  </strong>
                  {UI_COPY.profile.bioEnd[lang]}
                </p>
                <p className="mt-3 mb-0 text-xs font-medium text-[var(--ink-muted)]">
                  {UI_COPY.profile.metaLine[lang]}
                </p>
              </div>

              {/* Ledger de stack en 4 filas compactas sin retrasar los proyectos */}
              <div className="min-[860px]:pt-3">
                <h3 className="m-0 mb-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.profile.stackHeading[lang]}
                </h3>
                <dl className="m-0 border-t" style={{ borderColor: 'var(--border-rule)' }}>
                  {UI_COPY.profile.groups.map((group) => (
                    <div
                      key={group.id}
                      className="grid grid-cols-[5.5rem_1fr] items-baseline gap-3 border-b py-2.5"
                      style={{ borderColor: 'var(--border-rule)' }}
                    >
                      <dt className="text-xs font-semibold text-[var(--ink-primary)]">
                        {group.label[lang]}
                      </dt>
                      <dd className="m-0 text-sm leading-snug text-[var(--ink-secondary)]">
                        {group.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* Sección 2: Proyectos en banda tonal alternada */}
          <section
            id="sistemas"
            aria-labelledby="heading-projects"
            className="folio-band-alt py-14 min-[960px]:py-20"
          >
            <div className="mx-auto max-w-5xl px-[4.6%] min-[960px]:px-10">
              <div className="max-w-2xl">
                <div className="folio-section-rule mb-3" aria-hidden="true" />
                <h2
                  id="heading-projects"
                  className="m-0 text-3xl font-bold tracking-tight min-[960px]:text-4xl"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.projects.heading[lang]}
                </h2>
              </div>

              <div className="mt-8 space-y-6 min-[960px]:space-y-7">
                {PROJECTS.map((project, index) => (
                  <ProjectDossier
                    key={project.id}
                    project={project}
                    index={index}
                    lang={lang}
                    onInspect={() => setInspectedProject(project)}
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-sm text-[var(--ink-secondary)]" style={{ borderColor: 'var(--border-rule)' }}>
                <p className="m-0">
                  {UI_COPY.projects.moreOnGithub[lang]}{' '}
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)] underline decoration-[var(--accent-brass)] underline-offset-4 hover:text-[var(--accent-brass-strong)]"
                  >
                    <span>{CONTACT.githubHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Sección 3: Formación y certificaciones en diseño editorial abierto */}
          <section
            id="formacion"
            aria-labelledby="heading-education"
            className="py-14 min-[960px]:py-20"
          >
            <div className="mx-auto max-w-5xl px-[4.6%] min-[960px]:px-10">
              <div className="folio-section-rule mb-3" aria-hidden="true" />
              <h2
                id="heading-education"
                className="m-0 text-3xl font-bold tracking-tight min-[960px]:text-4xl"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
              >
                {UI_COPY.education.heading[lang]}
              </h2>

              <div className="mt-8 grid gap-10 min-[860px]:grid-cols-[1.2fr_1fr] min-[860px]:gap-12">
                {/* Columna UNAH */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="m-0 text-2xl font-bold text-[var(--ink-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {UI_COPY.education.degree[lang]}
                    </h3>
                    <span className="font-mono text-xs font-medium text-[var(--accent-brass-strong)]">
                      {UI_COPY.education.period[lang]}
                    </span>
                  </div>
                  <p className="mt-1 mb-0 text-sm font-medium text-[var(--ink-muted)]">
                    {UI_COPY.education.school}
                  </p>
                  <ul className="mt-4 mb-0 list-none space-y-2.5 p-0 text-sm leading-relaxed text-[var(--ink-secondary)] min-[960px]:text-[0.95rem]">
                    {UI_COPY.education.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-brass)' }}
                          aria-hidden="true"
                        />
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Columna Certificaciones con filete vertical limpio en desktop */}
                <div
                  className="min-[860px]:border-l min-[860px]:pl-10"
                  style={{ borderColor: 'var(--border-rule)' }}
                >
                  <h3 className="m-0 mb-4 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                    {UI_COPY.education.certsTitle[lang]}
                  </h3>
                  <ul className="m-0 list-none divide-y p-0" style={{ borderColor: 'var(--border-rule)' }}>
                    {UI_COPY.education.certs.map((cert, i) => (
                      <li
                        key={i}
                        className="py-3.5 first:pt-0 last:pb-0"
                        style={{ borderColor: 'var(--border-rule)' }}
                      >
                        <p className="m-0 text-sm font-semibold leading-snug text-[var(--ink-primary)] min-[960px]:text-[0.95rem]">
                          {cert.title[lang]}
                        </p>
                        <p className="mt-1 mb-0 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                          {cert.issuer[lang]}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Sección 4: Contacto compacto 2×2 sobre banda tonal alternada */}
          <section
            id="contacto"
            aria-labelledby="heading-contact"
            className="folio-band-alt py-14 min-[960px]:py-20"
          >
            <div className="mx-auto max-w-3xl px-[4.6%] min-[960px]:px-6">
              <div className="folio-section-rule mb-3" aria-hidden="true" />
              <h2
                id="heading-contact"
                className="m-0 text-3xl font-bold tracking-tight min-[960px]:text-4xl"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
              >
                {UI_COPY.contact.heading[lang]}
              </h2>
              <p className="mt-2.5 mb-0 max-w-[54ch] text-sm leading-relaxed text-[var(--ink-secondary)] min-[960px]:text-base">
                {UI_COPY.contact.lead[lang]}
              </p>

              <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                {/* Tarjeta Email: clic abre mailto + botón dedicado para copiar */}
                <div className="contact-card justify-between">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3.5 no-underline"
                  >
                    <span className="contact-card-icon" aria-hidden="true">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] font-semibold tracking-[0.07em] uppercase text-[var(--ink-muted)]">
                        {UI_COPY.contact.cards.emailLabel[lang]}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--ink-primary)]">
                        {copiedEmail ? UI_COPY.contact.cards.emailCopied[lang] : CONTACT.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={UI_COPY.contact.cards.emailCopyHint[lang]}
                    title={UI_COPY.contact.cards.emailCopyHint[lang]}
                    className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border-rule)] bg-[var(--surface-ground)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass-strong)]"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Tarjeta GitHub */}
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card justify-between no-underline"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span className="contact-card-icon" aria-hidden="true">
                      <Github className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] font-semibold tracking-[0.07em] uppercase text-[var(--ink-muted)]">
                        {UI_COPY.contact.cards.githubLabel[lang]}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--ink-primary)]">
                        EduardoVal3
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="contact-card-arrow h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                {/* Tarjeta LinkedIn */}
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card justify-between no-underline"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span className="contact-card-icon" aria-hidden="true">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] font-semibold tracking-[0.07em] uppercase text-[var(--ink-muted)]">
                        {UI_COPY.contact.cards.linkedinLabel[lang]}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--ink-primary)]">
                        eduardo-valenzuela-m
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="contact-card-arrow h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                {/* Tarjeta CV PDF */}
                <a
                  href={CONTACT.cvPath}
                  download={CONTACT.cvFileName}
                  className="contact-card justify-between no-underline"
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span className="contact-card-icon" aria-hidden="true">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] font-semibold tracking-[0.07em] uppercase text-[var(--ink-muted)]">
                        {UI_COPY.contact.cards.cvLabel[lang]}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--ink-primary)]">
                        {UI_COPY.contact.cards.cvValue[lang]}
                      </span>
                    </span>
                  </span>
                  <Download className="contact-card-arrow h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Footer minimalista con filete superior de latón/ámbar */}
        <footer className="editorial-footer relative z-10 w-full">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-[4.6%] py-7 text-sm min-[720px]:flex-row min-[720px]:items-center min-[960px]:px-10">
            <p className="m-0 text-sm font-medium text-[var(--ink-primary)]">
              {UI_COPY.contact.footerNote[lang]}
            </p>
            <div className="flex items-center gap-5 text-xs font-medium">
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--accent-brass-strong)]"
              >
                {UI_COPY.contact.cards.emailLabel[lang]}
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--accent-brass-strong)]"
              >
                GitHub
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--accent-brass-strong)]"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT.cvPath}
                download={CONTACT.cvFileName}
                className="text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--accent-brass-strong)]"
              >
                CV
              </a>
            </div>
          </div>
        </footer>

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
