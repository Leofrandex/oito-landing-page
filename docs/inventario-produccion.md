# Inventario: qué es producción y qué no (2026-12-09)

> Auditoría del repo en la rama `rediseno-v5` (commit `d667397`). Para saber qué es producción, se trazaron los imports desde cada ruta pública. Lo que ninguna ruta pública alcanza **no es producción**.
> Criterio: **producción = lo que un visitante de oitove.com puede cargar**. Lo demás es **laboratorio**, donde se probaron variantes visuales, o **v1 obsoleto**, que viene de versiones anteriores.

---

## 1. Producción (entra a oitove.com)

**Rutas públicas e indexables.** Son exactamente las que aparecen en el sitemap.
- `/`
- `/agentes-ia-whatsapp`
- `/automatizacion-procesos`
- `/desarrollo-web`
- `/blog`
- `/blog/[slug]` (6 artículos)

**Rutas públicas que no se indexan.**
- `/links`: `noindex, follow`
- `/api/newsletter`: es el endpoint del formulario, no una página.

**Código.** Son 50 archivos.
- `src/app/`: `layout`, `page`, `robots`, `sitemap`, `icon.png`, `opengraph-image.*`, `globals.css`, y las carpetas de las rutas de arriba.
- `src/components/v2-lab/`: hay que usar solo la **variante elegida** de cada componente:

  | Sección | Variante elegida |
  |---|---|
  | Navegación | `nav-4` |
  | Hero | `hero-34-hilos` |
  | Prueba social | `sp-9` |
  | Soluciones | `show-1` |
  | Metodología | `how-8` |
  | Newsletter | `news-3` |
  | FAQ | `faq-2` |
  | Footer | `foot-8` |

  También entran `RecapCover`, `LabLiveCounter`, `oitoV2Data.ts` y `lab.module.css`.
- `src/components/`: `service/`, `SiteChrome`, `HashScrollFix`, `Threads` y `WhatsAppIcon`.
- `src/content/blog/`
- `src/lib/`: `blog`, `blog-types`, `constants`, `motionFeatures` y `seo`.

**Assets de `public/`.**
- `llms.txt`
- `logo_oito.png`: lo usa el JSON-LD.
- `v2/*.jpg`

**Dependencias que usa producción.**
- `next`, `react`
- `framer-motion`, `ogl`
- `lucide-react`, `react-icons`, `clsx`
- `@vercel/analytics`, `@vercel/speed-insights`

---

## 2. Laboratorio (no debe llegar a producción)

| Qué | Estado hoy | Problema |
|---|---|---|
| `/preview-v2` y `/preview-v2/recap-cover` | Se sirve en producción con `noindex` | ❌ Se puede abrir en oitove.com |
| `public/oito-visual-resources.html` | Se sirve en `oitove.com/oito-visual-resources.html` | ❌ Es público y **no** tiene `noindex` |
| `/design-system` | Da 404 en producción | ✅ OK |
| `/comparativa-glass` | Da 404 en producción y es `noindex` | ✅ OK |
| `VariantSection`, `ui/GlassCard`, `ThreadExporterCanvas` | Solo los usa el laboratorio | Sobran fuera del lab |
| Variantes no elegidas dentro de los componentes de producción | Ver lista abajo | Se envían al navegador del visitante aunque no se vean |
| `LabAbout` (`about-6`) | Comentado en `page.tsx` hasta tener el material del equipo | Está aparcado, no se descarta |

**Variantes no elegidas que viven dentro de archivos de producción:**
- `hero-34`, `hero-33`, `hero-21`: ocupan la mayor parte de `LabHero.tsx`, que tiene 761 líneas.
- `nav-12`
- `sp-6`, `sp-2`
- `show-7`, `show-10`
- `how-5`, `how-1`
- `news-2`
- `faq-9`
- `foot-9`, `foot-14`
- `about-1`, `about-4`

Además, las clases CSS de esas variantes están en `lab.module.css`, que tiene 1286 líneas.

---

## 3. v1 obsoleto (ninguna ruta lo alcanza)

**Componentes de la landing v1.** Son 30 componentes en `src/components/`, cada uno con su `.module.css`:
- **Casos:** `AutomationCases`, `AutomationPillars`, `CaseDiagrams`, `CaseStudy`, `CasesShowcase`, `CasesSpotlight`, `FeaturedCases`
- **Página de desarrollo v1:** `DevBridge`, `DevCases`, `DevProcess`, `DevServices`, `DevTech`
- **Secciones del home v1:**
  - `BeforeAfter`, `BuiltWith`, `EasyStart`, `Faq`, `FinalCTA`
  - `Hero`, `HowWeWorkHome`, `LiveCounter`, `Methodology`, `RoiCalculator`
  - `ServiceHero`, `SocialProof`, `SolutionsGrid`, `TwoPillars`, `WhyOito`
- **Utilidades:** `TextType`, `ui/BorderGlow`, `ui/Reveal`, `ui/useCountUp`
- **Otros sueltos:** `lib/scrollUtils.ts` y `app/page.module.css`

**Chrome v1.** Son `Header`, `Footer`, `StickyWhatsAppCTA`, `ThreadsBackground`, `GlassSurface` y `ui/Button`.
- `SiteChrome` todavía los monta para cualquier ruta que no esté en su lista v2.
- En producción eso significa que **la página 404 se muestra con el header y footer de la v1**.

**Assets.** Ningún archivo de `src/` los referencia:
- `public/iconos/*.png`
- `public/videos/sales-plan.mp4`

**Dependencias.**
- `gsap` y `@gsap/react`: solo los usa código v1.
- `eslint` y `eslint-config-next` están en `dependencies` cuando deberían estar en `devDependencies`.

---

## 4. Herramientas y fuentes (no son web; se quedan en el repo o salen de él)

- `utilities/`, 21 MB: es tooling de una sola vez. Incluye un **`node_modules` versionado en git** (`utilities/temp_icons/node_modules`, con DLLs de sharp).
- `resources/`, 20 MB:
  - Fuentes TTF: no se usan, porque las fuentes se cargan con `next/font/google`.
  - Logos fuente, un video y snippets `.txt`.
- `.agent/`: es una copia de la skill `ui-ux-pro-max`, con `.pyc` versionados.
- `oitove.com-audit/`, `docs/`, `oitoweb-vault/`, `.claude/`: son documentación y configuración. No afectan al build.

---

## 5. Ejecutado (2026-12-09)

Se eligió la opción 1: archivar con tag y borrar.
- Tag `lab-v2-variantes` sobre `d667397`, con el laboratorio completo.
- Borradas las rutas de laboratorio, `oito-visual-resources.html`, el código v1, `public/iconos` y `public/videos`.
- Cada componente v2 tiene una sola variante. Las props `variant`, `production` y `live` desaparecieron.
- `lab.module.css` pasó de 1287 a 614 líneas. La geometría y los colores del home son idénticos antes y después: 600 elementos comparados, 0 diferencias.
- `SiteChrome` ya no tiene rama v1. El 404 nuevo (`app/not-found.tsx`) usa la navegación y el footer v2.
- `gsap` y `@gsap/react` desinstalados; `eslint` pasó a `devDependencies`.
- `utilities/temp_icons/node_modules` y los `.pyc` ya no se versionan.

**Pendiente (no bloquea):**
- `globals.css` aún trae tokens y clases de la v1.
- Las fuentes TTF de `resources/` no se usan.
- En anchos de 961 a ~1100 px, el dock vertical se superpone al H1 del hero. Es un problema que ya existía antes de la limpieza.
