# SEO Cluster, Keyword Opportunity & Content Gap Audit — `oitove.com` + `rediseno-v5`

**Scope:** Live production (`https://oitove.com/`, 1 crawlable URL) + planned `rediseno-v5` architecture (`/`, `/agentes-ia-whatsapp`, `/automatizacion-procesos`, `/software-a-medida`, `/desarrollo-web`, `/blog` + `oito recap`).
**Data Source:** `WebSearch (zero-paid-tool fallback)` (10 bounded Spanish queries) + Stage 0 corpus (`raw/crawl-summary.json`, `raw/keyword-discovery.json`, `raw/homepage.json`).
**Score:** **52 / 100** — Strong single-page semantic foundation and clean `ProfessionalService`/`FAQPage` schema on `/`, but severely constrained by a 1-URL architecture that leaves commercial, comparison, and informational searches uncaptured.

---

## 1. Keyword Opportunity Table (20 Keywords — Zero-Paid-Tool Fallback)

> **Methodology note:** No GSC, DataForSEO, or Ahrefs metrics were supplied. All `search_volume`, `difficulty_score`, and `current_position` fields remain `null` (never fabricated). `est_difficulty`, `opportunity`, `current_ranking`, and `serp_features` are derived from 10 bounded Spanish WebSearch SERPs.

| # | Keyword | Cluster | Intent | Est. Difficulty | Opportunity | Volume / Diff. / Pos. | Current Ranking (`WebSearch`) | SERP Features Observed | Recommended Action | Target URL |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `automatización con ia para empresas en venezuela` | `hub-ia-venezuela` | Commercial | Low-Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Organic articles, agency pages, AI summaries | Optimize `/` H1, title & 4-pillar summary around partner tecnológico de IA en Venezuela | `/` |
| 2 | `consultora de inteligencia artificial venezuela` | `hub-ia-venezuela` | Commercial | Low | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Organic agency pages, local directories | Reinforce `ProfessionalService` Caracas/VE schema & methodology block on `/` | `/` |
| 3 | `ia para pymes en venezuela` | `hub-ia-venezuela` | Informational / Commercial | Low-Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Editorial guides, local tech blogs | Publish ultimate pillar guide in `/blog` linked from `/` | `/blog/guia-ia-pymes-venezuela` |
| 4 | `agentes de ia para whatsapp empresas venezuela` | `agentes-ia-whatsapp` | Transactional | Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Local VE agencies, SaaS blogs | Launch dedicated service page with RAG, audio/image parsing & human handoff | `/agentes-ia-whatsapp` |
| 5 | `chatbot con ia para whatsapp business ventas` | `agentes-ia-whatsapp` | Commercial / Transactional | High | Medium | `null` / `null` / `null` | Not in top 10 (WebSearch) | Regional SaaS (Dapta, LiveConnect), how-tos | Differentiate custom RAG + CRM sync vs rigid button chatbots | `/agentes-ia-whatsapp` |
| 6 | `automatizar whatsapp con ia pago movil y bcv` | `agentes-ia-whatsapp` | Commercial | Low | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Niche local agency articles | Build local payment validation use case + dedicated spoke guide | `/blog/automatizar-whatsapp-pago-movil-bcv` |
| 7 | `como automatizar whatsapp business con ia` | `agentes-ia-whatsapp` | Informational | High | Medium | `null` / `null` / `null` | Not in top 10 (WebSearch) | Step-by-step blogs, YouTube, SaaS | Publish step-by-step guide funneling readers to `/agentes-ia-whatsapp` | `/blog/como-automatizar-whatsapp-business-ia` |
| 8 | `automatizacion de procesos empresariales con ia` | `automatizacion-procesos` | Transactional | Medium-High | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Agency service pages, B2B blogs | Launch dedicated operational automation service page (CRM, billing, reporting) | `/automatizacion-procesos` |
| 9 | `automatizacion con n8n para empresas` | `automatizacion-procesos` | Commercial | Medium | High | `null` / `null` / `null` / `null` | Not in top 10 (WebSearch) | n8n consultancies, self-hosted guides | Highlight self-hosted n8n cost & data control on `/automatizacion-procesos` | `/automatizacion-procesos` |
| 10 | `implementar ia sin cambiar de crm` | `automatizacion-procesos` | Informational / Commercial | Low-Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Middleware/n8n articles, n8n templates | Publish n8n middleware explainer using HubSpot/Sheets/WhatsApp examples | `/blog/ia-sin-cambiar-crm-n8n` |
| 11 | `automatizar cobranza y facturacion por whatsapp` | `automatizacion-procesos` | Commercial | Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | AI collections SaaS (Dapta), B2B guides | Publish AR reminder + PDF invoice extraction guide linking to service spoke | `/blog/automatizar-cobranza-conciliacion-pymes` |
| 12 | `prospeccion outbound b2b con ia` | `automatizacion-procesos` | Informational / Commercial | Medium | Medium-High | `null` / `null` / `null` | Not in top 10 (WebSearch) | B2B SDR guides, YouTube workflows | Expand live cybersecurity/logistics B2B outbound cases into deep-dive post | `/blog/prospeccion-b2b-ia-rubrica-leads` |
| 13 | `desarrollo de software a medida venezuela` | `software-a-medida` | Transactional | Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Caracas software factories, portfolios | Launch `/software-a-medida` for internal ERPs, portals, and AI-enabled apps | `/software-a-medida` |
| 14 | `plataformas internas y portales con ia para empresas` | `software-a-medida` | Commercial | Low | Medium-High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Custom dev studios | Showcase Next.js + Supabase + AI search/summary portal architecture | `/software-a-medida` |
| 15 | `app de control de vendedores en campo gps offline` | `software-a-medida` | Commercial | Low | Medium | `null` / `null` / `null` | Not in top 10 (WebSearch) | Field-force SaaS, custom showcases | Anchor `/software-a-medida` with the pharma distributor GPS/offline case | `/software-a-medida` |
| 16 | `desarrollo web para empresas venezuela caracas` | `desarrollo-web` | Transactional | Medium-High | Medium-High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Caracas web agencies, portfolios | Reactivate `/desarrollo-web` focused on Next.js speed, SEO, and WhatsApp CRO | `/desarrollo-web` |
| 17 | `diseno de paginas web optimizadas para seo y conversion` | `desarrollo-web` | Commercial | Medium | Medium | `null` / `null` / `null` | Not in top 10 (WebSearch) | Web agency landing pages | Add Core Web Vitals, schema, and conversion architecture specs to `/desarrollo-web` | `/desarrollo-web` |
| 18 | `cuanto cuesta automatizar procesos con ia o chatbot whatsapp` | `blog-educativo-roi` | Commercial Investigation | Medium | High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Cost breakdown blogs, agency guides | Publish transparent cost-driver article (setup, Meta API, LLM tokens) | `/blog/cuanto-cuesta-automatizar-ia-whatsapp` |
| 19 | `newsletter de inteligencia artificial para negocios en espanol` | `oito-recap` | Informational / Discovery | Medium | Medium-High | `null` / `null` / `null` | Not in top 10 (WebSearch) | Newsletter roundups, listicles | Position `/blog` as the web archive of `oito recap` (El diario #1 de IA en Venezuela) | `/blog` |
| 20 | `oito automatizacion ia venezuela` | `brand` | Navigational | Low | Protect / Expand | `null` / `null` / `null` | Observed #1 (WebSearch — brand query) | Brand organic result | Expand into branded sitelinks once 4 service spokes + `/blog` are indexed | `/` |

---

## 2. PAA / Question Queries & SERP Formats

> **Data Source Label:** `WebSearch question-mining fallback + keyword-discovery.json (live Google PAA boxes hidden in WebSearch)`. All questions are tagged `inferred_question` based on observed Spanish SERP article headings, local VE buyer pain points, and `oitove.com` on-site FAQs.

| # | Question | `source_type` | Intent | Funnel Stage | Answered on Site? | Target URL | Recommended SERP Format |
|---|---|---|---|---|---|---|---|
| 1 | ¿Cuánto cuesta automatizar procesos con IA o implementar un agente en WhatsApp? | `inferred_question` | Commercial Investigation | MOFU | Partial (FAQ cites custom quote, no cost drivers) | `/blog/cuanto-cuesta-automatizar-ia-whatsapp` | Pricing breakdown + comparison table |
| 2 | ¿Cómo automatizar WhatsApp Business con IA sin perder el trato humano? | `inferred_question` | Informational / Commercial | TOFU/MOFU | Partial (in `preview-v2`, absent on live `/`) | `/agentes-ia-whatsapp` | Step-by-step guide + human handoff diagram |
| 3 | ¿Cuál es la diferencia entre WhatsApp Business App y la API oficial de WhatsApp con IA? | `inferred_question` | Commercial Investigation | MOFU | No | `/blog/whatsapp-business-app-vs-api-ia` | Side-by-side comparison table |
| 4 | ¿Cómo implementar IA en una pyme sin cambiar el CRM o las hojas de cálculo actuales? | `inferred_question` | Commercial | MOFU | Yes (brief FAQ on `/`) | `/automatizacion-procesos` | Architecture explainer + n8n middleware flow |
| 5 | ¿Por qué usar n8n en lugar de Zapier o Make para automatizaciones con IA? | `inferred_question` | Commercial Investigation | MOFU | No | `/blog/n8n-vs-make-zapier-pymes` | Cost & self-hosting comparison matrix |
| 6 | ¿Necesito tener todo digitalizado para empezar a automatizar con IA? | `inferred_question` | Commercial | BOFU | Yes (FAQ on `/` and `preview-v2`) | `/` | `FAQPage` schema + diagnostic CTA |
| 7 | ¿Pueden los agentes de IA en Venezuela validar Pago Móvil, Zelle y tasa BCV? | `inferred_question` | Commercial | MOFU/BOFU | No | `/agentes-ia-whatsapp` | Local payment workflow + FAQ item |
| 8 | ¿Cuánto tiempo tarda desarrollar e implementar una automatización o agente de IA? | `inferred_question` | Transactional | BOFU | Yes ("2 a 4 semanas" in `preview-v2` FAQ) | `/` | `FAQPage` schema |
| 9 | ¿Qué procesos repetitivos conviene automatizar primero en una pyme? | `inferred_question` | Informational | TOFU | Partial (rotating hero pills on `/`) | `/blog/primeros-procesos-automatizar-pyme` | Prioritized ROI checklist / listicle |
| 10 | ¿Cuándo conviene desarrollar software a medida con IA en lugar de usar un SaaS genérico? | `inferred_question` | Commercial Investigation | MOFU | No | `/software-a-medida` | Decision matrix + pharma field-app case |
| 11 | ¿Trabajan de forma remota en toda Venezuela o solo en Caracas? | `inferred_question` | Transactional | BOFU | Yes (FAQ on `/`) | `/` | `FAQPage` schema |
| 12 | ¿Qué incluye una página web optimizada para SEO y conversión en Venezuela? | `inferred_question` | Commercial | MOFU | No | `/desarrollo-web` | Deliverables checklist + Core Web Vitals proof |

---

## 3. Competitor Snapshot (3 Organic SERP Competitors)

**Selection Method:** Top organic domain citations observed across bounded Spanish WebSearch queries for Venezuela AI automation, WhatsApp AI agents, and custom dev/software.

| Dimension | `oitove.com` (Target) | Smart Site (`smartsite.com.ve`) | Caracas Development (`caracasdevelopment.com`) | Dapta (`dapta.ai`) |
|---|---|---|---|---|
| **Observed In** | Brand SERP (`oitove.com`) | `agentes ia whatsapp empresas venezuela chatbot` | `desarrollo web y software a medida empresas venezuela caracas` | `como automatizar whatsapp...` & `prospeccion/cobranza ia` |
| **Landing Pages** | 1 live page (`/`). 4 service spokes + `/blog` planned in `rediseno-v5`. | Dedicated service framing for WhatsApp AI & RAG cores. | Multi-service pages (software factory, automation, AI agents). | Dedicated vertical landing pages (ventas, cobranza, WhatsApp) + blog. |
| **Content Depth** | 1,310 words on `/`; crisp narrative + 4 cases, zero supporting articles. | Explains RAG anti-hallucination, PDF/catalog quoting, <2s replies. | Balances Caracas corporate software heritage with AI automation. | Deep TOFU/MOFU guides ranking across regional Spanish queries. |
| **Proof & Trust** | 4 anonymised production cases (no logos/metrics yet); tech stack in v2. | Technical architecture specs and enterprise/mid-market positioning. | Regional LatAm + Caracas agency credibility. | Quantified SaaS positioning, case metrics, and platform branding. |
| **Schema & Geo** | Strong `ProfessionalService` (Caracas/VE) + `WebSite` + `FAQPage` JSON-LD. | Local `.com.ve` ccTLD geo signal. | Strong Caracas local relevance across software queries. | Broad LatAm Spanish reach (less Venezuela-specific). |
| **Tools / Assets** | WebGL Threads hero, `oito recap` cover, WhatsApp-only CTA. | RAG catalog connectors & live CRM/inventory sync. | Full-cycle discovery/UX/QA software delivery assets. | Self-serve/managed platform demos + rich educational funnel. |
| **Pricing Clarity** | Custom quote via WhatsApp; no tiers or cost-driver breakdown. | Enterprise/consultative quote. | Project-based custom quotes. | Clearer platform/tier framing vs agency retainers. |

*Secondary local competitors noted in SERPs:* `agentesve.com`, `chabetech.com`, `tabersil.com`, `gixlabs.com`.

---

## 4. Content Gap Matrix

| Priority | Topic | Gap Type | Funnel Stage | Why It Matters | Recommended Format | Effort | Target URL(s) |
|---|---|---|---|---|---|---|---|
| **P0** | Dedicated service spokes for the 4 v2 pillars | Commercial / Architecture Gap | BOFU | A single `/` URL cannot rank well for WhatsApp AI agents, n8n workflows, custom AI software, and web dev simultaneously. | `landing-page` (x4) | Medium | `/agentes-ia-whatsapp`, `/automatizacion-procesos`, `/software-a-medida`, `/desarrollo-web` |
| **P0** | Venezuela-specific WhatsApp payments (Pago Móvil, Zelle, tasa BCV) | Local Market Gap | MOFU | Generic LatAm SaaS ignores Venezuelan currency/payment friction; owning this niche builds immediate local conversion intent. | `how-to` + landing section | Low-Medium | `/agentes-ia-whatsapp` + `/blog/automatizar-whatsapp-pago-movil-bcv` |
| **P1** | Cost drivers & ROI expectations (`¿Cuánto cuesta...?`) | Commercial Investigation Gap | MOFU | Prospects search pricing before starting a WhatsApp chat; transparent breakdown (setup vs Meta API vs LLM tokens) pre-qualifies leads. | `explainer` | Low | `/blog/cuanto-cuesta-automatizar-ia-whatsapp` |
| **P1** | n8n middleware ("IA sin cambiar tu CRM") | Technical Differentiation Gap | MOFU | Operationalizes oito's key promise into searchable architecture content for HubSpot/Sheets/ERP owners. | `explainer` | Low | `/blog/ia-sin-cambiar-crm-n8n` |
| **P1** | Public `/blog` hub & `oito recap` web editions | TOFU / GEO Authority Gap | TOFU | Publishing `oito recap` issues on `/blog` instead of email-only builds indexable topical authority and LLM citations. | Editorial Hub + `listicle` | Medium | `/blog` |
| **P1** | Automated collections (cobranza) & accounting reconciliation | Use-Case Gap | MOFU | Dapta dominates LatAm cobranza queries; Venezuelan pymes face high manual AR/invoice load. | `how-to` | Low | `/blog/automatizar-cobranza-conciliacion-pymes` |
| **P1** | Named client cases + quantified outcomes | E-E-A-T / Proof Gap | BOFU | Current 4 cases are anonymised without metrics or screenshots; even 2 named or quantified cases raise trust and AI citability. | Case Study blocks | Medium | `/#casos` + service spokes |
| **P2** | WhatsApp Business App vs Official Meta Cloud API + IA | Informational Comparison Gap | TOFU/MOFU | Educates pyme owners on ban risks and multi-agent limits of the free app before they buy. | `comparison` | Low | `/blog/whatsapp-business-app-vs-api-ia` |
| **P2** | B2B AI Outbound Prospecting (RAG + 0–100 scoring rubric) | Use-Case Deep Dive Gap | MOFU | Translates oito's live cybersecurity & logistics broker cases into high-intent B2B search assets. | `explainer` | Low | `/blog/prospeccion-b2b-ia-rubrica-leads` |
| **P2** | Custom AI software vs off-the-shelf SaaS decision guide | Commercial Framing Gap | MOFU | Qualifies buyers for `/software-a-medida` anchored by the pharma field-force GPS/offline app. | `comparison` | Low | `/software-a-medida` |

---

## 5. Hub-and-Spoke Content Architecture (`rediseno-v5`)

> **Word-count note:** Word ranges below are **topical coverage floors** (pillar guides: 2,500–4,000 words; blog spokes: 1,200–1,800 words; commercial service spokes: 900–1,500 words) to ensure semantic completeness—not direct Google ranking targets.

```text
                        [ / (HUB: Partner Tecnológico de IA en Venezuela) ]
                         /          |              |             \            \
   [ /agentes-ia-whatsapp ] [ /automatizacion-procesos ] [ /software-a-medida ] [ /desarrollo-web ] [ /blog (oito recap) ]
             |                          |                                                    |
    Cluster 1: WhatsApp IA     Cluster 2: n8n & Ops                               Pillar: /blog/guia-ia-pymes-venezuela
     - como-automatizar-wa      - ia-sin-cambiar-crm-n8n                           Cluster 3: Costos, ROI & oito recap
     - wa-pago-movil-bcv        - cobranza-conciliacion-pymes                       - cuanto-cuesta-automatizar-ia
     - wa-app-vs-api-ia         - prospeccion-b2b-ia-rubrica                        - primeros-procesos-pyme
                                - n8n-vs-make-zapier-pymes                          - recap-semanal-ia-archivo
```

### A. Commercial Architecture & Cannibalization Boundaries

| URL | Role | Primary Keyword | Template | Core Scope (No Overlap) | Mandatory Outbound Links |
|---|---|---|---|---|---|
| `/` | Brand Hub | `automatización con ia para empresas en venezuela` | `landing-page` | Positioning, 4-pillar overview (`show-1`), tech stack (`sp-9`), 3-step methodology (`how-8`), `oito recap` signup, general FAQ | Links to all 4 service spokes + `/blog` |
| `/agentes-ia-whatsapp` | Commercial Spoke 1 | `agentes de ia para whatsapp empresas venezuela` | `landing-page` | Meta Cloud API, RAG catalog/FAQ agents, audio/image handling, Pago Móvil/BCV, human handoff | `/` + `/automatizacion-procesos` + Cluster 1 posts |
| `/automatizacion-procesos` | Commercial Spoke 2 | `automatizacion de procesos empresariales con ia` | `landing-page` | n8n orchestration, CRM sync without migration, B2B outbound, cobranza, PDF/report extraction | `/` + `/agentes-ia-whatsapp` + `/software-a-medida` + Cluster 2 posts |
| `/software-a-medida` | Commercial Spoke 3 | `desarrollo de software a medida venezuela` | `landing-page` | Internal platforms, client portals, custom ERP/CRM modules with AI, field-force GPS/offline apps | `/` + `/automatizacion-procesos` + `/desarrollo-web` |
| `/desarrollo-web` | Commercial Spoke 4 | `desarrollo web para empresas venezuela caracas` | `landing-page` | High-converting corporate sites, Next.js speed/CWV, technical SEO, WhatsApp-first conversion | `/` + `/software-a-medida` + `/blog/guia-ia-pymes-venezuela` |
| `/blog` | Editorial Hub (`oito recap`) | `newsletter de inteligencia artificial para negocios en espanol` | Editorial Hub | Web archive of `oito recap` + topical clusters for Venezuelan pymes | `/` + Pillar guide + all cluster spokes |

### B. Initial Blog Pillar & Cluster Map (`/blog`)

1. **Editorial Pillar Page:** `/blog/guia-ia-pymes-venezuela` (`ultimate-guide`, 2,500–4,000 words)
   - Primary keyword: `ia para pymes en venezuela`
   - Links bidirectionally to `/` and every cluster post + all 4 service spokes.
2. **Cluster 1 — Agentes de IA y Ventas por WhatsApp** (links to `/agentes-ia-whatsapp`):
   - `/blog/como-automatizar-whatsapp-business-ia` (`how-to`, 1,200–1,800w)
   - `/blog/automatizar-whatsapp-pago-movil-bcv` (`how-to`, 1,200–1,800w)
   - `/blog/whatsapp-business-app-vs-api-ia` (`comparison`, 1,200–1,800w)
3. **Cluster 2 — Automatización Operativa, n8n y CRM** (links to `/automatizacion-procesos`):
   - `/blog/ia-sin-cambiar-crm-n8n` (`explainer`, 1,200–1,800w)
   - `/blog/automatizar-cobranza-conciliacion-pymes` (`how-to`, 1,200–1,800w)
   - `/blog/prospeccion-b2b-ia-rubrica-leads` (`explainer`, 1,200–1,800w)
   - `/blog/n8n-vs-make-zapier-pymes` (`comparison`, 1,200–1,800w)
4. **Cluster 3 — Costos, ROI y `oito recap`** (links to `/` & `/blog`):
   - `/blog/cuanto-cuesta-automatizar-ia-whatsapp` (`explainer`, 1,200–1,800w)
   - `/blog/primeros-procesos-automatizar-pyme` (`listicle`, 1,200–1,800w)
   - `/blog/recap-semanal-ia-venezuela-archivo` (`listicle`, 1,200–1,800w — recurring `oito recap` index)

### C. Internal Linking & Anti-Cannibalization Rules

- **Bidirectional Hub/Pillar Links:** Every service spoke links back to `/` in intro/breadcrumb and to its paired `/blog` cluster; every blog spoke links to `/blog/guia-ia-pymes-venezuela`, its target commercial spoke, and 2 sibling spokes within body paragraphs (minimum 3 incoming internal links per page, 0 orphan pages, reachable within 2 clicks from `/`).
- **Anchor Text Diversity:** Keep exact-match keyword anchors under 40% of internal links to any target URL; mix descriptive Spanish anchors (e.g., *"agentes de IA en WhatsApp"*, *"validación de Pago Móvil"*, *"flujos en n8n sin cambiar tu CRM"*).
- **Zero Cannibalization Check:** Every URL owns a distinct primary keyword and intent (`landing-page` for transactional service queries vs `how-to`/`comparison`/`explainer` for `/blog` queries).
