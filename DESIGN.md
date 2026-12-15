---
name: Eduardo Valenzuela — Mirador Continuo
description: Plein-air highland oil-painting portfolio with Day/Dusk atmospheric crossfade and primed-linen engineering folio.
colors:
  mineral-linen: "#efe8dc"
  linen-elevated: "#f6f1e6"
  linen-card: "#e7dfd0"
  mountain-slate: "#263544"
  topbar-slate: "#2d3c4a"
  weathered-brass: "#b38f54"
  brass-deep: "#8f6a30"
  ink-charcoal: "#14171a"
  ink-slate-muted: "#58616a"
  twilight-midnight: "#161b24"
  twilight-elevated: "#1e2736"
  lantern-amber: "#e8a855"
  parchment-ivory: "#f4efe6"
typography:
  display:
    fontFamily: "Dai Banna SIL, Georgia, serif"
    fontSize: "5.35rem"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Dai Banna SIL, Georgia, serif"
    fontSize: "2.05rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  project-title:
    fontFamily: "Dai Banna SIL, Georgia, serif"
    fontSize: "2.65rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.08em"
rounded:
  stamp: "4px"
  control: "8px"
  panel: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.mountain-slate}"
    textColor: "{colors.parchment-ivory}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "52px"
  button-primary-dusk:
    backgroundColor: "{colors.twilight-elevated}"
    textColor: "{colors.lantern-amber}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "52px"
  button-secondary:
    backgroundColor: "{colors.linen-elevated}"
    textColor: "{colors.mountain-slate}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
    height: "52px"
  stamp-tag:
    backgroundColor: "{colors.linen-card}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.stamp}"
    padding: "4px 12px"
  stamp-tag-active:
    backgroundColor: "{colors.mountain-slate}"
    textColor: "{colors.parchment-ivory}"
    rounded: "{rounded.stamp}"
    padding: "4px 12px"
  topbar:
    backgroundColor: "{colors.topbar-slate}"
    textColor: "{colors.parchment-ivory}"
    height: "60px"
---

# Design System: Eduardo Valenzuela — Mirador Continuo

## Overview

**Creative North Star: "The Highland Lookout Folio"**

This system joins the expansive calm of a plein-air highland oil painting with the structural honesty of an engineering dossier. The opening panorama is never background decoration: it acts as a living architectural threshold that transitions smoothly between sunlit morning (`data-theme="day"`) and golden-hour twilight (`data-theme="dusk"`), melting through an organic oil-brushstroke horizon directly into a warm primed-linen folio of inspectable systems.

Every interface element rejects both generic dark-neon developer templates and cliché pastel aesthetics. Cherry blossoms remain grounded through gnarled dark bark, deep mountain-slate typography, weathered brass hairlines, and crisp architectural cadence. Custom 2.5D motion (gentle depth parallax, drifting painted petals, subtle laptop code pulse, and warm dusk lantern breathing) runs in a lightweight Canvas 2D layer and halts cleanly under `prefers-reduced-motion`.

**Key Characteristics:**
- Dual-atmosphere visual world (Day sunlit highlands ↔ Dusk twilight sunset) backed by pixel-aligned 2K `gflow image` plates for both mobile (`3:4`) and desktop (`16:9`).
- Warm primed mineral-linen ground with subtle tileable canvas tooth in Day mode, shifting to deep twilight mountain-slate with lantern-amber highlights in Dusk mode.
- Sculptural serif headlines (`Dai Banna SIL`) paired with crisp neutral humanist sans (`Hanken Grotesk`), both self-hosted locally as `.woff2` files.
- Painterly-harmonized controls (brass-trimmed slate buttons, gesso-linen secondary actions, and hand-stamped cotton-paper layer tags) maintaining strict WCAG readability.

## Colors

A natural plein-air pigment palette anchored in deep mountain slate and warm mineral linen by day, shifting into twilight midnight indigo and glowing lantern amber at dusk.

### Primary
- **Mountain Slate** (`#263544`): Primary action surfaces, sculptural Day hero headlines, and active layer stamp fills.
- **Topbar Slate** (`#2e3d4b`): Sticky upper navigation bar in Day mode, framing the cerulean sky cleanly.
- **Weathered Brass** (`#b38f54` / deep `#9c763a`): Precision hairline button trims, focus rings, and quiet architectural accents in Day mode.

### Secondary (Dusk Atmosphere)
- **Twilight Midnight** (`#141d29`): Primary folio ground in Dusk mode, matching the dark brushstroke transition of the sunset plates.
- **Twilight Elevated** (`#202d3f`): Inspectable project dossiers, capability plates, and primary Dusk button surfaces.
- **Lantern Amber** (`#e8a855`): Warm illuminated highlights, Dusk button borders, active stamp chips, and architecture-inspection links.

### Neutral
- **Mineral Linen** (`#f3efe6`): Primary Day folio surface, subtly overlaid with the seamless `linen-texture.png` plate.
- **Linen Elevated** (`#f8f5ee`): Expanded architecture dossiers, education panels, and secondary button grounds.
- **Linen Card** (`#ebe5d8`): Artisan paper-stamp layer chip fill in Day mode.
- **Ink Charcoal** (`#14171a`): High-contrast primary body and project heading ink in Day mode.
- **Parchment Ivory** (`#f4efe6`): High-contrast hero display text and folio ink in Dusk mode.
- **Ink Slate Muted** (`#5a636c`): Sequential project numerals (`01`–`04`) and secondary metadata.

### Named Rules
**The Brushstroke Seam Rule.** The oil-painted hero plate must always dissolve via `.mirador-bottom-fade` into the exact pixel-sampled hex value of `--surface-ground` (`#efe8dc` in Day, `#161b24` in Dusk) with zero visible horizontal cut between hero and folio.

**The Pigmented Contrast Rule.** Never tint secondary text with raw neutral gray on colored or twilight surfaces; derive secondary inks from mountain-slate in Day (`#3b4249`) and cooled twilight parchment in Dusk (`#cfd8e3`) to sustain ≥4.5:1 contrast.

## Typography

**Display Font:** `Dai Banna SIL, Georgia, serif` (weights `400`, `700`, self-hosted in `src/fonts/`). Chosen directly by pixel fingerprint metrics against the approved comp (`capHeight 74.4px`), bringing sculptural authority without feeling ornamental.

**Body & UI Font:** `Hanken Grotesk, system-ui, sans-serif` (variable weights `300–800`, self-hosted in `src/fonts/`). Crisp, calm technical legibility across dense stack summaries, bilingual toggles, and expandable architecture grids.

### Hierarchy
- **Display** (`Dai Banna SIL`, 700, `clamp(3.1rem, 14.2vw, 6.82rem)` mobile / `clamp(3.75rem, 5.4vw, 5.35rem)` desktop, line-height `0.87–0.92`, tracking `-0.02em`): Hero name `Eduardo Valenzuela`.
- **Subtitle** (`Dai Banna SIL`, 400, `clamp(1.26rem, 5.45vw, 2.62rem)` mobile / `clamp(1.45rem, 2.15vw, 2.05rem)` desktop, line-height `1.16–1.2`): Core positioning line beneath the hero name.
- **Project Title** (`Dai Banna SIL`, 700, `clamp(1.85rem, 7.65vw, 3.68rem)` mobile / `clamp(2rem, 2.8vw, 2.65rem)` desktop, line-height `1.02`, continuous bottom border): Indexed project entries (`01`–`04`) using tabular numerals.
- **Body** (`Hanken Grotesk`, 400, `1rem`, line-height `1.62`, max measure `68ch`): Architecture descriptions, project summaries, and education notes.
- **Label** (`Hanken Grotesk`, 600, `0.75rem`, uppercase, tracking `0.08em`): Section metadata, filter captions, and layer headings.

## Layout

Mobile-first continuous vertical folio scaling fluidly from `390px` phones through `768px` portrait tablets to bespoke `>= 960px` desktop viewports (`1280px–1600px+`).

- **Hero Stage:** `aspect-ratio: 768 / 998` below `960px` (paired with 2K portrait Day/Dusk plates); `aspect-ratio: 16 / 9` (`min-height: 580px`, `max-height: 880px`) at `>= 960px` (paired with 2K widescreen Day/Dusk plates).
- **Folio Container:** Centered `max-width: 1024px` (`max-w-5xl`) with `4.6%` horizontal padding on mobile and `40px` (`px-10`) on desktop.
- **Section Rhythm:** Distinct hairline section borders (`--border-rule`) separating Systems, Capabilities by Layer (2-column grid at `>= 720px`), Education & Certifications (`1.2fr / 1fr` asymmetric grid at `>= 860px`), and Contact/CV close.

## Elevation & Depth

Tonal layering and subtle pigmented elevation rather than heavy drop shadows or frosted glass clutter.

**Shadow Vocabulary:**
- **Painterly Control Shadow (`--shadow-painterly`):** `0 6px 18px rgba(24, 36, 48, 0.18), 0 1px 2px rgba(24, 36, 48, 0.14)` in Day (`0 8px 24px rgba(5, 10, 18, 0.45)` in Dusk) — anchors floating hero buttons cleanly above the painted sky.
- **Dossier Card Shadow (`--shadow-card`):** `0 10px 28px rgba(32, 42, 54, 0.08)` in Day (`0 14px 36px rgba(4, 9, 16, 0.36)` in Dusk) — gently lifts expanded architecture panels and capability plates off the linen ground.

**The Calm Canvas Rule.** Motion and depth parallax stay bounded (`scale(1.015)`, subtle mouse/scroll offset) and disable completely when `prefers-reduced-motion: reduce` is active.

## Shapes

Restrained rectilinear architectural geometry softened just enough to converse with the oil painting.

- **Buttons (`8px` radius):** Crisp `1.5px` brass or slate hairline borders with a subtle inner top highlight (`inset 0 1px 0`) evoking painted enamel and gesso surfaces.
- **Artisan Layer Stamps (`3px 5px 3px 4px` asymmetric subtle radius):** Tactile cotton-paper stamp chips with `1.5px` warm umber border and soft inner bevel.
- **Dossiers & Panels (`8px–12px` radius):** Clean `1px` structural hairline borders (`--border-rule`), never nested cards or harsh neobrutalist shadows.
- **Theme Switch (`999px` pill):** Compact translucent slate pill housing crisp `Sun` and `Moon` line icons.

## Components

- **Fixed Slate Topbar (`.mirador-topbar`):** Always-visible fixed navigation bar (`60px` desktop, `clamp(46px, 8.07vw, 62px)` mobile) with primed-slate canvas grain, fine weathered-brass bottom edge, brand wordmark, section anchors, CV download, Day/Dusk toggle, and ES/EN switch.
- **Hero Mirador & Atmospheric Canvas:** Crossfading 2K Day/Dusk oil plates (`700ms ease-out`) with a soft `18%` bottom atmospheric dissolve (`.mirador-bottom-fade`) and lightweight `<canvas>` animating drifting cherry petals, subtle laptop screen code lines, and dusk lantern/beacon glow.
- **Atelier Textured Panel (`.atelier-panel`):** Double-framed primed-canvas surface overlaying `linen-texture.png` + fine SVG oil-canvas grain with an inset brass hairline frame, used consistently across project cards, capability plates, education, contact, and the architecture modal.
- **Project Preview Frame (`.atelier-preview-frame`):** Dedicated `16:10` painterly-framed image slot on every project card (and inside the modal) ready for real landing screenshots via `previewImage`, showing a textured atelier placeholder until populated.
- **Architecture Modal (`ArchitectureModal`):** Centered, responsive, keyboard-accessible (`Escape`, scroll-lock, backdrop close) atelier modal presenting the full layer-by-layer technical breakdown and decisions without shifting page layout.
- **Primary & Secondary Painterly Buttons (`.btn-painterly-primary` / `.btn-painterly-secondary`):** Canvas-textured slate+brass and gesso-linen controls with tactile hover lift and brass focus rings.
- **Artisan Stamp Layer Tag (`.stamp-tag`):** Cotton-paper textured interactive filter chip (`UI`, `API`, `Datos`, `Cloud`) toggling active dark-slate (Day) or lantern-amber (Dusk) fill.

## Do's and Don'ts

### Do:
- **Do** keep every shipping raster inside `assets/plates/` generated via `gflow image` with embedded prompt provenance (`impeccable embed-prompt`).
- **Do** preserve both `data-theme="day"` and `data-theme="dusk"` contrast tokens and bilingual `es`/`en` parity when adding new projects to `src/data/portfolio.ts`.
- **Do** self-host fonts locally in `src/fonts/` and honor `prefers-reduced-motion: reduce` across both CSS transitions and `AtmosphericCanvas`.
- **Do** open full technical breakdowns inside the responsive `ArchitectureModal` without shifting underlying page scroll or card positions.

### Don't:
- **Don't** add pixel-art aesthetics, neon glows, cartoon mascots, personal headshot portraits, or public personal phone numbers.
- **Don't** use skill-percentage progress bars, invented live demo URLs, or unverified metrics.
- **Don't** place eyebrows/kickers above headings or hard horizontal dividers across the hero-to-folio brushstroke transition.
