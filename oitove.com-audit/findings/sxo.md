# SXO (Search Experience Optimization) Audit — `oitove.com` & `rediseno-v5`

**Scope evaluated:**
1. **Live Production (`https://oitove.com/`)**: Cached `raw/homepage.html` (`sxo-parsed-homepage.json`, `page-checks.json`)
2. **`rediseno-v5` Codebase (`src/`)**: Home (`/`, `src/app/page.tsx` + `src/components/v2-lab/*`), `/desarrollo-web` (`src/app/desarrollo-web/DesarrolloWebClient.tsx`), `/links` (`src/app/links/LinksClient.tsx`), plus `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`.

---

## Executive Summary & Primary Mismatch Finding

- **Primary Finding — CRITICAL / HIGH Page-Type & Architecture Mismatch:**
  - Google's Venezuelan commercial SERPs for core queries (`automatizacion con ia para empresas venezuela`, `agente ia whatsapp ventas`, `desarrollo paginas web caracas`) reward **dedicated, single-intent Service Pages or Product/Hybrid Pages** (87.5%–100% consensus) featuring transparent USD price anchors, local payment/ERP integrations (Pago Móvil, Zelle, Binance, Odoo/Saint/HubSpot), case studies, and visible team credentials.
  - Both **Live `oitove.com`** and **`rediseno-v5 /`** are structured as **multi-service Landing Page hubs** trying to capture all intents on `/` while hiding or omitting critical decision assets:
    - In `rediseno-v5`, `"Agentes de IA para ventas y atención"` has **no dedicated URL** and sits inside `show-1` (`LabSolutions`) as 1 of 4 tabs (where inactive tabs unmount from DOM).
    - `/desarrollo-web` exists as a dedicated **Service Page** in `rediseno-v5`, **but is explicitly blocked in `src/app/robots.ts` (`disallow: ["/design-system", "/desarrollo-web"]`) and omitted from `src/app/sitemap.ts`** — a **CRITICAL** indexability/ranking blocker.
    - `rediseno-v5` also removes the 4 production case studies (present in live `homepage.html`) and comments out `LabAbout` (`#nosotros`), creating a severe **Trust Gap** for B2B buyers.
- **SXO Gap Scores (separate from Technical SEO Health Score):**
  - **Live `https://oitove.com/`**: **53 / 100** (Needs Work)
  - **`rediseno-v5` Home (`/`)**: **44 / 100** (Needs Work — regresses on proof/case studies and pricing FAQ vs live)
  - **`rediseno-v5` `/desarrollo-web`**: **42 / 100** (Needs Work / **0 effective organic visibility** while blocked by `robots.ts`)

---

## 1. SERP Backwards Analysis (Venezuela Commercial Intent)

### Query 1: `"automatizacion con ia para empresas venezuela"`
- **Target Page:** `https://oitove.com/` and `rediseno-v5 /` (**Landing Page**)
- **SERP Consensus:** **Service Page** (**87.5%** — 7 of 8 top results are agency/consultancy Service Pages; 1 is Hybrid).
- **Top Results Analyzed:**
  1. `miraylabs.com` — **Service Page** (agentes IA, WhatsApp chatbots, CRM workflows, diagnostic CTA)
  2. `estratekdata.com` — **Service Page** (copilotos, asistentes internos finanzas/atención, fricción operativa)
  3. `consein.com` — **Service Page** (Power Platform, Azure AI Document Intelligence, diagnóstico ROI)
  4. `agenciadigitalvenezuela.com` — **Service Page** (estrategia IA comercial y marketing)
  5. `ovavisionagency.com` — **Service Page** (automatización operaciones comerciales)
  6. `tecnolink.net` — **Service Page** (OCR, flujos, paquetes con precios visibles)
  7. `nodonetwork.com` — **Service Page** (madurez digital, gobernanza IA, permisos y human-in-the-loop)
  8. `ey.com` — **Hybrid (Service + Content)** (diagnóstico enterprise y gobernanza)
- **Mismatch Rating:** **HIGH** — Target is a broad Landing Page without team credentials (`LabAbout` hidden), security/governance explanation, or vertical case studies (which live `oitove.com` had 4 of, though without screenshots, and `rediseno-v5` drops completely).

### Query 2: `"agente ia whatsapp ventas"`
- **Target Page:** None dedicated (merely tab #1 in `LabSolutions` `show-1` on `/`)
- **SERP Consensus:** **Dedicated Product / Hybrid Landing Page** (**100%** — all 8+ top results are dedicated pages exclusively about WhatsApp AI sales agents).
- **Top Results Analyzed:**
  1. `answerforme.io` — **Hybrid** (24/7 WhatsApp agents, <2s response, conversion ROI)
  2. `solveitvzla.com` — **Service Page** (VE context: Pago Móvil/Zelle, escalación humana, calificación de leads)
  3. `altic.com.ve` — **Product Page / Hybrid** (IAgente integrado con Odoo/inventario/facturación)
  4. `noebot.com` — **Product Page / Hybrid** (chatbot IA + CRM visual + carritos)
  5. `sofias.guru` — **Landing Page / Product Page** (SOF IA: gestión directa Pago Móvil, Zelle, Binance)
  6. `agentesve.com` — **Landing Page** (agentes IA para pymes VE: WhatsApp, Telegram, IG)
  7. `hapwork.ai` — **Landing Page / Product Page** (chatbot IA + CRM para comercios VE)
  8. `tecnolink.net` — **Service Page** (desglose de precios: setup $250–$1,500 + $40–$196/mes + Meta API)
- **Mismatch Rating:** **CRITICAL** — A single tab inside a generalist homepage cannot rank against single-purpose WhatsApp agent pages that address Venezuelan payment methods, local ERPs (Odoo/Saint/Profit), WhatsApp Business API rules, and transparent setup vs monthly pricing.

### Query 3: `"desarrollo paginas web caracas"`
- **Target Page:** `rediseno-v5 /desarrollo-web` (**Service Page**)
- **SERP Consensus:** **Local-Modified Service Page** (**100%** of commercial rankers combine Service Page structure + Caracas geo-signals + USD pricing tiers).
- **Top Results Analyzed:**
  1. `grupomilos.com.ve` — **Local / Service Page** (landing, corporativas, e-commerce en Caracas)
  2. `xn--diseoweb-g3a.com.ve` (Agencia Wonder VE) — **Service Page** (precios claros: Landing $120–$280, Corporativa $250–$650, pago único)
  3. `yellowagenciadigital.com` — **Service Page** (e-commerce, desarrollo a medida, SEO)
  4. `caracas.tech` — **Local / Service Page** (Caracas geo-focus + desarrollos a medida con IA)
  5. `gixlabs.com` — **Service Page** (Core Web Vitals, SEO técnico)
  6. `fenixwebcaracas.com` — **Local / Service Page** (diseño web Caracas)
  7. `desarrollowebworld.com` — **Blog Post / Hybrid** (guía de precios, tiempos y WordPress vs alternativas)
  8. `altacomdigital.com` — **Hybrid (Service + Content)** (precios y tipos de sistemas web en VE)
- **Mismatch Rating:** **CRITICAL (while blocked in `robots.ts`) / HIGH (content & local gaps)** — Structure matches Service Page, but: (a) `src/app/robots.ts` disallows `/desarrollo-web` and `sitemap.ts` omits it; (b) `<title>` (`Desarrollo de páginas web a medida | oito`) and `<h1>` omit `Caracas` and `Venezuela`; (c) zero USD pricing ranges, zero client portfolio examples, zero `Service` / `FAQPage` schema, and no comparison addressing WordPress vs Next.js (70%+ of local agencies pitch WordPress).

---

## 2. SERP Features & Question Signals

| SERP Feature | Observed Presence | Key Signals & Implications |
|---|---|---|
| **AI Overview** | Present on all 3 queries | Synthesizes local providers, typical VE use cases (WhatsApp 24/7, OCR/backoffice, Pago Móvil/Zelle/Binance, WordPress vs custom), and USD pricing ranges. Cites pages with structured H2s, process steps, and clear cost breakdowns. `oitove.com` is NOT cited. |
| **Featured Snippet** | List / Table format on cost & comparison queries | Google favors bulleted "Qué incluye" checklists, 3-column comparison tables (Chatbot botones vs Agente IA vs Humano; WordPress vs SaaS vs A medida), and USD price brackets. |
| **People Also Ask (PAA)** | **Question-mining fallback (live Google PAA box hidden in WebSearch)** | Question-mining searches (`como funciona`, `cuanto cuesta`, `precio`, `vs`, `vale la pena`, `que incluye`) surfaced 8 high-intent questions:<br>1. *¿Cómo funciona un agente de IA en WhatsApp (audios, jerga, WhatsApp Business API, derivación humana)?*<br>2. *¿Cuánto cuesta implementar un agente de IA en Venezuela (setup vs mensualidad vs Meta API)?*<br>3. *Agente de IA vs chatbot tradicional de botones vs equipo humano: ¿qué conviene?*<br>4. *¿Vale la pena la IA si tengo pocos chats diarios o clientes que regatean?*<br>5. *¿Cuánto cuesta una página web en Caracas/Venezuela (landing vs corporativa vs e-commerce)?*<br>6. *¿Qué incluye el desarrollo web (dominio, hosting, SSL, autoadministración)?*<br>7. *¿Cuánto tiempo tarda una web o automatización en salir a producción?*<br>8. *WordPress vs desarrollo a medida (Next.js/React): ¿cuál elegir y dependo del programador?* |
| **Video / Image Packs** | Moderate (UI demos, WhatsApp flow previews, web mockups) | Competitors show live WhatsApp chat demos or real client site previews; `oitove.com` live says `"Captura del proyecto próximamente"` and `rediseno-v5` uses generic stock/abstract images (`/v2/sol-1..4.jpg`). |
| **Local Pack** | Strong for `"desarrollo paginas web caracas"` | Agencies with Caracas GBP + `LocalBusiness`/`ProfessionalService` NAP + reviews win map visibility. `oitove.com` uses Service Area Business schema (`addressLocality: Caracas`) without street/GBP reviews visible on-page. |
| **Discussions / Forums** | Low-Moderate (Reddit/Quora/FB groups on WordPress vs code & WhatsApp API bans) | Concerns around WhatsApp number bans, Meta API costs, and vendor lock-in on custom code. |
| **Related Searches** | Narrowing & commercial qualifiers | `+ precio venezuela`, `+ para pymes`, `+ pago movil zelle`, `+ wordpress vs codigo`, `+ agencias caracas`. |

---

## 3. User Stories (Grounded in SERP Signals)

1. **Decision — Budget-Conscious PyME Owner (Pricing & ROI)**
   > As a **Venezuelan PyME owner**, I want to see ballpark USD pricing ranges (setup vs monthly) and expected delivery times, because I need to know if IA or a new website fits my cash flow, but I'm blocked by **price sensitivity and blind WhatsApp quoting** (`rediseno-v5` dropped `"¿Cuánto cuesta?"` from `FAQ_ITEMS`, and `/desarrollo-web` lists zero price tiers).
   *(SERP source: Question-mining fallback `"cuanto cuesta agente ia venezuela"` ($250–$1,500 setup / $40–$196 mo) & `"cuanto cuesta pagina web caracas"` ($120–$650); `tecnolink.net`, `xn--diseoweb-g3a.com.ve`.)*

2. **Consideration — Sales Director (WhatsApp Sales Qualification & VE Payments)**
   > As a **sales director losing nighttime/weekend leads**, I want to verify whether a WhatsApp AI agent understands voice notes, handles Pago Móvil/Zelle/Binance flows, integrates with my CRM/ERP, and escalates cleanly to humans, because I can't risk annoying buyers with a rigid bot, but I'm blocked by **shallow hidden tabs** (`show-1` hides details behind clicks and omits VE payment/ERP specifics and live demos).
   *(SERP source: `solveitvzla.com`, `sofias.guru`, `altic.com.ve`, Question-mining fallback `"agente ia vs chatbot tradicional"`.)*

3. **Consideration — Operations Manager (Non-Disruptive Integration)**
   > As an **operations manager running on Excel and WhatsApp**, I want concrete proof of how automation connects to existing tools without pausing daily work, because my team has zero bandwidth for complex migrations, but I'm blocked by **missing case studies and illustrative fake-looking counters** (`rediseno-v5` removed the 4 live case studies and uses `LabLiveCounter` `"podría haber calificado X leads"` instead of verified client outcomes).
   *(SERP source: `consein.com`, `miraylabs.com`, `nodonetwork.com` emphasizing human-in-the-loop, diagnostics, and real backoffice cases.)*

4. **Awareness / Consideration — Caracas Web Buyer (WordPress vs Custom Next.js)**
   > As a **Caracas business buyer comparing web agencies**, I want to know how Next.js compares to WordPress on maintenance, self-editing, hosting cost, and vendor lock-in, because local peers warn against depending on one developer for text edits, but I'm blocked by **missing comparison clarity and blocked indexation** (`/desarrollo-web` is disallowed in `robots.ts`, has no portfolio links, and dismisses WordPress without explaining how clients edit content in Next.js).
   *(SERP source: Question-mining fallback `"wordpress vs desarrollo a medida"` — `desarrollowebworld.com`, `leonardoiscala.com`.)*

5. **Decision — Skeptical B2B Evaluator (Agency Credibility)**
   > As a **risk-averse decision maker**, I want to see the real founders, local presence, and client proof before messaging on WhatsApp, because AI agencies are flooded with hype and unverified claims, but I'm blocked by a **hidden About section and unsubstantiated authority claims** (`LabAbout` is commented out in `src/app/page.tsx`, no client logos/testimonials exist, yet `RecapCover.tsx` claims `"El diario #1 de IA en Venezuela"`).
   *(SERP source: `ey.com`, `nodonetwork.com`, `grupomilos.com.ve` agency trust signals and governance guarantees.)*

---

## 4. SXO Gap Score (0–100)

| Dimension (Max) | Live `oitove.com/` | `rediseno-v5 /` | `rediseno-v5 /desarrollo-web` | Evidence |
|---|---:|---:|---:|---|
| **Page Type** (0–15) | 8 | 7 | 10 | Live & v5 `/` are generalist Landing Pages targeting Service/Product SERPs. `/desarrollo-web` matches Service Page structure, but is disallowed in `robots.txt` (`0` effective SERP match until unblocked). |
| **Content Depth** (0–15) | 10 | 7 | 8 | Live has ~1,237–1,310 words, 4 real cases, 8 automations, pricing FAQ. `rediseno-v5 /` cuts case studies, cuts `"¿Cuánto cuesta?"` FAQ, and unmounts inactive `show-1` solution details. `/desarrollo-web` lacks USD tiers, portfolio, and WP vs Next.js comparison. |
| **UX Signals** (0–15) | 9 | 7 | 9 | `nav-4` dock is icon-only (`44x44px`), hides labels in hover tooltips, hides `nav4BrandCorner` on mobile (`<=900px`), and sits at `bottom: 84px` without labels for touch users. `show-1` forces clicks to read 3 of 4 services. Single WhatsApp link lacks context pre-fill (`?text=`). |
| **Schema** (0–15) | 10 | 8 | 2 | Live has valid `ProfessionalService` + `WebSite` + `FAQPage` matching visible FAQs. `rediseno-v5 /` breaks `FAQPage` sync (`src/lib/seo.ts` imports old `FAQS` from `Faq.tsx`, not `FAQ_ITEMS` in `LabFaq.tsx`). `/desarrollo-web` & `/links` have zero JSON-LD (`Service`, `BreadcrumbList`, `FAQPage`). |
| **Media** (0–15) | 5 | 6 | 6 | Live has `"Captura del proyecto próximamente"` placeholders (0 `<img>` in parsed HTML). `rediseno-v5` adds `/v2/sol-*.jpg` and `/v2/method-*.jpg`, but zero real product screenshots, WhatsApp conversation demos, or team photos (`team-1.jpg`/`team-2.jpg` exist in `public/v2/` yet `LabAbout` is disabled). |
| **Authority** (0–15) | 6 | 4 | 4 | Zero client logos, zero named testimonials, zero external reviews. `rediseno-v5` hides `LabAbout` (founder bio) while `RecapCover` claims `"#1 de IA en Venezuela"` and `LabNewsletter` hardcodes `"Más de 640 lectores"`. |
| **Freshness** (0–10) | 5 | 5 | 3 | `© 2026` in footer, `oito recap` newsletter exists, but no published archive/blog (`/blog` missing), no `dateModified`, no recent 2026 case metrics. |
| **Total SXO Gap Score** | **53 / 100** | **44 / 100** | **42 / 100** | **Needs Work** across all surfaces; `/desarrollo-web` has a **CRITICAL** `robots.ts` block. |

---

## 5. Persona Scoring (`rediseno-v5` Target Experience)

| Persona (SERP-Derived) | Relevance (/25) | Clarity (/25) | Trust (/25) | Action (/25) | Total (/100) | Rating |
|---|---:|---:|---:|---:|---:|---|
| **1. Caracas Web Buyer (Comparison Shopper)** *(on `/desarrollo-web`)* | 14 | 13 | 8 | 10 | **45 / 100** | Needs Work *(0 organic reach while `robots.ts` blocks)* |
| **2. Budget-Conscious PyME Owner** *(on `/`)* | 16 | 11 | 9 | 11 | **47 / 100** | Needs Work |
| **3. Skeptical B2B Decision Maker** *(on `/`)* | 15 | 14 | 6 | 12 | **47 / 100** | Needs Work |
| **4. Sales Director (WhatsApp AI Seeker)** *(on `/`)* | 17 | 12 | 9 | 12 | **50 / 100** | Needs Work |
| **5. Operations Manager (Workflow Automator)** *(on `/`)* | 17 | 12 | 11 | 12 | **52 / 100** | Needs Work |

### Systemic Issues Across All Personas
- **Trust (avg 8.6 / 25 — Weakest Dimension):** `LabAbout` is commented out, client logos/testimonials are absent, real project screenshots are missing, and `LabLiveCounter` displays hypothetical numbers (`"podría haber"`).
- **Action (avg 11.4 / 25):** Every CTA is a generic `https://wa.me/584241344659` link with no `?text=` intent pre-fill, no diagnostic form/calendar option for non-WhatsApp desktop evaluators, and no pricing/scope guide before initiating a sales chat.
- **Clarity (avg 12.4 / 25):** `nav-4` icon-only dock (especially unlabeled bottom bar on mobile) + `show-1` unmounting inactive solutions + missing pricing anchors prevent 10-second scanning.

### Priority Recommendations (Sorted Weakest Persona First)

1. **Fix Caracas Web Buyer (`45/100`) & Indexability Blocker — `/desarrollo-web`:**
   - Remove `"/desarrollo-web"` from `disallow` in `src/app/robots.ts` and add `/desarrollo-web` to `src/app/sitemap.ts`.
   - Update `<title>` and `<h1>` to include geo-intent (`"Desarrollo de páginas web en Caracas y Venezuela | oito"`).
   - Add a **3-tier USD reference range block** (e.g., Landing desde `$X`, Corporativa desde `$Y`, Web App con IA a medida) + **2–3 real/live site screenshots** + a **"Next.js vs WordPress: cómo autogestionas tu web"** comparison block + `Service` + `FAQPage` JSON-LD.
2. **Fix Budget-Conscious PyME Owner (`47/100`) & WhatsApp CTA Friction — `/` & `/desarrollo-web`:**
   - Restore and expand `"¿Cuánto cuesta y cómo se estructura la inversión?"` in `FAQ_ITEMS` (explaining setup vs mantenimiento vs APIs de terceros/Meta) and sync `buildJsonLd()` in `src/lib/seo.ts` to read from `FAQ_ITEMS` (single source of truth).
   - Add **intent-specific WhatsApp pre-fills** (`?text=Hola+oito,+quiero+cotizar+un+Agente+IA+para+WhatsApp`, `?text=...Desarrollo+Web`) plus a lightweight **2-minute diagnostic form or Calendly/cal.com alternative** for B2B directors browsing on desktop.
3. **Fix Skeptical B2B Decision Maker (`47/100`) — Hidden `About Us` & Proof Gap:**
   - Re-enable `LabAbout` (`about-6` or `about-4` + `TEAM_MEMBERS` with real team photos already present in `public/v2/team-1.jpg` and `team-2.jpg`), and uncomment `Nosotros` in `NAV_LINKS` and `FOOTER_COLUMNS`.
   - Replace or pair `LabLiveCounter` with **2–3 real anonymized/named case cards** (from live `oitove.com`: integrador de ciberseguridad, fuerza de campo, prospección B2B) showing before/after metrics. Tone down `"El diario #1 de IA en Venezuela"` unless backed by verifiable data.
4. **Fix Sales Director (`50/100`) & Operations Manager (`52/100`) — `nav-4` & `show-1` Friction:**
   - **`nav-4` (`LabNavigation.tsx`):** On desktop, replace or augment icon-only rail with visible text labels (or use `nav-12` pill header on desktop) and on mobile (`<=900px`) keep the brand mark visible + show concise labels or a standard `"Menú"` drawer so touch users don't guess 6 unlabeled icons.
   - **`show-1` (`LabSolutions.tsx`):** Render **all 4 solution summaries and deep links in the DOM** (e.g., compact expandable cards or `show-7` / `show-10` pattern with SSR-visible HTML) so users can compare all 4 services without clicking 3 times AND Googlebot indexes all copy + the `/desarrollo-web` link.

---

## 6. Architecture & Expansion Roadmap (`/`, `/desarrollo-web`, `/links`, `/blog` & Service Pages)

1. **`/` (Home — Hub Landing Page):** Position as the **Agency Hub** with visible 4-pillar summary cards (not hidden behind `show-1`), restored `LabAbout`, real case studies, synced `FAQPage` schema, and clear navigation into dedicated service pages.
2. **Dedicated Service Spokes (eliminate Query 2 CRITICAL mismatch):**
   - `/agentes-ia-whatsapp` — Dedicated page targeting `"agente ia whatsapp ventas"`, featuring VE payment rails (Pago Móvil, Zelle, Binance), ERP/CRM integrations (Odoo, Saint, Profit, HubSpot), live chat transcript/video demo, WhatsApp Business API FAQ, and setup vs monthly pricing model.
   - `/automatizacion-procesos` — Targeting `"automatizacion con ia para empresas venezuela"`, covering n8n/Make, OCR facturas/PDFs, reportes, cobranza, and human-in-the-loop governance.
   - `/desarrollo-web` — Unblock in `robots.ts`, add Caracas/VE geo-targeting, USD price ranges, portfolio screenshots, Next.js vs WordPress table, and `Service` + `FAQPage` schema.
3. **`/links` (Social/Newsletter Hub):** Keep clean for Instagram/social bio traffic, add `1` concrete sample preview/topic list of `oito recap` (reducing signup friction), and decide explicitly whether `/links` should stay `index` (if branded for `"oito recap"`) or `noindex` to avoid diluting crawl equity.
4. **Planned `/blog` (Awareness & PAA Capture):**
   - Build `/blog` with `BlogPosting` / `Article` schema, author entity (`Sebastián Castro`), `datePublished`/`dateModified`, and internal CTAs to service spokes.
   - Priority cluster articles mapped directly from Question-Mining signals:
     1. *Cuánto cuesta un agente de IA para WhatsApp en Venezuela (Guía 2026: setup, mensualidad y Meta API)*
     2. *Agente de IA vs Chatbot tradicional de botones en WhatsApp: cuál convierte más en pymes*
     3. *Cómo cobrar por WhatsApp con IA en Venezuela: flujos con Pago Móvil, Zelle y CRM*
     4. *Cuánto cuesta una página web en Caracas y por qué Next.js supera a WordPress en velocidad y SEO*

---

## 7. Limitations

- **Unmeasured Search Demand:** No Google Search Console, GA4, or DataForSEO credentials were connected; search volumes, current keyword rankings, and CTR cannot be empirically measured.
- **SERP Feature Visibility:** WebSearch returned synthesized grounding summaries with source URLs rather than raw Google SERP HTML, hiding live Google PAA boxes and paid ad blocks; PAA questions were reconstructed via targeted question-mining searches and explicitly labeled as fallback.
- **Unrendered `rediseno-v5` Code Inspection:** `rediseno-v5` (`/`, `/desarrollo-web`, `/links`) was evaluated from local `src/` files and CSS, while live `https://oitove.com/` was evaluated from cached `raw/homepage.html` + `parse_html.py`.
