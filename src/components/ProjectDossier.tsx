import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Github, Lock } from 'lucide-react';
import { UI_COPY, type Lang, type ProjectEntry } from '../data/portfolio';

interface ProjectDossierProps {
  project: ProjectEntry;
  index: number;
  lang: Lang;
  onInspect: () => void;
}

export function ProjectDossier({ project, index, lang, onInspect }: ProjectDossierProps) {
  const isReversed = index % 2 === 1;
  const hasLiveDemo = Boolean(project.demoUrl);

  return (
    <article className="editorial-card p-5 min-[960px]:p-7">
      {/* Móvil (<860px): 1. Nombre → 2. Imagen/placa horizontal → 3. Descripción, stack y acciones.
          Desktop (>=860px): 2 columnas alternadas sin duplicar nodos en el DOM. */}
      <div className="grid grid-cols-1 gap-4 min-[860px]:grid-cols-2 min-[860px]:grid-rows-[auto_1fr] min-[860px]:gap-x-9 min-[860px]:gap-y-3">
        {/* 1. Encabezado del proyecto */}
        <div
          className={`order-1 min-w-0 min-[860px]:order-none min-[860px]:row-start-1 ${
            isReversed ? 'min-[860px]:col-start-2' : 'min-[860px]:col-start-1'
          }`}
        >
          <div className="flex items-baseline gap-2.5">
            <span
              className="select-none font-bold tabular-nums text-[var(--ink-muted)]"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2.4vw, 1.55rem)' }}
              aria-hidden="true"
            >
              {project.number}
            </span>
            <h3 className="m-0 min-w-0 flex-1">
              <button
                type="button"
                onClick={onInspect}
                className="inline cursor-pointer border-0 bg-transparent p-0 text-left font-bold leading-tight text-[var(--ink-primary)] decoration-[var(--accent-brass)] decoration-2 underline-offset-4 hover:underline"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
                }}
              >
                {project.title[lang]}
              </button>
            </h3>
          </div>
        </div>

        {/* 2. Captura desktop horizontal con scroll al final en hover (o placa técnica) */}
        <button
          type="button"
          onClick={onInspect}
          aria-label={`${UI_COPY.projects.inspectCta[lang]}: ${project.title[lang]}`}
          style={
            project.previewImage && project.previewMode !== 'cover'
              ? ({
                  '--preview-scroll-duration': `${project.previewScrollSeconds ?? 5.2}s`,
                } as CSSProperties)
              : undefined
          }
          className={`spec-plate ${
            project.previewImage
              ? project.previewMode === 'cover'
                ? 'spec-plate-media spec-plate-media-wide'
                : 'spec-plate-media'
              : ''
          } group order-2 block cursor-pointer p-0 text-left min-[860px]:order-none min-[860px]:row-span-2 min-[860px]:row-start-1 min-[860px]:self-center ${
            isReversed ? 'min-[860px]:col-start-1' : 'min-[860px]:col-start-2'
          }`}
        >
          {project.previewImage ? (
            <img
              src={project.previewImage}
              alt={project.previewAlt ? project.previewAlt[lang] : project.title[lang]}
              className={
                project.previewMode === 'cover'
                  ? 'h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]'
                  : 'preview-scroll-img'
              }
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4 min-[960px]:p-5">
              {/* Barra superior de ficha técnica */}
              <div
                className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b pb-2.5"
                style={{ borderColor: 'var(--border-rule)' }}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent-brass)' }}
                    aria-hidden="true"
                  />
                  <span className="break-all font-mono text-xs font-medium text-[var(--ink-primary)]">
                    {project.specPlate.headerLabel}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--accent-brass-strong)]">
                  {project.specPlate.statusBadge[lang]}
                </span>
              </div>

              {/* Filas de especificación real verificable */}
              <dl className="my-auto grid gap-2 py-3 min-[860px]:gap-1.5 min-[860px]:py-2.5">
                {project.specPlate.rows.map((row, rowIdx) => (
                  <div
                    key={rowIdx}
                    className="grid grid-cols-1 gap-0.5 border-b pb-2 last:border-b-0 last:pb-0 min-[460px]:grid-cols-[minmax(5.5rem,auto)_1fr] min-[460px]:items-baseline min-[460px]:gap-x-3 min-[860px]:pb-1.5"
                    style={{ borderColor: 'var(--border-rule)' }}
                  >
                    <dt className="text-[11px] font-semibold text-[var(--ink-muted)]">
                      {row.label[lang]}
                    </dt>
                    <dd className="m-0 font-mono text-xs font-medium leading-snug tabular-nums text-[var(--ink-primary)] min-[460px]:text-right">
                      {row.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Cadena de flujo de arquitectura */}
              <div
                className="flex items-center justify-between gap-2 border-t pt-2.5"
                style={{ borderColor: 'var(--border-rule)' }}
              >
                <span className="font-mono text-[11px] leading-snug text-[var(--ink-secondary)]">
                  {project.specPlate.flow[lang]}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-brass-strong)] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
        </button>

        {/* 3. Descripción breve, stack y acciones */}
        <div
          className={`order-3 min-w-0 min-[860px]:order-none min-[860px]:row-start-2 ${
            isReversed ? 'min-[860px]:col-start-2' : 'min-[860px]:col-start-1'
          }`}
        >
          <p className="m-0 max-w-[56ch] text-sm leading-relaxed text-[var(--ink-secondary)] min-[960px]:text-[0.96rem]">
            {project.summary[lang]}
          </p>

          {/* Píldoras sobrias del stack principal */}
          <ul className="mt-4 mb-0 flex list-none flex-wrap gap-1.5 p-0">
            {project.stackPills.map((tech) => (
              <li key={tech} className="stack-chip">
                {tech}
              </li>
            ))}
          </ul>

          {/* Acciones directas verificadas + modal opcional de arquitectura */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {hasLiveDemo && project.demoUrl && (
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
                  hasLiveDemo ? 'btn-painterly-secondary' : 'btn-painterly-primary'
                } px-4 py-2 text-sm no-underline`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.projects.openRepo[lang]}</span>
                {!hasLiveDemo && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              </a>
            )}

            <button
              type="button"
              onClick={onInspect}
              className="group/inspect inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-rule)] hover:text-[var(--accent-brass-strong)]"
            >
              <span>{UI_COPY.projects.inspectCta[lang]}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/inspect:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            {project.repoPrivate && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{UI_COPY.projects.privateRepo[lang]}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
