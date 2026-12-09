# Local SEO Audit — `https://oitove.com/` & `rediseno-v5`

**Audit Date:** 2026-12-09  
**Target:** Live `https://oitove.com/` + `rediseno-v5` codebase (`c:\Users\sebastian.castro\Documents\oito\Pagina web\landing page v5`)  
**Business Type:** Service Area Business (SAB) — 100% remote operation anchored in Caracas, Venezuela  
**Industry Vertical:** B2B AI Automation, Software & Web Development Studio (`ProfessionalService`)

---

## Local SEO Score: 38 / 100

| Dimension | Weight | Score | Weighted | Key Driver |
|---|---:|---:|---:|---|
| GBP Signals | 25% | 35 | 8.75 | GBP checklist exists & unfinished; no verified GBP presence in web index; no review/GBP links on-site; IG handle mismatch in `LabFooter.tsx` |
| Reviews & Reputation | 20% | 10 | 2.00 | Zero visible client reviews, testimonials, ratings, or `aggregateRating` schema; live site has 5 empty client logo placeholders |
| Local On-Page SEO | 20% | 60 | 12.00 | Strong `Venezuela` + `es_VE` signals on `/`, but zero visible `Caracas` on any page; `/desarrollo-web` has zero VE/Caracas signals and 307-redirects live; `/links` live lacks VE copy |
| NAP Consistency & Citations | 15% | 45 | 6.75 | Core NAP (`oito`, `+584241344659`, `info@oitove.com`, `Caracas, VE`) clean on `/`; `LabFooter.tsx` breaks IG handle (`@oitove` vs `@oito.vee`); 0 third-party citations indexed |
| Local Schema Markup | 10% | 65 | 6.50 | Valid `ProfessionalService` SAB schema on `/` (street address omitted), but missing recommended props (`openingHoursSpecification`, `priceRange`, `image`), `FAQPage` mismatch in `rediseno-v5`, and 0 schema on `/desarrollo-web` & `/links` |
| Local Link & Authority Signals | 10% | 20 | 2.00 | Zero indexed external citations, B2B directories, or local VE authority links; brand search surfaces `oits.com.ve` collision |
| **Total** | **100%** | — | **38.0** | **38 / 100** |

> **Ranking Context (Whitespark 2026 / Search Atlas / Sterling Sky):** Primary GBP category is the #1 pack factor (193) and wrong category is the #1 negative factor (176); proximity drives 55.2% of ranking variance (outside direct control, and for SABs Google ranks from the hidden verification address in Caracas rather than listed service areas); dedicated service pages are the #1 local organic factor and #2 AI visibility factor; 3 of the top 5 AI visibility factors are citation-related.

---

## 1. Business Type & Vertical Detection

- **Business Type:** **Service Area Business (SAB)** — no street address published (`src/lib/seo.ts:20-26`), explicit remote service copy (`"Trabajamos 100% remoto"`, `"Pymes en Venezuela, remoto y en español"`), WhatsApp-first CTA (`https://wa.me/584241344659`), and `docs/gbp-checklist.md` confirms hiding street address while setting service area to `Caracas` + `Venezuela`.
- **Industry Vertical:** **B2B Technology / AI Automation & Web Development** (`ProfessionalService`). Nearest local SEO playbook parallel is B2B professional services (dedicated service pages, named local service areas, entity clarity, B2B directories, verified Google reviews).

---

## 2. NAP Consistency Audit (`oito`, `+584241344659`, `info@oitove.com`, `Caracas, VE`)

| Element | `src/lib/seo.ts` (JSON-LD) | Live `/` (`raw/homepage.html`) | `rediseno-v5` `/` (`LabHero`/`LabFooter`) | `rediseno-v5` `/desarrollo-web` | `/links` (Live vs `rediseno-v5`) | `docs/gbp-checklist.md` | Status |
|---|---|---|---|---|---|---|---|
| **Name** | `oito` | `oito` | `oito` | `oito` | `oito` | `oito` | Consistent |
| **Phone / WA** | `+584241344659` | `wa.me/584241344659` (no visible `+58...` text) | `wa.me/584241344659` (no visible `+58...` text) | `wa.me/584241344659` (no visible `+58...` text) | `wa.me/584241344659` (no visible `+58...` text) | `+58 424-1344659` | Partial (href only; add readable `+58 424-1344659` in footer) |
| **Email** | `info@oitove.com` | `info@oitove.com` | `info@oitove.com` | `info@oitove.com` (`LabFooter`) | **Missing** | Not listed | Missing on `/links` |
| **Location (SAB)** | `Caracas, VE` (no street) | `Venezuela` (no `Caracas` visible) | `Venezuela` (no `Caracas` visible) | **None** (0 VE / 0 Caracas) | Live: **None** / v5: `Venezuela` | `Caracas` + `Venezuela` (street hidden) | `Caracas` invisible on all pages; `/desarrollo-web` unlocalized |
| **Instagram (`sameAs`)** | `https://www.instagram.com/oito.vee/` | `https://www.instagram.com/oito.vee/` | **`https://instagram.com/oitove`** (`LabFooter.tsx:14`) | **`https://instagram.com/oitove`** (`LabFooter.tsx:14`) | Not shown | `https://www.instagram.com/oito.vee/` | **CRITICAL MISMATCH** in `LabFooter.tsx` |

**Key NAP Findings:**
1. **Critical Instagram handle conflict (`LabFooter.tsx:14`):** `rediseno-v5` links to `https://instagram.com/oitove`, whereas `src/lib/seo.ts:18`, `src/components/Footer.tsx:46`, `public/llms.txt:24`, and `docs/gbp-checklist.md:18` use `https://www.instagram.com/oito.vee/`. Deploying `rediseno-v5` as-is splits brand entity signals.
2. **SAB address compliance:** `src/lib/seo.ts:22-26` correctly omits `streetAddress` and outputs `addressLocality: "Caracas"`, `addressCountry: "VE"`.
3. **Human-readable phone/city gap:** Neither live nor `rediseno-v5` prints `+58 424-1344659` or `Caracas, Venezuela` as visible text in the footer; phone only exists inside `https://wa.me/584241344659` links and JSON-LD.

---

## 3. Local Signals Comparison: Live vs `rediseno-v5` (`/`, `/desarrollo-web`, `/links`)

| Route | Live (`https://oitove.com`) | `rediseno-v5` Codebase | Gap / Risk |
|---|---|---|---|
| **`/`** | HTTP 200. Title, Meta, `og:locale: es_VE`, H1 (`Venezuela`), FAQ (`¿Trabajan en toda Venezuela?`), Footer (`Venezuela`), `ProfessionalService` schema (`Caracas, VE`). | Same metadata (`layout.tsx`), `LabHero` (`empresas en Venezuela`), `RecapCover` (`IA en Venezuela`), `oitoV2Data` FAQ (`Venezuela`). `LabAbout` (with `"desde Venezuela"`) is commented out (`page.tsx:40`). | **High:** `page.tsx` calls `buildJsonLd()`, which pulls `FAQS` (6 items) from `Faq.tsx` instead of `FAQ_ITEMS` (5 items) from `oitoV2Data.ts` rendered by `LabFaq`. |
| **`/desarrollo-web`** | **HTTP 307 redirect to `/`** (not live yet). | HTTP 200 page (`DesarrolloWebClient.tsx` + `page.tsx`). **0 mentions of `Venezuela` or `Caracas`** anywhere in `<title>`, `<meta description>`, H1, body, or `WEB_FAQ`. **0 JSON-LD blocks.** Excluded from `src/app/sitemap.ts`. | **High:** Dedicated service page is the #1 local organic factor, yet `/desarrollo-web` has zero geo targeting, zero schema, and is absent from `sitemap.xml`. |
| **`/links`** | HTTP 200 (`X-Matched-Path: /links`). **0 visible mentions of `Venezuela` or `Caracas`** (only inherited `og:description`). **0 JSON-LD.** | `LinksClient.tsx:56` adds `"Soluciones con IA · Venezuela"`. Still **0 `Caracas`**, **0 `info@oitove.com`**, **0 JSON-LD**, excluded from `sitemap.ts`. | **Medium:** Add `Caracas, Venezuela`, `info@oitove.com`, Instagram `@oito.vee`, and `Organization`/`ContactPoint` reference or `LabFooter`. |

---

## 4. GBP Readiness & `ProfessionalService` Schema Validation

### GBP Readiness (`docs/gbp-checklist.md`)
- **Detected / Ready:** Exact brand name (`oito`), SAB configuration plan (hide street, set `Caracas` + `Venezuela`), primary category guidance (`Consultor de automatización` / fallback `Empresa de software`), 750-char description, canonical URL `https://oitove.com`, phone `+58 424-1344659`, IG `https://www.instagram.com/oito.vee/`, asset `public/logo_oito.png` verified present.
- **Missing / Action Needed:**
  - All 7 items in `docs/gbp-checklist.md` remain unchecked (`[ ]`).
  - No GBP / Google Maps profile appeared in `search_web` queries for `"oito" "Caracas"` or `"oitove.com"`.
  - No Google review CTA, review widget, or GBP link (`g.page` / Maps CID) on the website.
  - Note: Check `Consultor de automatización` availability in Spanish GBP taxonomy before saving; `Empresa de software` (`Software company`) or `Consultor de informática` (`IT consultant`) are established GBP categories in Venezuela.

### `ProfessionalService` Schema Validation (`src/lib/seo.ts`)
- **Valid & Present on `/`:**
  - `@type: "ProfessionalService"` (valid `LocalBusiness` subtype; not deprecated).
  - `@id: "https://oitove.com/#org"`, `name`, `url`, `logo` (`public/logo_oito.png` exists), `email`, `telephone`, `sameAs`, `areaServed` (`Country: Venezuela`), `address` (`PostalAddress` with `addressLocality: "Caracas"`, `addressCountry: "VE"`, omitting `streetAddress` for SAB privacy).
- **Missing / Broken:**
  - **Missing recommended properties:** `openingHoursSpecification`, `priceRange` (e.g. `"$$"`), `image` (separate from `logo`), `hasOfferCatalog` / `makesOffer` (linking AI automation + web development services).
  - **`areaServed` precision:** Add explicit `City` (`Caracas`, with `sameAs: "https://www.wikidata.org/wiki/Q1533"`) alongside `Country` (`Venezuela`, `sameAs: "https://www.wikidata.org/wiki/Q717"`).
  - **`FAQPage` desync in `rediseno-v5`:** `seo.ts` imports `FAQS` from `Faq.tsx` instead of `FAQ_ITEMS` from `oitoV2Data.ts`.
  - **Missing on `/desarrollo-web` and `/links`:** Neither page emits JSON-LD (`Service` + `provider: { "@id": "https://oitove.com/#org" }` + `BreadcrumbList` needed on `/desarrollo-web`).

---

## 5. Reviews & Citations Snapshot

- **Reviews Health:** **0 visible reviews**, **0 ratings**, **no `aggregateRating` or `review` schema** (live `/` has 5 empty `"Client logo placeholder"` boxes; `rediseno-v5` replaced them with tech-stack icons). No automated or manual Google review link exists on `/`, `/desarrollo-web`, or `/links` (even though one solution pill advertises `"Reseñas: pide y gestiona reseñas en automático"`).
- **Citations Presence (via `search_web`):**
  - **Google Index:** `oitove.com` is indexed with title, `info@oitove.com`, and `+58 424-1344659`.
  - **Instagram / Social / Directories:** **0 indexed profiles** found for `oito.vee`, `oitove`, or `oitove.com` on Instagram, LinkedIn, Facebook, Clutch, Sortlist, Yelp, BBB, Páginas Amarillas VE, or Cylex VE.
  - **Entity Collision Risk:** Search for `"oito" "automatización" "Venezuela" -site:oitove.com` surfaced `oits.com.ve`, underscoring why `oito` needs strong entity disambiguation (`sameAs`, LinkedIn Company, Clutch, local VE directories, GBP).

---

## 6. Top 10 Prioritized Actions

1. **[Critical]** Fix `LabFooter.tsx:14` Instagram URL from `https://instagram.com/oitove` to `https://www.instagram.com/oito.vee/` before deploying `rediseno-v5`.
2. **[Critical]** Complete and verify all steps in `docs/gbp-checklist.md` at `business.google.com` (name `oito`, SAB hidden street, `Caracas` + `Venezuela` service area, verified primary category, `+58 424-1344659`, `https://oitove.com`, `public/logo_oito.png` + team/work photos).
3. **[High]** Localize `/desarrollo-web` (`src/app/desarrollo-web/page.tsx` & `DesarrolloWebClient.tsx`) for `Venezuela` / `Caracas` in `<title>`, `<meta description>`, H1/subcopy, and FAQ, and add `Service` + `BreadcrumbList` JSON-LD referencing `https://oitove.com/#org`.
4. **[High]** Fix `src/lib/seo.ts` `FAQPage` source in `rediseno-v5` to use `FAQ_ITEMS` from `oitoV2Data.ts` (matching `LabFaq` on `/`) instead of legacy `FAQS`.
5. **[High]** Add `/desarrollo-web` and `/links` to `src/app/sitemap.ts` (currently only lists `https://oitove.com`).
6. **[High]** Launch a Google Review acquisition workflow for existing clients (the 4–6 production cases) to reach 5–10+ Google reviews with steady velocity and owner replies, then add real client testimonials/logos + `aggregateRating` only once verifiable reviews exist.
7. **[Medium]** Enrich `ProfessionalService` in `src/lib/seo.ts` with `openingHoursSpecification`, `priceRange`, `image`, `hasOfferCatalog`, and Wikidata `sameAs` on `areaServed` (`Caracas` + `Venezuela`).
8. **[Medium]** Make visible SAB NAP consistent in `LabFooter.tsx` (`foot-8`, `foot-9`, `foot-14`) and `LinksClient.tsx`: show `"Caracas, Venezuela (100% remoto)"`, readable `+58 424-1344659`, and `info@oitove.com`.
9. **[Medium]** Build foundational Tier 1 & B2B/VE citations with identical NAP (`oito`, `+58 424-1344659`, `info@oitove.com`, `https://oitove.com`, `Caracas, VE`): LinkedIn Company Page, Instagram `@oito.vee` (ensure public/indexable), Clutch.co, Sortlist, GoodFirms, Cylex VE, Páginas Amarillas VE, Apple Business Connect.
10. **[Low]** Consider un-commenting/completing `LabAbout` (`TEAM_MEMBERS` in `src/app/page.tsx`) with real team details and `"desde Caracas, Venezuela"` copy to reinforce E-E-A-T and entity trust.

---

## Limitations

- **No DataForSEO MCP data was supplied:** Live Google Business Profile attributes, Google Maps pack/geo-grid rankings, competitor radius data, and paid citation database coverage could not be verified directly; all external visibility checks relied on `search_web` and on-page/codebase inspection.
- **`search_web` coverage:** Zero third-party directory results indicates non-indexed or absent citations, not guaranteed absence of unindexed profiles (e.g., private or newly created social accounts).
- **Live vs Staging Split:** `https://oitove.com/desarrollo-web` currently returns HTTP 307 to `/` on production because `rediseno-v5` has not been deployed yet.
