# Content Quality, E-E-A-T & On-Page SEO Audit — `oitove.com` (Live vs `rediseno-v5`)

**Audit Date:** 2026-12-09  
**Scope:** Live production `https://oitove.com/` (from `raw/homepage.html`, `raw/homepage.json`, `raw/page-checks.json`) vs pre-deploy `rediseno-v5` codebase (`src/app/`, `src/components/v2-lab/`, `src/lib/`, `docs/`).  
**QRG Baseline:** Google Search Quality Rater Guidelines (September 11, 2025).

---

## Executive Scorecard

| Dimension | `rediseno-v5` (Pre-Deploy) | `oitove.com` (Live) | Delta |
|---|---:|---:|---|
| **Content Quality Score** | **54 / 100** | **68 / 100** | **-14 (Regression)** |
| **On-Page SEO Score** | **56 / 100** | **86 / 100** | **-30 (Regression)** |
| **E-E-A-T Weighted Score** | **38 / 100** | **56 / 100** | **-18 (Regression)** |
| **AI Citation / GEO Readiness** | **48 / 100** | **72 / 100** | **-24 (Regression)** |
| **Templated Metadata Risk** | Low (`0.0%` templated) | Low (1 page) | — |

> **Core Verdict:** `rediseno-v5` improves prose conciseness (`information_density` rises from `0.236` to `0.371`, `0` filler/AI-slop hits), but introduces **severe SEO & E-E-A-T regressions** ahead of deploy: it strips the primary keyword + geo signal from the Home `<h1>`, drops all 4 production case studies and 6-sector proof, comments out the `LabAbout` team section, hides 75–80% of solutions/FAQ copy behind client-only React state (`368` initial DOM tokens vs `1,237` words live), and leaves stale JSON-LD/robots/sitemap/`llms.txt` files pointing to the retired positioning.

---

## 1. Deterministic Script Metrics (`content_quality.py` & `metadata_template.py`)

### `content_quality.py` Results (Advisory)

| Page / Artifact | Tokens | Unique Tokens | Info Density | Repetition | Filler / AI Hits | Overall Quality | Flags |
|---|---:|---:|---:|---:|---:|---:|---|
| Live `https://oitove.com/` (`homepage.json` `extracted_text`) | 890 | 410 | 0.236 | 9 | 0 / 0 | 78 | `[]` |
| `rediseno-v5` `/` (full interactive copy) | 593 | 320 | 0.371 | 5 | 0 / 0 | 79 | `[]` |
| `rediseno-v5` `/` (**initial SSR/hydrated DOM only**) | **368** | 212 | 0.489 | 6 | 0 / 0 | 80 | Below 500w Home floor |
| `rediseno-v5` `/desarrollo-web` (full copy) | **571** | 292 | 0.315 | 7 | 0 / 0 | 78 | Below 800w Service floor |
| `rediseno-v5` `/links` | **58** | 45 | 0.345 | 4 | 0 / 0 | 74 | `["thin-content"]` |

*Note: `content_quality.py` measures lexical filler, AI-pattern phrasing, density, and repetition; it is advisory and does not assert AI authorship.*

### `metadata_template.py` Results (`rediseno-v5` 3 active routes)

- **Pages checked:** `3` (`/`, `/desarrollo-web`, `/links`)
- **Site risk:** `low` (`templated_count: 0`, `templated_ratio: 0.0`, `shared_cta_phrases: {}`)
- **Flagged page:** `https://oitove.com/links` — `brand-suffix-in-description` (low severity: `"oito"` repeated inside an 84-char description while also in the title).

---

## 2. E-E-A-T Assessment (QRG Sept 11, 2025)

| Factor (Model Weight) | Live Score | `rediseno-v5` Score | Key Evidence & Gaps |
|---|---:|---:|---|
| **Experience (20%)** | 55/100 | **25/100** | Live has 4 anonymized production case studies (`n8n` + PDF/Excel/image lead triage, RAG outbound emails, 0–100 rubric scoring, pharma field-sales GPS app). `rediseno-v5` removes all 4 case studies and `"6+ proyectos / 6 sectores"`, replacing proof with a hypothetical `LabLiveCounter` (`"podría haber calificado X leads"`) and unverified `"Más de 640 lectores"` (`useState(640)` in `LabNewsletter.tsx:22`). |
| **Expertise (25%)** | 65/100 | **50/100** | Stack badges (`OpenAI`, `Claude`, `n8n`, `Next.js`, `Supabase`, `Python`) and `/desarrollo-web` technical specs show competence, but `rediseno-v5` lacks concrete architecture explanations, named technical authors, case-study deliverables, or educational blog content. |
| **Authoritativeness (25%)** | 35/100 | **25/100** | `LabAbout` (`about-6`) is commented out in `src/app/page.tsx:7,40`, hiding `TEAM_MEMBERS` (`Sebastián Castro` and engineering team). Zero client logos, testimonials, press mentions, or external reviews. `RecapCover.tsx:67` asserts `"El diario #1 de IA en Venezuela"` without substantiation. |
| **Trustworthiness (30%)** | 65/100 | **48/100** | HTTPS, WhatsApp (`+584241344659`), and `info@oitove.com` are clear, but `rediseno-v5` introduces contradictory brand facts (Instagram `@oito.vee` vs `@oitove`, newsletter cadence weekly vs daily vs biweekly, mismatched `FAQPage` JSON-LD) and lacks Privacy Policy, Terms, and legal entity/RIF disclosure. |

**AI Content Quality Check (QRG Sept 2025):** Prose has `0` AI-pattern hits and `0` filler hits (`content_quality.py`); tone is direct, natural Spanish. Risk is **not** "AI slop phrasing" — the risk is **lack of verifiable first-hand evidence, unattributed generic claims, and hidden proof** (`About` hidden, `Cases` removed).

---

## 3. Live vs `rediseno-v5` Copy & Keyword Alignment

1. **H1 Keyword & Geo Regression (`LabHero.tsx:379-382`):**
   - **Live H1:** `"oito lo hace por ti Automatización con IA para negocios en Venezuela"` (explicit service keyword + `Venezuela`).
   - **`rediseno-v5` H1:** `"Tu empresa opera con inteligencia real."` — Drops `"automatización"`, `"IA"`, `"pymes"`, and `"Venezuela"` completely. `"inteligencia real"` has near-zero commercial search intent.
   - `Venezuela` in `rediseno-v5` Home appears only once in `heroLead` and once inside `FAQ_ITEMS[3]` (which is **unmounted from the initial DOM** until clicked!).
2. **Initial DOM Content Loss via Client State (`LabSolutions.tsx`, `LabFaq.tsx`, `LabMethodology.tsx`):**
   - `LabSolutions` (`show-1`) mounts only 1 `SolutionVisualPanel` (`agentes-ia`); the summaries and highlights of `automatizacion`, `software-ia`, and `desarrollo-web` are absent from initial SSR HTML.
   - `LabFaq` (`faq-2`) uses `AnimatePresence` with `openIndex = 0`, unmounting 4 of 5 FAQ answers from initial HTML.
   - `LabMethodology` (`how-8`) renders `shortDesc` only (drops `detail`).
   - Result: initial crawlable Home copy drops from **1,237 words** (live) to **368 tokens** (`rediseno-v5`), below the 500-word Homepage topical coverage floor.
3. **Strategic Drift vs `docs/decisiones-fijadas.md`:**
   - `docs/decisiones-fijadas.md` locks single-service positioning (automation/IA only, `/desarrollo-web` unlinked and disallowed in `robots.ts`, `oito lo hace por ti` tagline).
   - `rediseno-v5` re-expands to 4 equal pillars (including `/desarrollo-web` in `LabNavigation`, `LabSolutions`, `LabFooter`, and `LinksClient`), replaces the tagline, and leaves `layout.tsx`, `seo.ts`, `robots.ts`, `sitemap.ts`, and `public/llms.txt` on the old single-service spec.

---

## 4. Cross-Page Fact Consistency (`fact_contradictions`)

| # | Severity | Contradiction | Locations |
|---|---|---|---|
| 1 | **High** | **JSON-LD `FAQPage` vs Visible FAQs:** `buildJsonLd()` emits 6 FAQs from `src/components/Faq.tsx` (saying `"Hoy nos enfocamos 100% en automatización e IA"`), while `src/app/page.tsx` renders 5 completely different FAQs from `oitoV2Data.ts` (`FAQ_ITEMS`) where web development is a main pillar. | `src/lib/seo.ts:1,39-46`, `src/components/Faq.tsx:8-33`, `src/components/v2-lab/oitoV2Data.ts:236-257` |
| 2 | **High** | **Indexability of `/desarrollo-web`:** `desarrollo-web/page.tsx` sets `robots: { index: true, follow: true }` and is linked from nav/solutions/footer/links, while `src/app/robots.ts` disallows `/desarrollo-web` and `src/app/sitemap.ts` omits it. | `src/app/desarrollo-web/page.tsx:9`, `src/app/robots.ts:9,14`, `src/app/sitemap.ts:3-11` |
| 3 | **High** | **Instagram Handle Mismatch:** `seo.ts` JSON-LD `sameAs`, live `Footer.tsx`, and `public/llms.txt` use `https://www.instagram.com/oito.vee/`, whereas `LabFooter.tsx` links to `https://instagram.com/oitove`. | `src/lib/seo.ts:18`, `src/components/Footer.tsx:46`, `public/llms.txt:24`, `src/components/v2-lab/LabFooter.tsx:14` |
| 4 | **Medium** | **`oito recap` Cadence & Unverified Claim:** `LabNewsletter.tsx` (`news-3`) & `LinksClient.tsx` say `"cada semana"` / `"Newsletter semanal de IA"`, `LabFooter.tsx` (`foot-9`) says `"Dos entregas al mes"`, and `RecapCover.tsx` (inside live `news-3`) calls it `"El diario #1 de IA en Venezuela"` (`diario` = daily + unsubstantiated `#1`). | `src/components/v2-lab/LabNewsletter.tsx:137,197`, `src/components/v2-lab/LabFooter.tsx:83`, `src/components/v2-lab/RecapCover.tsx:67`, `src/app/links/LinksClient.tsx:65` |
| 5 | **Medium** | **Geographic & Scope Positioning:** `layout.tsx`, `seo.ts`, `public/llms.txt`, and `LabHero` target `"pymes/empresas en Venezuela"`, whereas `LabFooter.tsx` drops Venezuela entirely, `LabFaq` Q4 adds pan-Hispanic remote scope, and `docs/decisiones-fijadas.md` vs `oitoV2Data.ts` conflict on whether web dev is active or frozen. | `src/app/layout.tsx:28-30`, `src/lib/seo.ts:19-28`, `src/components/v2-lab/LabFooter.tsx:206`, `src/components/v2-lab/oitoV2Data.ts:250-251` |
| 6 | **Medium** | **Delivery Timelines & Reader Count:** `oitoV2Data.ts` cites `"2 a 4 semanas"`, `DesarrolloWebClient.tsx` cites `"1–4 semanas"` (`"1 a 2 semanas"` landing / `"2 a 4 semanas"` corporate), live `Faq.tsx` cites `"en cuestión de semanas"`, and `LabNewsletter.tsx` hardcodes `useState(640)` (`"Más de 640 lectores"`). | `src/components/v2-lab/oitoV2Data.ts:190,247`, `src/app/desarrollo-web/DesarrolloWebClient.tsx:30,92,225`, `src/components/v2-lab/LabNewsletter.tsx:22,182` |

*Consistent across codebase:* WhatsApp CTA (`https://wa.me/584241344659`) and email (`info@oitove.com`) are consistent across all checked files.

---

## 5. Page-Level Audit: `/desarrollo-web` & `/links`

### `/desarrollo-web` (`src/app/desarrollo-web/page.tsx` & `DesarrolloWebClient.tsx`)
- **Metadata:** Title `42 chars` (`"Desarrollo de páginas web a medida | oito"`) and Description `131 chars` lack the `Venezuela` geo modifier; missing `openGraph` and `twitter` metadata blocks; `robots: index, follow` conflicts with `robots.ts` disallow.
- **Headings:** Single H1 (`"Páginas web rápidas, a medida y hechas para convertir."`) + 4 H2s + 10 H3s; clean hierarchy (`0` skips), though H1 lacks `Venezuela` and `Next.js` / `empresas`.
- **Word Depth & Thin Risk:** `571` tokens (`content_quality.py`) — **below the 800-word topical coverage floor** for a Service page. Three of 4 FAQ answers are unmounted in initial DOM via `AnimatePresence`. Lacks portfolio examples/screenshots (the pharma/waste cases from `docs/roadmap.md` are omitted), pricing/scope tiers, and local Venezuela payment/hosting context.
- **JSON-LD:** Missing `Service` / `BreadcrumbList` / `FAQPage` schema.

### `/links` (`src/app/links/page.tsx` & `LinksClient.tsx`)
- **Metadata:** Title `26 chars` (`"Links y Newsletter | oito"` — under 30-char minimum) and Description `84 chars` (`"Suscríbete al newsletter semanal de IA de oito o contáctanos directo por WhatsApp."` — under 120-char minimum, flagged `brand-suffix-in-description` by `metadata_template.py`). Missing `openGraph`, `twitter`, and `robots: noindex` consideration.
- **Headings:** Single H1 (`"Noticias, tips prácticos y tendencias de IA cada semana."`) — note the H1 describes `oito recap`, not the links hub itself.
- **Word Depth & Thin Risk:** `58` tokens (`45` unique) — explicitly flagged `thin-content` by `content_quality.py`. Per Google's Oct 2026 link-shared/utility guidance, link-in-bio hubs should either carry `robots: { index: false, follow: true }` (recommended) OR be expanded into a full `/newsletter` / `/oito-recap` landing page with past issues.
- **Link Target Issue:** Links directly to `/desarrollo-web`, which is blocked in `robots.ts`.

---

## 6. Candidate Fix Kit Metadata (`04-titles-and-descriptions.csv`)

Saved to `oitove.com-audit/fixes/04-titles-and-descriptions.csv`. All 6 proposed pairs passed `metadata_template.py` (`templated: false`, `severity: none`, `site_risk: low`).

| URL | Current Title | Proposed Title (Chars) | Proposed Description (Chars) |
|---|---|---|---|
| `/` | `oito \| Automatización con IA para pymes en Venezuela` | `oito \| Automatización e IA para Empresas en Venezuela` (53) | `Partner tecnológico en Venezuela: agentes de IA, automatización de procesos y software a medida para tu empresa. Conversemos hoy por WhatsApp.` (142) |
| `/desarrollo-web` | `Desarrollo de páginas web a medida \| oito` | `Desarrollo de Páginas Web a Medida en Venezuela \| oito` (54) | `Creamos páginas web rápidas en Next.js, landing pages y web apps con IA para empresas en Venezuela. Diseño a medida listo para convertir por WhatsApp.` (150) |
| `/links` | `Links y Newsletter \| oito` | `Links Oficiales y Newsletter oito recap \| oito` (46) | `Accede a WhatsApp directo, nuestros servicios digitales en Venezuela y suscríbete gratis al resumen semanal de IA y automatización para empresas.` (145) |
| `/blog` | *(ruta planificada - no existe)* | `Blog de Automatización e IA para Empresas \| oito` (48) | `Guías prácticas, casos de uso y estrategias de Inteligencia Artificial, agentes de WhatsApp y automatización operativa para negocios en Venezuela.` (146) |
| `/agentes-ia-whatsapp` | *(ruta planificada - no existe)* | `Agentes de IA para WhatsApp y Ventas \| oito Venezuela` (53) | `Asistentes con IA conectados a tu catálogo y CRM que atienden 24/7 por WhatsApp, califican prospectos y agendan reuniones para empresas en Venezuela.` (149) |
| `/automatizacion-procesos` | *(ruta planificada - no existe)* | `Automatización de Procesos Operativos con IA \| oito` (51) | `Elimina tareas manuales en cotizaciones, cobranza, CRM y reportes integrando n8n e IA en la operación diaria de tu empresa en Venezuela.` (136) |

---

## 7. Prioritized Recommendations

1. **[P0 — Pre-deploy Blocker] Restore SEO Keyword + Geo in Home `<h1>`:** Update `LabHero.tsx` `<h1>` to include `automatización`, `IA`, and `Venezuela` (or pair `"oito lo hace por ti"` + `"Automatización e IA para empresas en Venezuela"`), preserving commercial search alignment.
2. **[P0 — Pre-deploy Blocker] Reconcile `seo.ts` JSON-LD, `robots.ts`, `sitemap.ts`, and `llms.txt`:**
   - Point `buildJsonLd()` `FAQPage` to `FAQ_ITEMS` in `oitoV2Data.ts` (or unify one FAQ source).
   - Decide `/desarrollo-web` status: if live in `rediseno-v5` nav/solutions, remove `/desarrollo-web` from `robots.ts` `disallow` and add it to `sitemap.ts`.
   - Standardize Instagram URL (`@oito.vee` vs `@oitove`) across `LabFooter.tsx`, `seo.ts`, and `llms.txt`.
3. **[P0 — E-E-A-T] Restore Case Proof & Team Visibility:** Re-enable `LabAbout` (`about-6`) with real team photos/bios and credentials, and bring back the 4 production case studies (with measurable outcomes or verified deliverables) on `/` so Experience & Authoritativeness don't collapse at launch.
4. **[P1 — Crawlability & Coverage] Mount Hidden Interactive Copy in SSR DOM:** Render all 4 `SOLUTIONS_ITEMS` descriptions and all 5 `FAQ_ITEMS` answers in the initial DOM (using CSS/accordion `details` or `hidden`/visual transitions without unmounting nodes via `AnimatePresence`) so initial crawlable content exceeds the 500-word Homepage floor.
5. **[P1 — Newsletter Factuality] Fix `oito recap` Contradictions:** Align cadence (`semanal` across `LabNewsletter`, `LabFooter`, `LinksClient`), replace `"El diario #1 de IA en Venezuela"` in `RecapCover.tsx` with an accurate, verifiable tagline, and replace hardcoded `640` with a real count or non-numeric copy.
6. **[P1 — Service & Utility Pages]:** Expand `/desarrollo-web` above 800 words (add web case examples, scope comparison table, Venezuela hosting/payment FAQs, and `openGraph`/`Service` schema); set `robots: { index: false, follow: true }` on `/links` unless expanded into a full `/oito-recap` archive hub.
