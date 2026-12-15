import { Moon, Sun } from 'lucide-react';
import { CONTACT, UI_COPY, type Lang, type Theme } from '../data/portfolio';
import { LivingHeroStage } from './LivingHeroStage';

interface HeroMiradorProps {
  lang: Lang;
  theme: Theme;
  reducedMotion: boolean;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export function HeroMirador({
  lang,
  theme,
  reducedMotion,
  onToggleTheme,
  onToggleLang,
}: HeroMiradorProps) {
  const isDusk = theme === 'dusk';

  const heroAlt =
    lang === 'es'
      ? 'Paisaje de altura al óleo con rama de cerezo, mar de nubes y mirador con portátil, café y farol'
      : 'Plein-air oil painting of highland mountains, sea of clouds, cherry branch, and lookout laptop vignette';

  return (
    <>
      {/* Barra superior fija presente en todo momento del scroll */}
      <nav
        aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
        className="mirador-topbar flex items-center justify-between px-[clamp(0.85rem,3.4vw,2.75rem)]"
      >
        <a
          href="#inicio"
          className="mirador-nav-brand font-sans font-medium tracking-[0.06em] uppercase text-[var(--topbar-ink)] no-underline hover:opacity-90"
        >
          {CONTACT.brand}
        </a>

        <div className="mirador-nav-links flex items-center">
          <a
            href="#sistemas"
            className="text-[var(--topbar-ink)] no-underline transition-opacity hover:opacity-80"
          >
            {UI_COPY.nav.systems[lang]}
          </a>
          <a
            href="#capacidades"
            className="hidden text-[var(--topbar-ink)] no-underline transition-opacity hover:opacity-80 min-[960px]:inline"
          >
            {UI_COPY.nav.capabilities[lang]}
          </a>
          <a
            href="#contacto"
            className="hidden text-[var(--topbar-ink)] no-underline transition-opacity hover:opacity-80 min-[960px]:inline"
          >
            {UI_COPY.nav.contact[lang]}
          </a>
          <a
            href={CONTACT.cvPath}
            download={CONTACT.cvFileName}
            className="text-[var(--topbar-ink)] no-underline transition-opacity hover:opacity-80"
          >
            {UI_COPY.nav.cv[lang]}
          </a>

          {/* Interruptor Día / Atardecer */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDusk ? UI_COPY.nav.themeToDay[lang] : UI_COPY.nav.themeToDusk[lang]}
            aria-pressed={isDusk}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-2.5 py-1 text-[var(--topbar-ink)] transition-colors hover:border-[var(--accent-brass)]"
          >
            <Sun
              className={`mirador-nav-icon transition-opacity ${isDusk ? 'opacity-45' : 'text-[#f2cc7e] opacity-100'}`}
              aria-hidden="true"
            />
            <Moon
              className={`mirador-nav-icon transition-opacity ${isDusk ? 'text-[#f0bc70] opacity-100' : 'opacity-50'}`}
              aria-hidden="true"
            />
          </button>

          {/* Selector bilingüe ES / EN */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={UI_COPY.nav.switchLang[lang]}
            className="inline-flex cursor-pointer items-center gap-1 font-medium tracking-[0.04em] text-[var(--topbar-muted)] transition-colors hover:text-[var(--topbar-ink)]"
          >
            <span className={lang === 'es' ? 'font-semibold text-[var(--topbar-ink)]' : ''}>ES</span>
            <span aria-hidden="true">/</span>
            <span className={lang === 'en' ? 'font-semibold text-[var(--topbar-ink)]' : ''}>EN</span>
          </button>
        </div>
      </nav>

      <header className="mirador-header-spacer relative z-10 w-full">
        {/* Escenario WebGL2 + Canvas vivo con disolución alpha real sobre el lienzo unificado de la página */}
        <div id="inicio" className="mirador-stage">
          <LivingHeroStage theme={theme} reducedMotion={reducedMotion} altText={heroAlt} />

          {/* Tipografía escultórica y acciones primarias sobre el cielo despejado */}
          <div className="pointer-events-none relative z-20 h-full w-full">
            <div className="pointer-events-auto absolute left-[4.4%] top-[11.6%] max-w-[74%] min-[960px]:left-[clamp(2.5rem,6vw,5.75rem)] min-[960px]:top-[16.5%] min-[960px]:max-w-[46%]">
              <h1 className="mirador-headline m-0">
                Eduardo
                <br />
                Valenzuela
              </h1>

              <p className="mirador-subtitle mt-[clamp(0.6rem,2.6vw,1.3rem)] mb-0 min-[960px]:mt-5">
                {UI_COPY.hero.subtitleLine1[lang]}
                <br />
                {UI_COPY.hero.subtitleLine2[lang]}
              </p>

              <div className="mirador-cta-row mt-[clamp(0.85rem,3.6vw,2.05rem)] flex flex-wrap items-center min-[960px]:mt-8">
                <a
                  id="hero-primary-cta"
                  href={CONTACT.cvPath}
                  download={CONTACT.cvFileName}
                  className="btn-painterly-primary mirador-cta-btn no-underline"
                >
                  {UI_COPY.hero.downloadCv[lang]}
                </a>
                <a
                  href="#sistemas"
                  className="btn-painterly-secondary mirador-cta-btn no-underline"
                >
                  {UI_COPY.hero.exploreSystems[lang]}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
