# Plan de Acción SEO & GEO + Arquitectura de Páginas — oitove.com

**Objetivo:** Subir `rediseno-v5` de **55/100 → 85+/100** antes de fusionar a `main`, optimizar las 3 rutas actuales (`/`, `/desarrollo-web`, `/links`) y lanzar de forma ordenada `/blog`, `/agentes-ia-whatsapp` y `/automatizacion-procesos`.

---

## Quick Wins (Días 1–7 — Antes de desplegar `rediseno-v5` a `main`)

| # | Acción | Prioridad | Superficie | Esfuerzo | Desbloquea / Depende de | Cómo verificar / falsificar | Indicador líder |
|---|---|---|---|---|---|---|---|
| 1 | Desbloquear `/desarrollo-web` en `src/app/robots.ts`, añadir `OAI-SearchBot` y `Claude-SearchBot`, quitar `Claude-Web`, y actualizar `src/app/sitemap.ts` (con `/`, `/desarrollo-web`, `/links` si indexa, y fechas ISO reales). | **Critical** | `Codebase/CMS` | Low | Desbloquea indexación de `/desarrollo-web` | `agentic_check.py https://oitove.com/desarrollo-web` + `sitemap_discovery.py` post-deploy | HTTP 200 permitido en `robots.txt` y presente en `sitemap.xml` |
| 2 | Mover `alternates.canonical` y `openGraph.url` de `src/app/layout.tsx` a `src/app/page.tsx`; añadir `noindex` (o `notFound()` en prod) a `/comparativa-glass`. | **Critical** | `Codebase/CMS` | Low | Evita canonicals duplicados en todas las rutas nuevas | Inspeccionar `<link rel="canonical">` en `/desarrollo-web`, `/links` y `/preview-v2` | Cada ruta tiene canonical único propio |
| 3 | Reemplazar `src/lib/seo.ts` con [`01-organization-schema.jsonld`](fixes/01-organization-schema.jsonld) (eliminar desfase con `Faq.tsx`) e inyectar [`02-service-and-web-schema.jsonld`](fixes/02-service-and-web-schema.jsonld) en `/desarrollo-web`. | **Critical** | `Codebase/CMS` | Low | Confirmar handle de Instagram | Rich Results Test + `page_checks.py` sin errores JSON-LD | 0 discrepancias Schema ↔ DOM |
| 4 | Unificar Instagram (`oito.vee` vs `oitove`) en `LabFooter.tsx` / `seo.ts` / `llms.txt`; confirmar cadencia de `oito recap` y quitar/validar `640 lectores` y `#1 en Venezuela`. | **Critical** | `Codebase/CMS` | Low | Decisión rápida del dueño | Grep de `instagram.com` y `oito recap` en `src/` y `public/` | 100% consistencia de entidad |
| 5 | Corregir `nav-4` móvil y accesibilidad (`lab.module.css`, `LabNavigation.tsx`, `SiteChrome.tsx`, `LinksClient.tsx`, `LabNewsletter.tsx`): dock compacto sin desborde en `360–375 px`, logo visible en móvil, inputs `>=16px`, targets `>=44px`, `name` en forms, ocultar SVG horizontal de `how-8` en móvil y mover `#contenido` después del nav. | **Critical** | `Codebase/CMS` | Medium | Ninguno | Probar en DevTools `375×812` + tabulación con teclado | `0px` overflow horizontal; foco en `Saltar al contenido` |
| 6 | Aplicar [`04-titles-and-descriptions.csv`](fixes/04-titles-and-descriptions.csv) y decidir si `/links` queda `index` (sumando copy) o `noindex, follow`. | **High** | `Codebase/CMS` | Low | Paso 2 | `metadata_template.py` sin alertas | CTR y claridad en SERP |

---

## Inversiones Estratégicas (Semanas 2–8)

### Fase 2: SSR, Rendimiento e Imágenes (Semana 1–2)
1. **Render SSR completo (`LabSolutions.tsx` y `LabFaq.tsx` + `DesarrolloWebClient.tsx`):** mantener las 4 tarjetas de soluciones (con el link `Ir a desarrollo web`) y todas las respuestas FAQ montadas en el DOM inicial (visibilidad controlada por CSS o `<details>` nativo).
2. **SEO On-Page del Home y `/desarrollo-web`:**
   - Restaurar **`Automatización con IA`** + **`Venezuela`** en el `<h1>` visible de `LabHero.tsx`.
   - Enriquecer `/desarrollo-web` (>850 palabras): señal `Venezuela / Caracas`, tabla comparativa *Next.js vs WordPress*, FAQ de costos referenciales / tiempos y `Service` JSON-LD.
3. **Imágenes, Seguridad y Bundles:**
   - Migrar `<img>` en `v2-lab/` y `/desarrollo-web` a `next/image` (WebP/AVIF + `sizes` + `lazy`).
   - Reducir `src/app/icon.png` de `3375×3375` (293 KB) a `192×192` (<10 KB) y eliminar los `7.7 MB` de `.png` sin uso en `public/v2/` y `public/`.
   - Añadir headers de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `CSP`) en `next.config.ts`.
   - Quitar `gsap` de `Threads` contenido, usar `LazyMotion` en `framer-motion` y `optimizePackageImports` para `react-icons`.

### Fase 3: Expansión Hub & Spoke (`/blog` + Páginas de Servicio) (Semanas 3–6)
Orden recomendado para evitar canibalización y capturar demanda de alta intención:
1. **`/blog` + `/blog/[slug]` (Motor SEO + Archivo público de `oito recap`):**
   - Implementación MDX estática (`generateStaticParams`, JSON-LD `Article` + `BreadcrumbList`, tabla de contenidos, bloques *direct-answer* de 40–60 palabras al inicio, formulario `oito recap`).
   - **Artículo Pilar (2,500–4,000w):** `/blog/guia-ia-pymes-venezuela`.
   - **Primeros artículos de alto impacto:**
     - `/blog/cuanto-cuesta-automatizar-ia-whatsapp` (costos reales: implementación, Meta Cloud API, tokens).
     - `/blog/automatizar-whatsapp-pago-movil-bcv` (flujos locales Venezuela: Pago Móvil, Zelle, tasa BCV).
     - `/blog/ia-sin-cambiar-crm-n8n` (arquitectura n8n sobre WhatsApp/Sheets/HubSpot).
     - `/blog/whatsapp-business-app-vs-api-ia` y `/blog/n8n-vs-make-zapier-pymes`.
2. **`/agentes-ia-whatsapp` (Prioridad Comercial #1 — 1,000–1,500w):**
   - Keyword foco: `agentes de ia para whatsapp empresas venezuela`.
   - Contenido: manejo de audios/imágenes, catálogo RAG, validación Pago Móvil/BCV, derivación humana, `Service` schema y enlace desde Solución #1 del Home.
3. **`/automatizacion-procesos` (Prioridad Comercial #2 — 1,000–1,500w):**
   - Keyword foco: `automatizacion de procesos empresariales con ia` / `n8n para empresas`.
   - Contenido: cotizaciones, cobranza, facturas PDF, sincronización CRM sin reemplazar herramientas, y enlace desde Solución #2 del Home.
4. **`/software-a-medida` (Prioridad Comercial #3 — cuando 1–3 estén en producción):**
   - Portales internos, ERPs ligeros y apps con IA, apoyado en el caso real de fuerza de campo.

### Fase 4: Autoridad Off-Site, E-E-A-T y Medición Real (Continuo)
1. **Google Business Profile (Caracas SAB):** completar los 7 pasos de `docs/gbp-checklist.md` y recolectar primeras reseñas verificadas de clientes.
2. **Entidad y Citabilidad AI (`sameAs`):** crear y enlazar desde el footer y JSON-LD perfiles oficiales en **LinkedIn**, **GitHub** y **YouTube** (demos cortas de agentes WhatsApp y flujos n8n).
3. **E-E-A-T en sitio:** reactivar `LabAbout` (`about-6`) con fotos/bios reales del equipo y publicar 3–4 casos de éxito reales (con permiso o datos verificados).
4. **Consolas:** dar de alta en Google Search Console, Bing Webmaster Tools (+ IndexNow) y configurar `GOOGLE_API_KEY` para medir CrUX/PSI real.

---

## Protocolo de Re-evaluación a 30 Días (`2027-01-08`)

1. **Search & Entity Grounding Check:** repetir las 6 consultas exactas en `WebSearch` (3 de marca + `agentes de ia whatsapp venezuela`, `automatizacion de procesos con ia pymes venezuela`, `desarrollo web nextjs caracas venezuela`). Meta: pasar de `0/3` a `>= 2/3` apariciones en consultas sin marca.
2. **Validación técnica en vivo:** ejecutar `transport_check.py`, `agentic_check.py` (en `/`, `/desarrollo-web`, `/blog`) y `sitemap_discovery.py` sobre `https://oitove.com/`. Meta: `0` errores Críticos/Altos, `llms-txt` en `pass`, headers completos.
3. **Validación de Schema y CWV:** Rich Results Test en `/`, `/desarrollo-web` y `/blog/[slug]` + PageSpeed Insights móvil/escritorio con `GOOGLE_API_KEY` (objetivo LCP <=2.5s, CLS <=0.1, INP <=200ms).
