import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import {
  LAYER_LABELS,
  UI_COPY,
  type Lang,
  type LayerKey,
  type ProjectEntry,
} from '../data/portfolio';

interface ProjectDossierProps {
  project: ProjectEntry;
  lang: Lang;
  activeLayer: LayerKey | null;
  onInspect: () => void;
  onSelectLayer: (layer: LayerKey) => void;
}

export function ProjectDossier({
  project,
  lang,
  activeLayer,
  onInspect,
  onSelectLayer,
}: ProjectDossierProps) {
  return (
    <article className="atelier-panel atelier-panel-interactive p-5 min-[960px]:p-7">
      <div className="relative z-10 grid items-center gap-6 min-[860px]:grid-cols-[1.12fr_1fr] min-[860px]:gap-8">
        {/* Columna de contenido técnico */}
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <span className="folio-project-number select-none" aria-hidden="true">
              {project.number}
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="m-0">
                <button
                  type="button"
                  onClick={onInspect}
                  className="folio-project-title cursor-pointer border-0 bg-transparent p-0 text-left transition-opacity hover:opacity-80"
                >
                  {project.title[lang]}
                </button>
              </h2>
            </div>
          </div>

          <p className="mt-2.5 mb-0 text-xs font-semibold tracking-[0.07em] uppercase text-[var(--accent-brass-strong)]">
            {project.status[lang]}
          </p>

          <p className="folio-project-stack mt-2 mb-0 font-medium text-[var(--ink-primary)]">
            {project.stackLine}
          </p>

          <p className="mt-3 mb-0 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)] min-[960px]:text-base">
            {project.summary[lang]}
          </p>

          {/* Etiquetas artesanales de capa estilo sello */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {project.layers.map((layer) => {
              const isSelected = activeLayer === layer;
              return (
                <button
                  key={layer}
                  type="button"
                  data-active={isSelected}
                  onClick={() => onSelectLayer(layer)}
                  aria-pressed={isSelected}
                  className="stamp-tag folio-stamp-tag"
                >
                  {LAYER_LABELS[layer][lang]}
                </button>
              );
            })}
          </div>

          {/* Acción que abre el modal técnico sin desplazar el contenido */}
          <div className="mt-5">
            <button
              type="button"
              onClick={onInspect}
              className="btn-painterly-secondary group px-4 py-2.5 text-sm min-[960px]:text-[0.95rem]"
            >
              <span>{UI_COPY.projects.inspectCta[lang]}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Columna de imagen / captura de la landing del sistema */}
        <button
          type="button"
          onClick={onInspect}
          aria-label={`${UI_COPY.projects.inspectCta[lang]}: ${project.title[lang]}`}
          className="atelier-preview-frame group block w-full cursor-pointer p-0 text-left transition-transform duration-300 hover:scale-[1.01]"
        >
          {project.previewImage ? (
            <img
              src={project.previewImage}
              alt={project.previewAlt ? project.previewAlt[lang] : project.title[lang]}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-4 min-[960px]:p-5">
              {/* Retícula pictórica interior de lámina de taller */}
              <div
                className="pointer-events-none absolute inset-2.5 rounded border border-dashed"
                style={{ borderColor: 'var(--border-strong)', opacity: 0.55 }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="stamp-tag pointer-events-none px-2 py-0.5 text-[11px] tracking-[0.05em] uppercase">
                  {UI_COPY.projects.previewReadyBadge[lang]}
                </span>
                <span
                  className="font-mono text-xs font-semibold opacity-70"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {project.number} · 16:10
                </span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center justify-center py-3 text-center">
                <div
                  className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--accent-brass)',
                    color: 'var(--accent-brass-strong)',
                  }}
                >
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p
                  className="m-0 text-base font-bold min-[960px]:text-lg"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-primary)' }}
                >
                  {project.title[lang]}
                </p>
                <p className="mt-1 mb-0 max-w-[26ch] text-xs leading-snug text-[var(--ink-muted)]">
                  {UI_COPY.projects.previewReadyHint[lang]}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                <span className="truncate">{project.layers.join(' · ')}</span>
                <span className="font-medium text-[var(--accent-brass-strong)] group-hover:underline">
                  {UI_COPY.projects.inspectCta[lang]} →
                </span>
              </div>
            </div>
          )}
        </button>
      </div>
    </article>
  );
}
