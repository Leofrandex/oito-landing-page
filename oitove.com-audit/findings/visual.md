# Visual & Mobile Responsiveness Audit — `https://oitove.com/` + `rediseno-v5`

## 1. Capture Summary & Runtime Notes
- **Live URL audited**: `https://oitove.com/`
- **Screenshots captured**:
  - `oitove.com-audit/screenshots/desktop-atf.png` (`1440x900`, Playwright MCP)
  - `oitove.com-audit/screenshots/mobile-atf.png` (`390x844`, Playwright MCP)
  - `oitove.com-audit/screenshots/oitove_com_desktop.png` (`1920x1080`, `capture_screenshot.py`; `--all` timed out waiting for `networkidle` on subsequent viewports—no Chromium sandbox warning was emitted in stderr/stdout).
- **Codebase inspected (read-only)**:
  - `src/app/page.tsx` (production home composition: `nav-4`, `hero-34-hilos`, `sp-9`, `show-1`, `how-8`, `news-3`, `faq-2`, `foot-8`)
  - `src/components/v2-lab/lab.module.css` + `LabNavigation.tsx`, `LabHero.tsx`, `LabSolutions.tsx`, `LabMethodology.tsx`, `LabNewsletter.tsx`, `LabFaq.tsx`, `LabFooter.tsx`, `LabSocialProof.tsx`
  - `src/app/links/links.module.css` + `LinksClient.tsx`

---

## 2. Live `https://oitove.com/` Above-the-Fold & DOM Findings

### Desktop (`1440x900`) & Mobile (`390x844`) Visual Evaluation
- **Above-the-fold completeness**: Both `1440x900` and `390x844` frame the entire hero stack above the fold: floating glass pill navbar, `oito` glowing wordmark, `LO HACE POR TI`, `Automatización con IA para negocios en Venezuela`, dynamic typing headline (`Hacemos tu seguimiento de leads |` / `tu prospección |`), 2-line value proposition, and primary mint CTA (`Hablemos por WhatsApp`, `288x52px`).
- **Overflow**: Zero horizontal overflow on both desktop (`scrollWidth: 1425`, `vw: 1440`) and mobile (`scrollWidth: 375`, `vw: 390`).
- **Contrast & Typography**: `DM Sans` (`16px` body), `Outfit` headings, and `Varela Round` wordmark render crisply. Light text (`#f4fcf9`) on `#002a2c` and dark `#001416` text on `#09bc8a` CTA (~8.8:1) provide strong legibility.
- **Semantic H1 CSS quirk**: The live `<h1>` wraps all 3 hero lines (`oito\nLO HACE POR TI\nAutomatización con IA...`) while computing to `16px` on the `<h1>` element itself (relying on child elements for visual scale).
- **Live Touch Targets (WCAG 2.2 AA `24x24` / Mobile `44x44px`)**:
  - **Under `24px` (WCAG 2.2 SC 2.5.8 risk)**: 3 footer links (`Inicio` `39x21px`, `Automatización & IA` `150x21px`, `info@oitove.com` `125x21px`) have `21px` height.
  - **Under `44px`**: Mobile hamburger button (`Abrir menú`) is `29x26px`; desktop top nav links (`Casos`, `Soluciones`, `Metodología`, `FAQ`) are `24px` tall; social buttons (`WhatsApp`, `Instagram`) are `42x42px`; drawer links on mobile are `36px` tall.

---

## 3. Pre-Deploy Audit of `rediseno-v5` (`src/components/v2-lab/` & `src/app/links/`)

### Critical Issues (Fix before deploy)
1. **`nav4FloatingDock` mobile width overflow & awkward `bottom: 84px` placement** (`src/components/v2-lab/lab.module.css:221-236, 258-261, 1210-1216`; `LabNavigation.tsx:46-85`):
   - `nav-4` renders **7** `.nav4DockItem` links (`5` section links + `oito recap` + `WhatsApp`). At `44px` width + `10px` gaps (×6 = `60px`) + `20px` horizontal padding + `2px` border, the dock totals **`390px`** (`388px` inner). On `375px` viewports (and `360px` Android), it overflows horizontally; on `390px` it touches both edges with `0px` margin.
   - `bottom: 84px` at `@media (max-width: 960px)` leaves a floating bar hovering mid-lower screen in production (it was sized to clear `/preview-v2`'s `.labDockFloating`, which doesn't exist on `/`).
   - `.nav4Tooltip` retains `left: 56px` on mobile instead of adapting to top-centered tooltips (or hiding on touch devices), causing overlap if focused/tapped.
2. **Missing brand logo above the fold on mobile (`nav4BrandCorner`)** (`lab.module.css:1217-1219`; `LabHero.tsx:379-382`):
   - `@media (max-width: 960px)` hides `.nav4BrandCorner` (`display: none`), and `hero-34-hilos` does not include the `oito` brand mark/wordmark in the hero copy (`Tu empresa opera con inteligencia real.`), leaving mobile visitors with no `oito` logo in the first screen.

### High-Priority Issues
3. **Un-hidden horizontal SVG connector in `how-8` on mobile** (`LabMethodology.tsx:147-172`; `lab.module.css:833, 1192`):
   - At `<=960px`, `.how8Wrap` stacks into `grid-template-columns: 1fr`, but the horizontal dashed `<svg>` connector (`top: 112px; left: 8%; width: 84%`) remains visible and cuts horizontally behind the first stacked card.
4. **Touch targets below `44x44px` / `24x24px` in `v2-lab`**:
   - `.show10IconBtn` (`lab.module.css:726-736`) is `34x34px` — used directly as interactive buttons in production `faq-2` (`LabFaq.tsx:134`), `how-1` carousel arrows (`LabMethodology.tsx:85, 88`), and `foot-8` social icons (`LabFooter.tsx:216`). Passes `24x24px`, fails `44x44px`.
   - Footer text links in `foot-8` (`LabFooter.tsx:232, 240, 258-259`) override `.navSecondaryLink` padding with `style={{ padding: 0 }}`, dropping link heights to ~`20-21px` (**below WCAG 2.2 AA `24px` minimum**).
   - `.navSecondaryLink` in `hero-34-hilos` (`LabHero.tsx:397`, `lab.module.css:202`) has `padding: 6px 8px` (~`33px` height, under `44px`).
5. **iOS Safari auto-zoom on `< 16px` form inputs**:
   - `.input`, `.select` in `src/app/links/links.module.css:132` (`font-size: 0.94rem` / `~15px`), `.newsInput` (`lab.module.css:1031`, `0.94rem`), and `.hero33Input` (`lab.module.css:444`, `0.94rem`) will trigger Safari iOS viewport zoom on focus. Set to `1rem` (`16px`).

### Medium-Priority Issues
6. **`news3Grid` mobile card alignment & pill input crowding** (`LabNewsletter.tsx:160, 191`; `lab.module.css:1007-1032, 1198`):
   - `.previewCard` uses inline `maxWidth: 420, marginLeft: 'auto'`, right-aligning the card on `468px–960px` single-column tablets instead of centering (`margin: 0 auto` or full width).
   - `.newsFormPill` on `360–375px` mobile squeezes `<input>` beside `"Suscribirme"`; wrapping or tightening button padding below `420px` avoids cramped typing.
7. **`show1Split` mobile interaction feedback** (`lab.module.css:779, 1191`; `LabSolutions.tsx:235`):
   - Collapses cleanly to `1fr` at `<=960px`, but tapping an item in the 4-button stack updates `.previewCard` below the stack without scrolling or inline expansion.
8. **`faq2Grid` pill wrapping & answer indentation on narrow mobile** (`lab.module.css:1048-1087, 1199`):
   - `.faqBubbleQ` uses `border-radius: 999px` which makes multi-line questions look tall/oval on `375px`; `.faqBubbleA` has `margin-left: 28px`, reducing mobile text width unnecessarily.
9. **`how1Slide` fixed width** (`lab.module.css:890`): `flex: 0 0 360px` overflows a `375px` screen inside `24px` container padding (`327px` available).
10. **`links.module.css` contrast & focus states**:
    - `.input::placeholder` (`rgba(234,255,246,0.36)`) and `.optional` (`0.45`) fall below WCAG AA `4.5:1` contrast on `#001416`/`#001a1c`.
    - `.linkCard`, `.submit`, and `.brandWordmark` lack explicit `:focus-visible` outlines.
    - `.brandWordmark` (`links.module.css:35-42`) is `32px` tall (`line-height: 1`, no padding), below the `44x44px` touch target guideline.
    - Footer bottom padding in `LabFooter.tsx:201` (`paddingBottom: 28px`) will be partially covered by the fixed mobile `.nav4FloatingDock` at the bottom of the page unless increased (`~96px` on mobile).
