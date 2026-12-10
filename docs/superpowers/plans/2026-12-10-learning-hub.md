# oito learning hub — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar `/learning-hub` y `/learning-hub/<slug>` con la combinación elegida, y retirar `/blog` con redirecciones permanentes.

**Architecture:**
- Las páginas son server components y reusan los componentes de `src/components/learning-hub/`, que quedan con una sola variante.
- Los datos salen de `POSTS` (`src/lib/blog.ts`), más un mapa slug → portada.
- Las redirecciones viven en `next.config.ts`.

**Tech Stack:** Next.js 16 App Router, React 19, CSS Modules, framer-motion. No hay runner de tests: la verificación es `npm run lint` + `npm run build` + Playwright contra `http://localhost:3000` (el `next dev` del usuario; no detenerlo).

**Spec:** `docs/superpowers/specs/2026-12-10-learning-hub-design.md`

## Global Constraints

- **Combinación:**
  - Logo `logo-svg-3-bloque`
  - Hero `hero-10`
  - Propósito `about-5`
  - Artículos `blog-2`
  - Recap: stepper
  - Artículo: `blog-13`
- **Rutas:**
  - hub `/learning-hub`; artículo `/learning-hub/<slug>`;
  - `/blog` → `/learning-hub` y `/blog/:slug` → `/learning-hub/:slug` (`permanent: true`).
- **Nombres:**
  - Texto visible: "Learning hub" en navegación y breadcrumbs.
  - Nombre de marca: "oito learning hub".
- **Contenido:** sigue en `src/content/blog/`, sin renombrar ni editar.
- **Copy:** en español. No fusionar a `main`.

## Review Focus

1. **Enlaces viejos `/blog/<slug>`:** deben redirigir con 308 al artículo equivalente. Lo cubre el paso de redirecciones de la Task 3.
2. **Slug inexistente en `/learning-hub/x`:** debe devolver 404 (`dynamicParams = false`). Lo cubre el paso de verificación de la Task 2.
3. **Índice fijo en móvil (≤960px):** no debe tapar el texto ni generar scroll horizontal. Lo cubre el paso móvil de la Task 4.
4. **JSON-LD:** no debe quedar ninguna URL `/blog`. Lo cubre el grep final de la Task 3.
5. **Imagen OG de cada artículo:** debe ser su portada, con URL absoluta. Lo cubre la verificación de la Task 2.

---

### Task 1: Página `/learning-hub` con una sola variante

**Files:**
- Modify: `src/components/learning-hub/HubHero.tsx`, `HubPurpose.tsx`, `HubArticles.tsx`, `hub.module.css`. Quitar las ramas y estilos de hero-43/47, about-12, blog-10/7 y del comparador (`selectorBar*`, `labDock*`, `sectionShell`, `note`).
- Modify: `src/lib/blog.ts`. Añadir `COVERS` y `toHubPosts()`.
- Create: `src/app/learning-hub/page.tsx`.
- Move: `src/app/blog/blog.module.css` → `src/app/learning-hub/blog.module.css`. Actualizar el import de `src/app/not-found.tsx`.
- Copy: `public/learning-hub/logos/logo-svg-3-bloque.svg` → `public/learning-hub/logo.svg`.

**Interfaces:**
- Produces, in `src/lib/blog.ts`:
  - `export const COVERS: Record<string, string>`: slug → `/learning-hub/art-*.webp`, con los mismos 6 pares que hoy están en `src/app/preview-learning-hub/page.tsx`, en el orden de `POSTS`.
  - `export function toHubPosts(): HubPost[]`.
- Produces, signatures:
  - `HubHero({ posts }: { posts: HubPost[] })`
  - `HubPurpose({ posts, purposeImages }: { posts: HubPost[]; purposeImages: string[] })`
  - `HubArticles({ posts }: { posts: HubPost[] })`
  - `HubRecap()` sin cambios.

- [ ] **Step 1:** Reducir los tres componentes a su variante elegida. Borrar los tipos `*VariantId`.
- [ ] **Step 2:** En `HubHero`, el eyebrow pasa a ser `<img src="/learning-hub/logo.svg" alt="oito learning hub" width height>`, a unos 44px de alto.
- [ ] **Step 3:** Crear `page.tsx`:
  - **Metadata:**
    - title `oito learning hub: guías de IA y automatización para pymes`;
    - description: la de `/blog`, sin cambios;
    - canonical `/learning-hub`;
    - OG con `/learning-hub/hub-hero.webp`.
  - **JSON-LD:** `Blog` con `@id` `${SITE_URL}/learning-hub#blog` y name `oito learning hub`. Breadcrumb Inicio / Learning hub.
  - **Secciones:**
    - `<HubHero/>`;
    - `<section id="proposito"><HubPurpose/>`;
    - `<section id="articulos"><HubArticles/>`;
    - `<section id="recap"><HubRecap/>`;
    - `LabNavigation basePath="/"` y `LabFooter`.
- [ ] **Step 4:** Ejecutar `npm run lint`. Esperado: sin errores en los archivos tocados.
- [ ] **Step 5:** Playwright en `/learning-hub` a 1440px:
  - las 4 secciones visibles;
  - el logo carga (`naturalWidth > 0`);
  - las anclas `#articulos` y `#recap` llegan a su sección;
  - consola sin errores nuevos, salvo el 400 externo conocido.
- [ ] **Step 6:** Commit `feat(learning-hub): página /learning-hub con la combinación elegida`.

### Task 2: Artículos `/learning-hub/[slug]`

**Files:**
- Create: `src/app/learning-hub/[slug]/page.tsx`. Viene de `src/app/blog/[slug]/page.tsx`, con estos cambios:
  - rutas `/learning-hub/...`;
  - breadcrumb `Learning hub`;
  - `isPartOf` `${SITE_URL}/learning-hub#blog`;
  - `image` y OG = `${SITE_URL}${COVERS[slug]}`.
- Modify: `src/components/learning-hub/HubArticleLayout.tsx`:
  - quitar el caption "Imagen de portada provisional.";
  - el breadcrumb enlaza a `/learning-hub`.
- Delete: `src/app/blog/`, completo.

**Interfaces:**
- Consumes: `COVERS` y `toHubPosts()` de la Task 1; `HubArticleLayout({ post, answer, toc, children })`, que no cambia.

- [ ] **Step 1:** Escribir la página:
  - `HubArticleLayout` envuelve `<div className={b.prose}><Body/></div>`;
  - a continuación, el CTA de WhatsApp más el servicio y "Sigue leyendo", con los mismos estilos de `blog.module.css`.
- [ ] **Step 2:** Mantener `generateStaticParams`, `dynamicParams = false` y `generateMetadata`.
- [ ] **Step 3:** Verificar en Playwright:
  - `/learning-hub/guia-ia-pymes-venezuela` renderiza con índice fijo (`position: sticky`) y se marca `aria-current` al hacer scroll;
  - `/learning-hub/no-existe` responde 404;
  - `og:image` termina en `art-guia-ia-pymes.webp`.
- [ ] **Step 4:** Commit `feat(learning-hub): artículos en /learning-hub/[slug] con layout blog-13`.

### Task 3: Migración de enlaces, redirecciones y sitemap

**Files:**
- Modify: `next.config.ts`. Añadir `redirects()` con las dos reglas de las Global Constraints.
- Modify: `src/app/sitemap.ts`. Cambiar `/blog` por `/learning-hub` y la ruta de los posts.
- Modify, cambiando `/blog` por `/learning-hub`:
  - `src/app/agentes-ia-whatsapp/content.ts:167`
  - `src/app/automatizacion-procesos/content.ts:172`
  - `src/app/desarrollo-web/content.ts:158`. La etiqueta pasa a `oito learning hub`.
  - `src/app/not-found.tsx:20`. El texto pasa a `Ir al learning hub`.
  - `src/components/v2-lab/oitoV2Data.ts:278`. La etiqueta pasa a `Learning hub`.
  - `src/components/v2-lab/LabNavigation.tsx:155-157`. Ajustar `aria-label` y tooltip a `Learning hub`.

- [ ] **Step 1:** Aplicar los cambios.
- [ ] **Step 2:** Ejecutar `grep -rn "/blog" src --include=*.ts --include=*.tsx`. Esperado: solo imports de `@/content/blog` y `@/lib/blog`.
- [ ] **Step 3:** Fetch sin seguir la redirección a `/blog` y a `/blog/n8n-vs-make-zapier-pymes`:
  - esperado: status 308;
  - `location` debe ser `/learning-hub` y `/learning-hub/n8n-vs-make-zapier-pymes`, respectivamente.

  Las redirecciones de `next.config` solo se aplican al reiniciar el dev server. Si el dev del usuario no las toma, verificar con `npm run build` + `npx next start -p 3100`.
- [ ] **Step 4:** Commit `feat(learning-hub): /blog redirige al hub; enlaces, dock y sitemap actualizados`.

### Task 4: Limpieza y verificación final

**Files:**
- Delete: `src/app/preview-learning-hub/`.
- Delete en `public/learning-hub/logos/`: todo menos `logo-svg-3-bloque.svg`.
- Delete: `scripts/learning-hub-logo.mjs`. Generaba el SVG 4 descartado.
- Modify: `docs/roadmap.md`. Learning hub construido; pendiente la foto de la cita de Sebastián.

- [ ] **Step 1:** Borrar los archivos. Correr `grep -rn "preview-learning-hub\|logo-svg-[124]\|logo-nb" src`. Esperado: sin resultados.
- [ ] **Step 2:** Ejecutar `npm run lint && npm run build`. Esperado: build OK, con `/learning-hub` y 6 rutas `/learning-hub/[slug]` prerenderizadas.
- [ ] **Step 3:** Revisión móvil en Playwright a 375px de `/learning-hub` y de un artículo:
  - `scrollWidth` = 360 o el ancho del viewport;
  - el índice no tapa el texto.
- [ ] **Step 4:** Borrar `.playwright-mcp` y hacer commit `chore(learning-hub): retira comparador y variantes descartadas`.
