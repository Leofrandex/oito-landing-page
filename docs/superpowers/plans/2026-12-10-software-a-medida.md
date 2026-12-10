# Página Software a medida — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar `/software-a-medida` con la plantilla `ServicePage` y contenido propio.

**Architecture:** Contenido como datos (`content.ts` tipado con `ServicePageContent`), ruta delgada (`page.tsx` con metadata), mini pantallas de la sección de proyectos en `MOCKS` de `ServiceBlocks.tsx`. La plantilla no cambia.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, CSS Modules, lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-10-software-a-medida-design.md`

## Global Constraints

- Español, tuteo ("tu empresa"), tono del copy deck: directo, sin superlativos vacíos.
- Sin nombres ni logos de clientes: proyectos solo por sector (Distribución farmacéutica · Equipos médicos · Salud). Los 3 se presentan como "Proyectos que hemos construido".
- Sin precios ni plazos inventados. Si se menciona tiempo, que sea condicional ("según el alcance").
- CTA siempre a WhatsApp (lo pone la plantilla).
- `answer.text`: 40–60 palabras. `title` ≤ 60 caracteres. `description` 140–160 caracteres.
- Comparación: columnas `['Criterio', 'Software a medida (oito)', 'Hojas de cálculo y procesos a mano']`, con `groups` y `otherStatus`.
- No tocar `oitoV2Data.ts` (lo toca también el agente del blog; sus enlaces se cambian en el merge).
- No hay framework de tests: la verificación es `npx tsc --noEmit`, `npx eslint src`, `next build` y revisión en navegador (dev server del worktree en `:3010`).

## Review Focus

1. Móvil 375 px: las mini pantallas de `proyectos` no desbordan su tarjeta (textos largos en filas `mockRow`).
2. 3 tarjetas entre 961 y 1100 px: la grilla de 3 columnas sigue legible (títulos sin cortes de una palabra por línea).
3. Enlaces de `related`: cada `href` existe como ruta en `src/app` (no apuntar a slugs inventados del blog).
4. JSON-LD: `FAQPage` tiene tantas preguntas como `faqs`, y el `Service` usa las 3 tarjetas de `servicios` como ofertas.
5. Contraste: textos de mini pantalla sobre `#001416` no por debajo de `rgba(234,255,246,0.5)`.

---

### Task 1: Ruta y contenido de `/software-a-medida`

**Files:**
- Create: `src/app/software-a-medida/content.ts`
- Create: `src/app/software-a-medida/page.tsx`
- Modify: `src/app/sitemap.ts` (añadir `["/software-a-medida", "2026-12-10"]` tras `/automatizacion-procesos`)

**Interfaces:**
- Consumes: `ServicePageContent` y `ServicePage` de `@/components/service/ServicePage`.
- Produces: `export const SOFTWARE_A_MEDIDA: ServicePageContent`, con `sections[1].id === 'proyectos'` (Task 2 cuelga sus mini pantallas de ese id).

- [ ] **Step 1: `content.ts`** con estos valores fijos:
  - `path: '/software-a-medida'`, `breadcrumb: 'Software a medida'`, `serviceType: 'Desarrollo de software a medida'`.
  - `eyebrow: 'Software a medida · Apps · Venezuela'`. `image: { src: '/v2/sol-3.jpg', ... }`.
  - `answer.question: '¿Qué es el software a medida y cuándo lo necesita mi empresa?'`.
  - `sections[0]`: `id: 'servicios'`, 3 tarjetas con `tag` y 3 `bullets` cada una, en este orden: Sistemas internos · Portales para clientes · Apps móviles.
  - `sections[1]`: `id: 'proyectos'`, título `'Proyectos que hemos construido'`, intro que diga que se omiten nombres por confidencialidad; 3 tarjetas **sin bullets**, `tag` = sector, en este orden: Distribución farmacéutica (app de rastreo) · Equipos médicos (plataforma de operaciones + portal) · Salud (PWA de trazabilidad). Hechos de cada caso: `docs/content/copy-deck.md` líneas 177–206.
  - `prose`: 1 bloque `id: 'venezuela'` (offline-first, código y datos a tu nombre, integración con SAP/Excel/WhatsApp, trabajo remoto desde Caracas).
  - `comparison`: columnas de Global Constraints; 6 filas en 2 `groups` de 3 (`['Operación', 3]`, `['Control', 3]`); `otherStatus` con 6 valores.
  - `steps`: 3 pasos. `faqs`: 5–6, una de ellas "¿Por qué no comprar un software ya hecho?".
  - `related`: `/automatizacion-procesos`, `/desarrollo-web`, `/agentes-ia-whatsapp`.
- [ ] **Step 2: `page.tsx`** igual a `src/app/desarrollo-web/page.tsx`, cambiando `TITLE`, `DESCRIPTION`, `canonical`/`url` a `/software-a-medida` y el import.
- [ ] **Step 3: sitemap** con la línea indicada arriba.
- [ ] **Step 4: Verificar**
  Run: `npx tsc --noEmit` → sin salida. `npx eslint src` → 0 problemas.
  Navegador: `http://localhost:3010/software-a-medida` responde 200; `document.querySelectorAll('script[type="application/ld+json"]')` contiene `FAQPage` con N preguntas = `faqs.length`; cada `related.href` responde 200.
- [ ] **Step 5: Commit** — `feat(software): página /software-a-medida con la plantilla de servicios`

### Task 2: Mini pantallas de "Proyectos que hemos construido"

**Files:**
- Modify: `src/components/service/ServiceBlocks.tsx` (nueva clave `proyectos` en `MOCKS`)
- Modify: `src/components/service/blocks.module.css` (solo si hace falta una clase nueva)

**Interfaces:**
- Consumes: `sections[1].id === 'proyectos'` (Task 1); clases existentes `mockStack`, `mockRow`, `mockHead`, `chip`, `chipSynced`, `stagePill`, `muted`, `mockList`.
- Produces: `MOCKS.proyectos: ReactNode[]` de 3 elementos, en el orden de las tarjetas.

- [ ] **Step 1: Mini pantallas**, una por tarjeta, con datos ilustrativos sin nombres reales:
  1. Rastreo: cabecera "Ruta de hoy" + chip "En vivo"; filas de 2–3 visitas con hora; una fila "Foto · tomada en vivo ✓".
  2. Operaciones: cabecera "Orden de servicio" + chip de tipo ("Preventiva"); filas Equipo / Técnico / Estado (`stagePill`); fila "Firma del cliente ✓".
  3. Trazabilidad: cabecera "Contenedor" + chip "En ruta"; filas Peso bruto / Tara / Peso neto (neto en menta); fila "Reporte PDF generado ✓".
- [ ] **Step 2: Verificar**
  Run: `npx tsc --noEmit` y `npx eslint src` → limpios.
  Navegador a 1280 px: los 3 `h3` de `#proyectos` tienen el mismo `top` (mini pantallas de igual altura). A 375 px: `document.documentElement.scrollWidth === innerWidth` y ninguna fila de mini pantalla excede su tarjeta.
- [ ] **Step 3: Commit** — `feat(software): mini pantallas de proyectos`

### Task 3: Cierre

**Files:**
- Modify: `docs/superpowers/specs/2026-12-10-software-a-medida-design.md` (estado → implementado)

- [ ] **Step 1:** `npm run build` → termina sin errores y lista `/software-a-medida` como ruta estática.
- [ ] **Step 2:** Revisión de diseño (gate UX de CLAUDE.md): jerarquía, contraste y foco en desktop y móvil.
- [ ] **Step 3: Commit** — `docs(software): spec implementado`
