import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Layers, Lock, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY, type Lang, type ProjectEntry } from '../data/portfolio';

interface ArchitectureModalProps {
  project: ProjectEntry | null;
  lang: Lang;
  onClose: () => void;
}

export function ArchitectureModal({ project, lang, onClose }: ArchitectureModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="architecture-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm sm:p-6"
          style={{
            backgroundColor: 'var(--modal-backdrop)',
            paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
            paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-card flex max-h-[82dvh] w-full max-w-3xl flex-col overflow-hidden sm:max-h-[88dvh]"
            style={{ transform: 'none' }}
          >
            {/* Cabecera fija */}
            <div
              className="flex shrink-0 items-start justify-between gap-3 border-b px-4 py-3.5 sm:px-7 sm:py-5"
              style={{ borderColor: 'var(--border-rule)' }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span
                    className="font-bold tabular-nums text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}
                  >
                    {project.number}
                  </span>
                  <h2
                    id="modal-project-title"
                    className="m-0 text-2xl font-bold leading-tight text-[var(--ink-primary)] sm:text-3xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.title[lang]}
                  </h2>
                </div>
                <p className="mt-1 mb-0 text-sm font-medium text-[var(--accent-brass-strong)]">
                  {project.subtitle[lang]}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.projects.closeModalLabel[lang]}
                className="btn-painterly-secondary h-10 w-10 shrink-0 rounded-lg p-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Contenido desplazable */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-7 sm:py-6">
              {project.previewImage && (
                <div
                  className={`spec-plate spec-plate-media ${
                    project.previewMode === 'cover' ? 'spec-plate-media-wide' : ''
                  } mb-4 w-full sm:mb-5`}
                  style={
                    project.previewMode !== 'cover'
                      ? ({
                          '--preview-scroll-duration': `${project.previewScrollSeconds ?? 5.2}s`,
                        } as CSSProperties)
                      : undefined
                  }
                >
                  <img
                    src={project.previewImage}
                    alt={project.previewAlt ? project.previewAlt[lang] : project.title[lang]}
                    className={
                      project.previewMode === 'cover'
                        ? 'h-full w-full object-cover object-center'
                        : 'preview-scroll-img'
                    }
                  />
                </div>
              )}

              {/* Problema que resuelve */}
              <div>
                <h3 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.projects.problemTitle[lang]}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.95rem]">
                  {project.problem[lang]}
                </p>
              </div>

              {/* Arquitectura por capas */}
              <div className="mt-6">
                <h3 className="m-0 flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  <Layers
                    className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]"
                    aria-hidden="true"
                  />
                  {UI_COPY.projects.architectureTitle[lang]}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((node, idx) => (
                    <div
                      key={`${node.layer}-${idx}`}
                      className="rounded-lg border p-3.5"
                      style={{
                        backgroundColor: 'var(--surface-ground)',
                        borderColor: 'var(--border-rule)',
                      }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[var(--ink-primary)]">
                          {node.label[lang]}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[var(--accent-brass-strong)]">
                          {node.tech}
                        </span>
                      </div>
                      <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {node.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decisiones técnicas clave */}
              <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border-rule)' }}>
                <h3 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.projects.decisionsTitle[lang]}
                </h3>
                <ul className="mt-2.5 mb-0 space-y-2 pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.decisions.map((item, idx) => (
                    <li key={idx}>{item[lang]}</li>
                  ))}
                </ul>
              </div>

              {/* Resultado verificable */}
              <div className="mt-5 border-t pt-5" style={{ borderColor: 'var(--border-rule)' }}>
                <h3 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.projects.outcomesTitle[lang]}
                </h3>
                <ul className="mt-2.5 mb-0 list-none space-y-2 p-0 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.outcomes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-brass-strong)]"
                        aria-hidden="true"
                      />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack completo */}
              <div className="mt-5 border-t pt-4" style={{ borderColor: 'var(--border-rule)' }}>
                <h3 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.projects.stackTitle[lang]}
                </h3>
                <ul className="mt-2.5 mb-0 flex list-none flex-wrap gap-1.5 p-0">
                  {project.fullStack.map((tech) => (
                    <li key={tech} className="stack-chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pie del modal */}
            <div
              className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-t px-4 py-3 sm:px-7 sm:py-4"
              style={{ borderColor: 'var(--border-rule)' }}
            >
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-painterly-primary px-4 py-2 text-sm no-underline"
                  >
                    <span>{UI_COPY.projects.openDemo[lang]}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`${
                      project.demoUrl ? 'btn-painterly-secondary' : 'btn-painterly-primary'
                    } px-4 py-2 text-sm no-underline`}
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>{UI_COPY.projects.openRepo[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.repoPrivate && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-rule)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{UI_COPY.projects.privateRepo[lang]}</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-painterly-secondary px-4 py-2 text-sm"
              >
                {UI_COPY.projects.closeCta[lang]}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
