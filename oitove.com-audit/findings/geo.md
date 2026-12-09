# GEO / AI Search Readiness Audit — `oitove.com` (Live & Pre-Deploy `rediseno-v5`)

**Audit Date:** 2026-12-09  
**Recheck Date (+30 days):** 2027-01-08  
**Surfaces Audited:**
- **Live Production:** `https://oitove.com/` (Stage 0 corpus: `raw/homepage.html`, `raw/homepage.json`, `raw/robots.txt`, `raw/crawl-summary.json`, `raw/page-checks.json`)
- **Pre-Deploy Codebase (`rediseno-v5`):** `src/app/page.tsx`, `src/components/v2-lab/*`, `src/app/desarrollo-web/*`, `src/app/links/*`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`, `public/llms.txt`

---

## 1. GEO / AI Search Readiness Score (Heuristic Checklist Only)

> *Note: This score is a heuristic checklist across reachability, structural readability, multi-modal signals, entity authority, and technical accessibility. It is NOT a predicted AI citation rate or ranking guarantee.*

| Dimension | Weight | Live (`oitove.com`) | Pre-Deploy (`rediseno-v5`) | Key Driver |
|---|---:|---:|---:|---|
| Citability | 25% | 62 / 100 | 42 / 100 | `rediseno-v5` unmounts 3/4 solutions in `show-1` and 4/5 FAQ answers in `faq-2` |
| Structural Readability | 20% | 68 / 100 | 54 / 100 | Live splits H1 letter-by-letter (`o i t o`); `rediseno-v5` hides accordion/tab content from DOM |
| Multi-Modal Content | 15% | 20 / 100 | 55 / 100 | Live has 0 `<img>` tags; `rediseno-v5` adds 7 raster visuals with alt text |
| Authority & Brand Signals | 20% | 42 / 100 | 38 / 100 | Near-zero off-site footprint; `rediseno-v5` introduces FAQ JSON-LD & IG handle mismatches |
| Technical Accessibility | 20% | 65 / 100 | 58 / 100 | `robots.ts` blocks `/desarrollo-web` (actively linked in `rediseno-v5`); missing `OAI-SearchBot`/`Claude-SearchBot` |
| **Weighted Total** | **100%** | **54 / 100** | **49 / 100** | Shipping `rediseno-v5` without SSR/robots fixes causes a net **-5 pt** regression |

---

## 2. AI Crawler Access Matrix (`robots.txt` & `src/app/robots.ts`)

Both live `/robots.txt` and `src/app/robots.ts` output identical rules:
- `User-Agent: *` → `Allow: /`, `Disallow: /design-system`, `Disallow: /desarrollo-web`
- `User-Agent: GPTBot, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended` → `Allow: /`, `Disallow: /design-system`, `Disallow: /desarrollo-web`
- No RSL 1.0 (`License:` directive or `rsl.xml`) configured.

### A. Search-Citability Crawlers (Governs Live AI Search Inclusion)

| Crawler | Platform / Capability Governed | Explicit Rule? | Effective Access (`/`) | Effective Access (`/desarrollo-web`) | Status / Notes |
|---|---|---|---|---|---|
| `OAI-SearchBot` | OpenAI / ChatGPT Search citability | No (falls back to `*`) | Allowed | **Blocked** | Add explicit `OAI-SearchBot` block; remove `/desarrollo-web` disallow |
| `Claude-SearchBot` | Anthropic / Claude Search citability | No (falls back to `*`) | Allowed | **Blocked** | Replace non-standard `Claude-Web` with `Claude-SearchBot` |
| `PerplexityBot` | Perplexity Search & citations | Yes | Allowed | **Blocked** | Blocked from `/desarrollo-web` |
| `Googlebot` | Google Search, AI Overviews & AI Mode | No (falls back to `*`) | Allowed | **Blocked** | Blocked from `/desarrollo-web` even though page has `index, follow` |
| `Applebot` | Apple Siri, Spotlight & Safari discovery | No (falls back to `*`) | Allowed | **Blocked** | Blocked from `/desarrollo-web` |

### B. Model Training & Grounding Crawlers (Separate from Search Citability)

| Crawler | Capability Governed | Explicit Rule? | Effective Access (`/`) | Effective Access (`/desarrollo-web`) | Notes |
|---|---|---|---|---|---|
| `GPTBot` | OpenAI model training (NOT ChatGPT Search) | Yes | Allowed | **Blocked** | Allowed on `/` |
| `ClaudeBot` | Anthropic model training (NOT Claude Search) | Yes | Allowed | **Blocked** | Allowed on `/` |
| `Google-Extended` | Gemini/Vertex training & grounding + Search gen-AI model training (NOT AI Overviews inclusion) | Yes | Allowed | **Blocked** | Allowed on `/` |
| `CCBot` | Common Crawl dataset training | No (falls back to `*`) | Allowed | **Blocked** | Optional block if training opt-out desired |
| `Applebot-Extended` | Apple Intelligence training only (NOT Siri/Spotlight) | No (falls back to `*`) | Allowed | **Blocked** | Optional block if training opt-out desired |
| `Claude-Web` | Legacy / non-standard Anthropic token | Yes (`src/app/robots.ts:12`) | Allowed | **Blocked** | Non-standard; replace with `Claude-SearchBot` |

**Critical Technical Bug in `rediseno-v5`:** `src/app/robots.ts` disallows `/desarrollo-web`, while `oitoV2Data.ts` (`NAV_LINKS`, `SOLUTIONS_ITEMS`, `FOOTER_COLUMNS`) and `LinksClient.tsx` actively link to `/desarrollo-web`, and `src/app/desarrollo-web/page.tsx` sets `robots: { index: true, follow: true }`. Additionally, `src/app/sitemap.ts` only emits `https://oitove.com`, omitting `/desarrollo-web` and `/links`.

---

## 3. `llms.txt` Audit (`https://oitove.com/llms.txt` & `public/llms.txt`)

- **Status:** Present (`HTTP 200`, `1,364` bytes, `text/plain; charset=utf-8`), identical between live and `public/llms.txt`. No prompt-injection or AI-gaming instructions detected.
- **Content Staleness vs `rediseno-v5`:**
  - Line 5 still says `(landing única, en español)` despite `rediseno-v5` adding `/desarrollo-web` and `/links`.
  - Lines 7–18 list the old v1/v4 services and 4 anonymized case studies (ciberseguridad, logística B2B, farmacéutica) instead of the 4 `rediseno-v5` solution pillars (`Agentes de IA para ventas y atención`, `Automatización de procesos operativos`, `Plataformas y software a medida con IA`, `Desarrollo de páginas web`), `oito recap`, and `/links`.
- **Scoring & Google Policy Clarification:** Per Google's **Generative AI Optimization Guide** (published May 15, 2026; verified in `raw/seo-updates.json`), `llms.txt` is **ignored by Google Search** and carries **ZERO weight** in this AI Search Readiness score. Updating it is purely low-effort hygiene for third-party LLM fetchers.

---

## 4. Passage-Level Citability & SSR Analysis

### Live (`https://oitove.com/`)
- **SSR Status:** `is_spa: false`, `X-Nextjs-Prerender: 1`, `extracted_text` = 5,624 chars (~1,237–1,310 words total).
- **Strengths:** All 4 case studies (in `CasesShowcase` static fallback `<ul>`) and all 6 FAQ answers (in native `<details>`) are present in initial SSR HTML.
- **Weaknesses:**
  - Hero `<h1>` splits `"oito"` into 4 `<span>` letters, yielding `"o i t o lo hace por ti Automatización con IA..."` in DOM parsers.
  - Most copy blocks are 15–45 word marketing blurbs rather than self-contained 130–170 word answer passages; H2s are poetic (`"El tiempo no se recupera, los ingresos sí"`) rather than query-aligned; zero external source citations.

### Pre-Deploy (`rediseno-v5`)
1. **`LabSolutions` (`variant="show-1"` in `src/components/v2-lab/LabSolutions.tsx:223-295`):**
   - Renders only `selectedItem` (`SOLUTIONS_ITEMS[0]`, `"Agentes de IA para ventas y atención"`) inside `<AnimatePresence mode="wait">`.
   - The `summary` and 3 `highlights` for **3 of the 4 core offerings** (`automatizacion`, `software-ia`, `desarrollo-web`) are trapped in React client state and **never exist in SSR HTML** until a user hovers or clicks.
2. **`LabFaq` (`variant="faq-2"` in `src/components/v2-lab/LabFaq.tsx:116-157`) & `DesarrolloWebClient.tsx` (`lines 416-428`):**
   - Both use `{isOpen && (<motion.div>...</motion.div>)}` inside `<AnimatePresence>` with only index `0` open by default.
   - **4 of 5** Home FAQ answers and **3 of 4** `/desarrollo-web` FAQ answers are **completely unmounted from the DOM** on initial load (regression from live `<details>`).
3. **`LabAbout` (`src/app/page.tsx:7,40`):** Commented out, removing all author/founder/entity bio copy (`Sebastián Castro`, `TEAM_MEMBERS`) from SSR HTML.
4. **Removed Case Studies:** `rediseno-v5` drops the 4 concrete case studies (`n8n`, `RAG`, `0-100 scoring`, `field sales app`), removing specific entity/tooling proof from the homepage.
5. **Client-Only Counter (`LabLiveCounter.tsx`):** Renders `0 segundos` / `0` leads / `0` propuestas / `0` facturas in initial SSR HTML.

---

## 5. Search & Entity Grounding Check (WebSearch Proxy)

> **Methodology & Point-in-Time Disclaimer:** This section is a **Search & Entity Grounding Check (WebSearch Proxy)** executed via Google/Vertex WebSearch on `2026-12-09`. It is **not** a paid assistant scraper snapshot (no DataForSEO, SE Ranking, or Profound API data was supplied), so no fabricated numeric platform scores are reported. LLM and AI-search responses are non-deterministic, model-dependent, and vary by geography and session; this 6-query check is directional evidence only. **Scheduled Recheck Date:** `2027-01-08`.

| # | Query (Verbatim) | Query Type | Appeared | Domain Cited | Sources Cited (Observed) | Factual Errors / Notes |
|---|---|---|---|---|---|---|
| 1 | `oitove.com` | Brand | `true` | `true` | `oitove.com` | None observed (reflects live v1/v4 copy: automation, tracking app, B2B sales pipelines) |
| 2 | `oito automatizacion venezuela` | Brand | `true` | `true` | `oitove.com` | None observed (accurately summarizes n8n lead qualification & outbound prospecting from live site) |
| 3 | `oito lo hace por ti OR oito automatización con IA venezuela` | Brand | `true` | `true` | `oitove.com`, `agenciagarvil.com` | None observed for `oito`; generic competitor/agency link (`agenciagarvil.com`) also surfaced |
| 4 | `agentes de ia whatsapp venezuela` | Category | `false` | `false` | `answerforme.io`, `agentesve.com`, `solveitvzla.com`, `hapwork.ai`, `chabetech.com`, `solutions-em.com`, `noebot.com`, `altic.com.ve`, `estudioideas.com.br`, `digianalisis.com`, `bimsoluciones.com`, `liveconnect.chat` | `oito` / `oitove.com` absent for primary category query |
| 5 | `automatizacion de procesos con ia pymes venezuela` | Category | `false` | `false` | `gruposoluciones360.com`, `crececonbnc.com`, `g-talent.net`, `unisoftland.com`, `negociosgestionados.com`, `chabetech.com`, `miraylabs.com`, `consein.com`, `infoguia.com`, `nevox.pro`, `caf.com` | `oito` / `oitove.com` absent for core ICP query |
| 6 | `desarrollo web nextjs caracas venezuela` | Use-Case | `false` | `false` | `codesignve.com`, `workana.com`, `maxajans.com`, `devtop.io`, `innowise.com`, `somosmada.com`, `witrey.com`, `aitordominguez.com`, `wavect.io` | `oito` absent; `/desarrollo-web` is currently blocked in `robots.txt` |

---

## 6. Off-Site Entity Consistency Matrix & Brand Mention Analysis

Brand mentions on high-correlation third-party surfaces (YouTube ~0.737, Reddit, Wikipedia/Wikidata, LinkedIn, GitHub) strongly drive AI citations (vs. weak ~0.266 Domain Rating correlation). Currently, `oito` has **near-zero indexed off-site entity presence** and internal handle contradictions:

| Platform | URL / Handle Checked | Links to Canonical Site? | Name Match | Facts Status | Notes |
|---|---|---|---|---|---|
| Instagram (JSON-LD `sameAs` & `llms.txt`) | `https://www.instagram.com/oito.vee/` | Unverified (not indexed) | Split (`oito.vee` vs `oitove`) | Missing in search | `site:instagram.com/oito.vee` returned 0 indexed results |
| Instagram (`LabFooter.tsx:14` in `rediseno-v5`) | `https://instagram.com/oitove` | Contradicts `sameAs` | **Mismatch** (`oitove` vs `oito.vee`) | **Contradiction** | Footer points to `/oitove` while `seo.ts` & `llms.txt` point to `/oito.vee/` |
| LinkedIn | `site:linkedin.com "oito" venezuela OR "oitove"` | No | N/A | Missing | No indexed company or founder page; omitted from `sameAs` |
| GitHub | `site:github.com "oitove" OR "oito.vee"` | No | N/A | Missing | No indexed organization/repo presence; omitted from `sameAs` |
| YouTube | `"oito.vee" OR "oitove" youtube` | No | N/A | Missing | No indexed channel (strongest AI citation signal at ~0.737) |
| X / Twitter & Directories | WebSearch brand queries | No | N/A | Missing | Absent from Clutch, GoodFirms, InfoGuia, Product Hunt, Crunchbase |
| Google Business Profile (GBP) | `"oito" "Caracas" automatización` | No | N/A | Unverified | `seo.ts` comment notes private GBP SAB, but no GBP listing surfaced in WebSearch |
| Wikipedia / Wikidata | Brand search | No | N/A | Missing (neutral) | Expected for early-stage SMB agency; do not fabricate notability |

### Internal Fact & Schema Contradictions (`fact_contradictions`)
1. **Instagram Handle Split:** `src/lib/seo.ts:18` & `public/llms.txt:24` declare `https://www.instagram.com/oito.vee/`, whereas `src/components/v2-lab/LabFooter.tsx:14` links to `https://instagram.com/oitove`.
2. **FAQPage Schema vs Visible FAQ (`rediseno-v5`):** `src/lib/seo.ts:1,41` generates `FAQPage` JSON-LD from `src/components/Faq.tsx` (`FAQS`, 6 old questions including `"como la app de rastreo... que ves en los casos"`), while `src/app/page.tsx` renders `LabFaq` using `FAQ_ITEMS` (5 completely different questions, and no case studies section).
3. **Newsletter Cadence & Claims Mismatch (`rediseno-v5`):** `LabNewsletter.tsx` (`news-3`) states `"Newsletter semanal de IA"` and `"Más de 640 lectores"` (hardcoded initial state `useState(640)`), `LabFooter.tsx` (`foot-9`) states `"Dos entregas al mes"`, and `RecapCover.tsx:67` claims `"El diario #1 de IA en Venezuela"` (unsubstantiated superlative + contradicts weekly/biweekly cadence).

---

## 7. Platform Readiness Summary (Qualitative + WebSearch Proxy)

*(Numeric platform visibility scores are intentionally omitted because no DataForSEO, SE Ranking, or Profound assistant scraper data was provided.)*

- **Google AI Overviews / AI Mode:** Strong technical SSR foundation on `/` and valid JSON-LD, but zero non-branded visibility in WebSearch Proxy, `/desarrollo-web` blocked in `robots.ts`, and `rediseno-v5` hides 3/4 solutions and 4/5 FAQs behind JS state.
- **ChatGPT Search:** `OAI-SearchBot` falls back to `*` (allowed on `/`, blocked on `/desarrollo-web`), but missing explicit `OAI-SearchBot` declaration and weak off-site entity corroboration limit non-branded retrieval.
- **Perplexity:** `PerplexityBot` explicitly allowed on `/` (blocked on `/desarrollo-web`), but absence of self-contained 130–170 word factual passages, case proof, and third-party directory/social citations prevents category citations.
- **Bing Copilot:** Relies on Bing index and entity consistency; missing `sameAs` authority links (LinkedIn/GitHub/GBP) and `sitemap.ts` omission of `/desarrollo-web` & `/links` limit discovery.

---

## 8. Top 5 Highest-Impact Recommendations

| Priority | Action | Effort | Surface | Expected Impact |
|---:|---|---|---|---|
| **1** | **Render all 4 solutions (`LabSolutions`) and all FAQ answers (`LabFaq`, `DesarrolloWebClient`) in SSR DOM** (use CSS `hidden`/grid reveal or native `<details>` instead of conditional React unmounting). | Medium (1–2h) | `Codebase/CMS` | Restores 100% of core service & FAQ text for crawlers and AI fetchers before deploying `rediseno-v5`. |
| **2** | **Fix `src/app/robots.ts` & `src/app/sitemap.ts`:** Remove `/desarrollo-web` from `disallow`, add explicit `OAI-SearchBot` & `Claude-SearchBot` `Allow: /` rules (replace `Claude-Web`), and add `/desarrollo-web` & `/links` to `sitemap.ts`. | Low (20m) | `Codebase/CMS` | Unblocks the new Next.js web development landing page for search & AI citability crawlers. |
| **3** | **Resolve Schema & Entity Contradictions in `rediseno-v5`:** Sync `buildJsonLd()` `FAQPage` with `FAQ_ITEMS` (plus add `Service`/`FAQPage` on `/desarrollo-web`), unify the Instagram handle (`oito.vee` vs `oitove`) across `LabFooter.tsx` & `seo.ts`, and remove `"El diario #1..."` / mismatched cadence copy. | Low (30m) | `Codebase/CMS` | Eliminates Google structured-data policy risk and entity-resolution split. |
| **4** | **Build Off-Site Entity Footprint & Update `sameAs`:** Create/index LinkedIn Company Page, GitHub org, YouTube channel, and verified GBP/local directories (e.g., InfoGuia, Clutch) with consistent `"oito — Automatización con IA para pymes en Venezuela"` bio and canonical `https://oitove.com` link; add all active URLs to `sameAs`. | Medium (3–5h) | `Off-Site Accounts` | Directly addresses the 0/3 non-branded category visibility gap via high-correlation entity signals. |
| **5** | **Add Self-Contained Answer Passages & Keep Case Proof on Home (`rediseno-v5`):** Restore anonymized case outcomes with concrete metrics/tooling and add concise 100–150 word answer blocks under question-style H2/H3 headings (plus refresh `public/llms.txt` as low-weight hygiene). | Medium (2–3h) | `Codebase/CMS` | Improves passage extraction for `"agentes de ia whatsapp venezuela"` and `"automatizacion pymes venezuela"`. |
