# Auditoría Global SEO & GEO — oitove.com (`https://oitove.com/` + `rediseno-v5`)

**Fecha:** 2026-12-09 · **Próxima re-evaluación (30 días):** 2027-01-08  
**Alcance:** Producción en vivo (`https://oitove.com/`, versión v1) + rama pre-despliegue **`rediseno-v5`** (`/`, `/desarrollo-web`, `/links`, `/preview-v2`, `/comparativa-glass`) + arquitectura planeada (`/blog`, `/agentes-ia-whatsapp`, `/automatizacion-procesos`, `/software-a-medida`).

---

## 1. Veredicto Ejecutivo (Answer-First)

- **SEO Health Score (`rediseno-v5` pre-deploy):** **`55 / 100`** *(Línea base en vivo v1: **`70 / 100`**).*
- **AI Search / GEO Readiness (heurística):** **`49 / 100`** *(Línea base en vivo v1: **`54 / 100`**).*
- **Tipo de negocio:** Service Area Business (SAB, Caracas, Venezuela, 100% remoto) · Estudio B2B de automatización con IA, agentes de WhatsApp y desarrollo web (`ProfessionalService`).

**Diagnóstico directo:** El rediseño visual de `rediseno-v5` mejora el posicionamiento de producto, **pero hoy introduce una caída técnica y de SEO/GEO de -15 puntos frente a producción** porque: (1) `LabSolutions` (`show-1`) y `LabFaq` (`faq-2`) desmontan de React el contenido inactivo fuera del HTML inicial (SSR); (2) `LabHero` perdió las keywords `automatización`, `IA` y `Venezuela` en el `<h1>`; (3) `src/app/robots.ts` sigue bloqueando `/desarrollo-web` mientras el Home, el dock y el footer enlazan hacia allá; y (4) `src/lib/seo.ts` emite el `FAQPage` viejo en conflicto con el DOM nuevo. Resolver estos 4 puntos + la expansión Hub & Spoke (`/blog` + `/agentes-ia-whatsapp` + `/automatizacion-procesos`) es la palanca #1 para capturar búsquedas comerciales y citas en Google AI Overviews / ChatGPT / Perplexity en Venezuela.

**Top 3 bloqueadores críticos:**
1. **`robots.ts` + `sitemap.ts` + fuga de `canonical` en `layout.tsx`:** `/desarrollo-web` está bloqueado en `robots.ts` y ausente del sitemap; `layout.tsx` propaga `canonical: "/"` a subpáginas; `/comparativa-glass` queda indexable sin `noindex`.
2. **Pérdida de texto SSR y desfase de Schema:** 3 de 4 soluciones y 4 de 5 FAQ desaparecen del HTML sin JS (bajando `/` a 368 tokens iniciales), y `src/lib/seo.ts` serializa las 6 preguntas viejas.
3. **Ausencia total fuera de búsquedas de marca (0/3 en categorías) + contradicciones de entidad:** `0/3` consultas comerciales sin marca en Venezuela muestran `oitove.com`; Instagram difiere entre `oito.vee` y `oitove`; `LabAbout` y los 4 casos reales quedaron fuera del Home.

---

## 2. Cobertura y Limitaciones de Datos

| Fuente / Herramienta | Estado | Detalle / Limitación |
|---|---|---|
| Corpus Stage 0 (`render_page`, `crawl_site`, `sitemap_discovery`, `transport_check`, `page_checks`, `content_quality`, `metadata_template`, `agentic_check`, `seo_updates`) | **Activo** | 1 URL en vivo (`/`), 45/45 checks on-page pasados en v1; auditoría estática completa sobre `src/` y `public/` de `rediseno-v5`. |
| Playwright Screenshots | **Activo** | Capturas en `screenshots/desktop-atf.png` (1440×900), `screenshots/mobile-atf.png` (390×844) y `oitove_com_desktop.png` (1920×1080). Sin advertencia de sandbox. |
| WebSearch Proxy (`search_web`) | **Activo (Proxy)** | 10+ búsquedas en español para keywords, competidores y *Search & Entity Grounding Check*. Volúmenes y posiciones exactas en `null`. |
| GSC, GA4, PSI v5 / CrUX | **No disponible** | Sin credenciales Google API (`HTTP 429` en PSI sin `GOOGLE_API_KEY`). CWV de campo marcados `not measured`. |
| DataForSEO / Moz / Bing Backlinks | **No disponible** | Tier 0 básico; `backlinks` marcado `INSUFFICIENT DATA` (`domain_history.py`: dominio registrado `2026-02-20`, 0.8 años). |
| Common Crawl Web Graph | **Timeout / 504** | Descarga de 2.68 GB excedió tiempo; CDX devolvió 504. |

---

## 3. Desglose de Puntaje Ponderado (`rediseno-v5`)

| Categoría | Peso | Puntaje (`rediseno-v5`) | Puntos | En vivo (`v1`) | Hallazgo principal |
|---|---:|---:|---:|---:|---|
| Technical SEO | 22% | 58 | 12.76 | 74 | `robots.ts` bloquea `/desarrollo-web`; fuga de `canonical` en `layout.tsx`; `/comparativa-glass` sin `noindex`. |
| Content Quality | 23% | 54 | 12.42 | 68 | `LabAbout` oculto y casos eliminados (E-E-A-T 38/100); contradicción `oito.vee` vs `oitove` y cadencia `oito recap`. |
| On-Page SEO | 20% | 56 | 11.20 | 86 | `LabHero` H1 sin keywords ni `Venezuela`; `show-1` y `faq-2` desmontan contenido SSR; `/links` thin-content. |
| Schema / Structured Data | 10% | 52 | 5.20 | 65 | `src/lib/seo.ts` desfasado con `FAQ_ITEMS`; `/desarrollo-web` y `/links` sin JSON-LD (`Service`, `BreadcrumbList`). |
| Performance (CWV) | 10% | 64 | 6.40 | 64 | Bundles `ogl` + `gsap` + `framer-motion` + `react-icons/si` sin `LazyMotion` ni `optimizePackageImports` (CWV de campo no medido). |
| AI Search Readiness (GEO) | 10% | 49 | 4.90 | 54 | 0/3 citas en consultas comerciales; faltan `OAI-SearchBot` y `Claude-SearchBot`; `llms.txt` con 0 enlaces Markdown. |
| Images | 5% | 38 | 1.90 | 60 | `<img>` crudo sin `next/image`; `icon.png` de 293 KB (`3375×3375`); 7.7 MB de `.png` viejos en `public/`. |
| **Total Ponderado** | **100%** | — | **54.78 → 55** | **70** | **Fácil de llevar a 85+ aplicando el Fix Kit antes de fusionar a `main`.** |

---

## 4. Oportunidades de Keywords, Preguntas (PAA) y Arquitectura Hub & Spoke

> **Nota de honestidad:** Volúmenes mensuales, dificultad numérica y posición exacta permanecen en `null` (sin GSC ni DataForSEO). Datos recopilados vía `WebSearch (zero-paid-tool fallback)`.

### Top Oportunidades Comerciales e Informacionales (20 identificadas en `findings/cluster.json`)

| Keyword objetivo | Intención | Oportunidad | Ranking observado (WebSearch) | URL destino recomendada |
|---|---|---|---|---|
| `automatización con ia para empresas en venezuela` | Comercial | Alta | Fuera Top 10 | `/` (Hub) |
| `consultora de inteligencia artificial venezuela` | Comercial | Alta | Fuera Top 10 | `/` (Hub) |
| `agentes de ia para whatsapp empresas venezuela` | Transaccional | Alta | Fuera Top 10 | `/agentes-ia-whatsapp` *(nueva)* |
| `automatizar whatsapp con ia pago movil y bcv` | Comercial local | Alta | Fuera Top 10 | `/blog/automatizar-whatsapp-pago-movil-bcv` + `/agentes-ia-whatsapp` |
| `automatizacion de procesos empresariales con ia` | Transaccional | Alta | Fuera Top 10 | `/automatizacion-procesos` *(nueva)* |
| `automatizacion con n8n para empresas` | Comercial | Alta | Fuera Top 10 | `/automatizacion-procesos` *(nueva)* |
| `implementar ia sin cambiar de crm` | Comercial | Alta | Fuera Top 10 | `/blog/ia-sin-cambiar-crm-n8n` |
| `desarrollo web para empresas venezuela caracas` | Transaccional | Alta | Fuera Top 10 | `/desarrollo-web` *(desbloquear)* |
| `desarrollo de software a medida venezuela` | Transaccional | Alta | Fuera Top 10 | `/software-a-medida` *(Fase 3)* |
| `cuanto cuesta automatizar procesos con ia o chatbot whatsapp` | Investigación | Alta | Fuera Top 10 | `/blog/cuanto-cuesta-automatizar-ia-whatsapp` |
| `ia para pymes en venezuela` | Informacional | Alta | Fuera Top 10 | `/blog/guia-ia-pymes-venezuela` *(Pillar post)* |
| `oito automatizacion ia venezuela` | Marca | Proteger | **#1 observado** | `/` |

### Preguntas clave detectadas (`Question-mining fallback`)
1. ¿Cuánto cuesta automatizar procesos con IA o implementar un agente en WhatsApp? *(Parcialmente respondida en vivo, eliminada en `rediseno-v5`)*
2. ¿Pueden los agentes de IA en Venezuela validar Pago Móvil, Zelle y tasa BCV? *(No respondida aún — oportunidad local #1)*
3. ¿Cuál es la diferencia entre WhatsApp Business App y la API oficial con IA?
4. ¿Por qué usar n8n frente a Make o Zapier en empresas?
5. ¿Qué incluye una página web optimizada en Venezuela y cuándo conviene Next.js frente a WordPress?

---

## 5. Comparativa Competitiva & Matriz de Brechas

Competidores orgánicos observados en Venezuela/LatAm: **`smartsite.com.ve`**, **`caracasdevelopment.com`**, **`dapta.ai`**.

| Dimensión | `oitove.com` | Competidores observados | Ganador |
|---|---|---|---|
| Landings por servicio | 1 URL en vivo (`/`), `/desarrollo-web` bloqueada | Páginas dedicadas por vertical/servicio | Competidores |
| Motor educativo (`/blog`) | Sin `/blog` (`oito recap` solo formulario) | `dapta.ai` posiciona guías TOFU/MOFU en español | Competidores |
| Flujos locales Venezuela | Menciona Venezuela; omite Pago Móvil / BCV / Zelle | `smartsite.com.ve` detalla catálogo RAG y sync CRM | Competidores |
| Stack moderno y Schema | Next.js App Router + JSON-LD (al sincronizar) | Varios sitios en WordPress más pesado | **oito** *(post-fixes)* |

---

## 6. AI Search / GEO, Agent Readiness & Consistencia Off-Site

### Rastreadores de IA (Separación estricta Búsqueda vs Entrenamiento)
- **Citabilidad en Buscadores IA:** `Googlebot` y `PerplexityBot` permitidos en `/` y `/links`, pero **bloqueados en `/desarrollo-web`**. **`OAI-SearchBot`** (ChatGPT Search) y **`Claude-SearchBot`** (Claude Search) no están declarados explícitamente en `robots.ts` (heredan `*` y también quedan bloqueados en `/desarrollo-web`).
- **Entrenamiento de Modelos:** `GPTBot`, `ClaudeBot` y `Google-Extended` permitidos en `/`; `src/app/robots.ts` aún incluye el token legado `Claude-Web`.
- **`/llms.txt`:** Presente (200 OK), pero **falla la regla Lighthouse `llms-txt`** (0 enlaces Markdown, 14 notas de formato) y sigue desactualizado (*"landing única"*). Recordatorio oficial de Google (mayo/julio 2026): **Google Search ignora `llms.txt`** (peso `0` en SEO/GEO; útil solo para Lighthouse Agentic y clientes que lo consulten).

### Search & Entity Grounding Check (WebSearch Proxy — `2026-12-09` · Recheck: `2027-01-08`)
*(Nota: proxy direccional vía WebSearch, no scraper de pago; las respuestas LLM varían por sesión y modelo).*

| Consulta | Tipo | ¿Aparece? | ¿Cita `oitove.com`? | Fuentes observadas |
|---|---|---|---|---|
| `oitove.com` | Marca | Sí | Sí | `oitove.com` |
| `oito automatizacion venezuela` | Marca | Sí | Sí | `oitove.com` |
| `oito lo hace por ti automatizacion con IA venezuela` | Marca | Sí | Sí | `oitove.com`, `agenciagarvil.com` |
| `agentes de ia whatsapp venezuela` | Categoría | No | No | `answerforme.io`, `agentesve.com`, `solveitvzla.com`, `hapwork.ai` |
| `automatizacion de procesos con ia pymes venezuela` | Categoría | No | No | `gruposoluciones360.com`, `chabetech.com`, `miraylabs.com`, `consein.com` |
| `desarrollo web nextjs caracas venezuela` | Caso de uso | No | No | `codesignve.com`, `workana.com`, `devtop.io` |

### Consistencia de Entidad Off-Site (`sameAs`)
- **Contradicción activa:** `src/lib/seo.ts`, `public/llms.txt` y `docs/gbp-checklist.md` apuntan a **`instagram.com/oito.vee/`**, mientras `LabFooter.tsx:14` enlaza a **`instagram.com/oitove`**.
- **Perfiles ausentes en índice (0 presencia):** Google Business Profile (`docs/gbp-checklist.md` 7/7 pendientes), LinkedIn, GitHub y YouTube (la señal externa con mayor correlación de citas en IA).

---

## 7. Fix Kit Listo para Copiar (`oitove.com-audit/fixes/`)

Todos los archivos de corrección verificados están en [`fixes/`](fixes/README.md):
1. [`01-organization-schema.jsonld`](fixes/01-organization-schema.jsonld) — `ProfessionalService` + `OfferCatalog` (4 soluciones) + `WebSite` + `WebPage` para `/`.
2. [`02-service-and-web-schema.jsonld`](fixes/02-service-and-web-schema.jsonld) — `Service` + `OfferCatalog` + `BreadcrumbList` para `/desarrollo-web`.
3. [`03-robots-and-llms.txt`](fixes/03-robots-and-llms.txt) — `robots.ts` desbloqueando `/desarrollo-web` + `/llms.txt` válido con enlaces Markdown.
4. [`04-titles-and-descriptions.csv`](fixes/04-titles-and-descriptions.csv) — Títulos y meta descriptions validados para las 3 rutas actuales + `/blog`, `/agentes-ia-whatsapp` y `/automatizacion-procesos`.
5. [`05-copy-and-offsite.md`](fixes/05-copy-and-offsite.md) — Reescrituras de H1/SSR, FAQ de costos y bios NAP consistentes.

---

## 8. Hallazgos Visuales, Móviles y Rendimiento Destacados (`rediseno-v5`)

- **Móvil `nav-4` (`lab.module.css`):** 7 botones suman 390 px de ancho (desbordan en pantallas `360–375 px`), flotan a `bottom: 84px` sin barra inferior en `/`, y ocultan el logo `oito` debajo de `960 px` dejando el hero móvil sin marca.
- **Inputs & Targets:** Inputs `<16px` (~15 px) provocan auto-zoom en iOS Safari; enlaces de `foot-8` (~20 px de alto) quedan por debajo del mínimo WCAG 2.2 AA (`24 px`).
- **Imágenes y Bundles:** `<img>` sin `next/image` descarga >1 MB en JPEGs `2688×1520`; `src/app/icon.png` pesa `293 KB` (`3375×3375`); hay `7.7 MB` de `.png` sin uso en `public/v2/` y `public/`.

> El detalle cronológico y accionable por fases vive en [`ACTION-PLAN.md`](ACTION-PLAN.md).
