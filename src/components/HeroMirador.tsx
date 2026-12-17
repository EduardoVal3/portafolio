import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const navItems = [
    { href: '#capacidades', label: UI_COPY.nav.about[lang] },
    { href: '#sistemas', label: UI_COPY.nav.projects[lang] },
    { href: '#formacion', label: UI_COPY.nav.education[lang] },
    { href: '#contacto', label: UI_COPY.nav.contact[lang] },
  ];

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const mq = window.matchMedia('(min-width: 960px)');
    const handleMedia = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', handleMedia);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleMedia);
    };
  }, [menuOpen]);

  const handleCloseMenu = () => {
    setMenuOpen(false);
    menuBtnRef.current?.focus();
  };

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

        {/* Navegación completa en escritorio (>=960px) */}
        <div className="mirador-nav-links hidden items-center min-[960px]:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[var(--topbar-ink)] no-underline decoration-[var(--accent-brass)] decoration-2 underline-offset-4 transition-opacity hover:underline hover:opacity-90"
            >
              {item.label}
            </a>
          ))}
          <a
            href={CONTACT.cvPath}
            download={CONTACT.cvFileName}
            className="text-[var(--topbar-ink)] no-underline decoration-[var(--accent-brass)] decoration-2 underline-offset-4 transition-opacity hover:underline hover:opacity-90"
          >
            {UI_COPY.nav.cv[lang]}
          </a>

          <span className="h-4 w-px bg-white/20" aria-hidden="true" />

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

        {/* Controles compactos en móvil (<960px): solo cambio de tema + botón de menú */}
        <div className="flex items-center gap-2 min-[960px]:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDusk ? UI_COPY.nav.themeToDay[lang] : UI_COPY.nav.themeToDusk[lang]}
            aria-pressed={isDusk}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/25 px-2.5 text-[var(--topbar-ink)] transition-colors hover:border-[var(--accent-brass)]"
          >
            <Sun
              className={`h-3.5 w-3.5 transition-opacity ${isDusk ? 'opacity-45' : 'text-[#f2cc7e] opacity-100'}`}
              aria-hidden="true"
            />
            <Moon
              className={`h-3.5 w-3.5 transition-opacity ${isDusk ? 'text-[#f0bc70] opacity-100' : 'opacity-50'}`}
              aria-hidden="true"
            />
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={UI_COPY.nav.openMenu[lang]}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-black/25 text-[var(--topbar-ink)] transition-colors hover:border-[var(--accent-brass)]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Sidebar derecho móvil con enlaces a cada sección y cambio de idioma abajo */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 min-[960px]:hidden">
            <motion.div
              key="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleCloseMenu}
              className="fixed inset-0 backdrop-blur-[2px]"
              style={{ backgroundColor: 'var(--modal-backdrop)' }}
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={UI_COPY.nav.menuLabel[lang]}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 flex h-dvh w-[min(78vw,300px)] flex-col border-l shadow-2xl"
              style={{
                backgroundColor: 'var(--surface-plate)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            >
              {/* Cabecera del drawer */}
              <div
                className="flex items-center justify-between border-b px-5"
                style={{
                  height: 'var(--topbar-h)',
                  borderColor: 'var(--border-rule)',
                }}
              >
                <span className="text-xs font-semibold tracking-[0.09em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.nav.menuLabel[lang]}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={handleCloseMenu}
                  aria-label={UI_COPY.nav.closeMenu[lang]}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-rule)] bg-[var(--surface-ground)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-brass)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Enlaces de secciones */}
              <div className="flex flex-1 flex-col overflow-y-auto px-4 py-5">
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-[46px] items-center rounded-lg px-3 text-lg font-medium text-[var(--ink-primary)] no-underline transition-colors hover:bg-[var(--surface-ground)] hover:text-[var(--accent-brass-strong)]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div
                  className="mt-4 border-t pt-4"
                  style={{ borderColor: 'var(--border-rule)' }}
                >
                  <a
                    href={CONTACT.cvPath}
                    download={CONTACT.cvFileName}
                    onClick={() => setMenuOpen(false)}
                    className="btn-painterly-secondary w-full justify-center px-4 py-2.5 text-sm no-underline"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{UI_COPY.nav.downloadCv[lang]}</span>
                  </a>
                </div>
              </div>

              {/* Cambio de idioma fijado en la parte inferior */}
              <div
                className="flex items-center justify-between border-t px-5 py-4"
                style={{ borderColor: 'var(--border-rule)' }}
              >
                <span className="text-xs font-semibold tracking-[0.07em] uppercase text-[var(--ink-muted)]">
                  {UI_COPY.nav.languageLabel[lang]}
                </span>
                <div
                  className="inline-flex rounded-lg border p-0.5"
                  style={{
                    borderColor: 'var(--border-rule)',
                    backgroundColor: 'var(--surface-ground)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (lang !== 'es') onToggleLang();
                    }}
                    aria-pressed={lang === 'es'}
                    className={`cursor-pointer rounded-md border-0 px-3 py-1.5 text-xs font-semibold transition-colors ${
                      lang === 'es'
                        ? 'bg-[var(--tag-active-bg)] text-[var(--tag-active-ink)]'
                        : 'bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    ES
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (lang !== 'en') onToggleLang();
                    }}
                    aria-pressed={lang === 'en'}
                    className={`cursor-pointer rounded-md border-0 px-3 py-1.5 text-xs font-semibold transition-colors ${
                      lang === 'en'
                        ? 'bg-[var(--tag-active-bg)] text-[var(--tag-active-ink)]'
                        : 'bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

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
