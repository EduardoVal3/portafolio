import { useEffect, useRef } from 'react';
import { ExternalLink, Image as ImageIcon, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CONTACT,
  LAYER_LABELS,
  UI_COPY,
  type Lang,
  type ProjectEntry,
} from '../data/portfolio';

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
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-sm sm:p-6"
          style={{ backgroundColor: 'var(--modal-backdrop)' }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="atelier-panel flex max-h-[90vh] w-full max-w-3xl flex-col"
          >
            {/* Cabecera fija del modal */}
            <div
              className="relative z-10 flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7 sm:py-5"
              style={{ borderColor: 'var(--border-rule)' }}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span
                    className="font-bold tabular-nums text-[var(--ink-muted)]"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}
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

            {/* Cuerpo desplazable del modal */}
            <div className="relative z-10 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Captura o marco de vista previa */}
              <div className="atelier-preview-frame mb-5 max-h-64 w-full">
                {project.previewImage ? (
                  <img
                    src={project.previewImage}
                    alt={project.previewAlt ? project.previewAlt[lang] : project.title[lang]}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center">
                    <ImageIcon
                      className="h-6 w-6 text-[var(--accent-brass-strong)]"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--ink-muted)]">
                      {UI_COPY.projects.previewReadyHint[lang]}
                    </span>
                  </div>
                )}
              </div>

              {/* Etiquetas de capa y resumen */}
              <div className="flex flex-wrap items-center gap-2">
                {project.layers.map((layer) => (
                  <span
                    key={layer}
                    className="stamp-tag pointer-events-none px-2.5 py-0.5 text-xs"
                  >
                    {LAYER_LABELS[layer][lang]}
                  </span>
                ))}
                <span className="ml-auto text-xs font-medium text-[var(--ink-muted)]">
                  {project.status[lang]}
                </span>
              </div>

              <p className="mt-4 mb-0 text-base leading-relaxed text-[var(--ink-secondary)]">
                {project.summary[lang]}
              </p>

              {/* Desglose técnico por capa */}
              <div className="mt-6">
                <h3 className="m-0 flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-brass-strong)]" aria-hidden="true" />
                  {UI_COPY.projects.architectureTitle[lang]}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {project.architecture.map((node, index) => (
                    <div key={`${node.layer}-${index}`} className="atelier-subplate p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--ink-primary)]">
                          {node.label[lang]}
                        </span>
                        <span className="text-xs font-medium text-[var(--accent-brass-strong)]">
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

              {/* Decisiones técnicas y alcance */}
              <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border-rule)' }}>
                <h3 className="m-0 text-xs font-semibold tracking-[0.08em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.projects.highlightsTitle[lang]}
                </h3>
                <ul className="mt-3 mb-0 space-y-2 pl-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>{item[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pie del modal con enlaces y cierre */}
            <div
              className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-7"
              style={{ borderColor: 'var(--border-rule)' }}
            >
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-painterly-primary px-4 py-2 text-sm no-underline"
                  >
                    <span>{UI_COPY.projects.openRepo[lang]}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-painterly-primary px-4 py-2 text-sm no-underline"
                  >
                    <span>{UI_COPY.projects.viewGithubProfile[lang]}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-painterly-secondary px-4 py-2 text-sm no-underline"
                  >
                    <span>{UI_COPY.projects.openDemo[lang]}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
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
