# Schema & Structured Data Audit — `https://oitove.com/` & `rediseno-v5`

**Schema Score:** **52 / 100** (pre-deploy `rediseno-v5` readiness; live v1 standalone: 65 / 100)  
**Scope:** Live production HTML (`raw/homepage.html`, `raw/homepage.json`, `raw/seo-updates.json`) + pre-deploy codebase (`src/lib/seo.ts`, `src/app/page.tsx`, `src/components/Faq.tsx`, `src/components/v2-lab/oitoV2Data.ts`, `src/app/desarrollo-web/page.tsx`, `src/app/links/page.tsx`).

---

## 1. Detection Results

| Surface | Format | Detected `@type` Nodes | Status |
| :--- | :--- | :--- | :--- |
| Live `https://oitove.com/` (`raw/homepage.html`) | JSON-LD (1 block, 2,634 bytes) | `ProfessionalService`, `WebSite`, `FAQPage` (6 `Question` + `Answer`), `Country`, `PostalAddress` | Valid JSON-LD syntax; Microdata: 0, RDFa: 0 |
| `rediseno-v5` `/` (`src/app/page.tsx` + `src/lib/seo.ts`) | JSON-LD (1 block via `buildJsonLd()`) | `ProfessionalService`, `WebSite`, `FAQPage` (imports stale `FAQS` from `src/components/Faq.tsx`) | **CRITICAL DOM MISMATCH** |
| `rediseno-v5` `/desarrollo-web` (`src/app/desarrollo-web/page.tsx`) | None | — | **ZERO JSON-LD** |
| `rediseno-v5` `/links` (`src/app/links/page.tsx`) | None | — | **ZERO JSON-LD** |

---

## 2. Validation Results & Key Findings

### CRITICAL — `FAQPage` Schema-to-DOM Mismatch in `rediseno-v5`
- **Location:** `src/lib/seo.ts` (lines 1, 39–46) vs `src/app/page.tsx` (lines 9, 46–48) & `src/components/v2-lab/LabFaq.tsx` (line 6).
- **Detail:** `src/lib/seo.ts` still imports `FAQS` from the legacy `src/components/Faq.tsx` (6 v1 questions: *"¿Cuánto cuesta?"*, *"¿Y si todavía no sé qué necesito?"*, etc.). However, `src/app/page.tsx` renders `<LabFaq variant="faq-2" />`, which renders `FAQ_ITEMS` from `src/components/v2-lab/oitoV2Data.ts` (5 completely different v2 questions: *"¿Qué hace exactamente oito como partner tecnológico?"*, etc.).
- **Impact:** Deploying `rediseno-v5` as-is will serve `FAQPage` structured data that does not exist anywhere in the visible DOM, violating Google's structured data guidelines against mismatched/hidden content and eroding AI entity trust.

### INFO / STRATEGIC — `FAQPage` Rich Results Retired (2026-05-07)
- **Source:** `raw/seo-updates.json` (`2026-05-07`: *"FAQ rich results stopped appearing in Google Search on May 7, 2026"*).
- **Detail:** `FAQPage` no longer produces Google Search rich results for any site. Any AI/GEO citation benefit from `FAQPage` is unconfirmed.
- **Recommendation:** Prioritize `ProfessionalService` + `Service`/`OfferCatalog` + `WebSite` + `WebPage` + `BreadcrumbList` (as implemented in the generated fix files). If `FAQPage` is retained for optional LLM/GEO context, it **must** source from `FAQ_ITEMS` in `oitoV2Data.ts` (never `FAQS`) — or be removed cleanly.

### HIGH — Zero Structured Data on `/desarrollo-web` and `/links`
- **`/desarrollo-web`:** Dedicated commercial service page with 3 service tiers (`WEB_FORMATS`), 3 process steps, and 4 FAQs, yet emits **0 JSON-LD blocks** (missing `Service`, `OfferCatalog`, `WebPage`, `BreadcrumbList`). Note also a crawlability conflict: `src/app/desarrollo-web/page.tsx` declares `robots: { index: true, follow: true }` and the footer/nav link to it, while `src/app/robots.ts` and live `robots.txt` currently contain `Disallow: /desarrollo-web`.
- **`/links`:** Public newsletter/link hub (`oito recap`) emits **0 JSON-LD blocks** (missing `WebPage` and `BreadcrumbList`).

### MEDIUM — Missing Recommended Properties on `ProfessionalService` & Homepage Graph
1. **Missing `image` on `ProfessionalService`:** `ProfessionalService` inherits from `LocalBusiness`, where Google's validator expects `image` in addition to `logo`. Added `"image": "https://oitove.com/logo_oito.png"` and `ImageObject` for `logo`.
2. **Missing `contactPoint`:** Added verified WhatsApp (`https://wa.me/584241344659`), phone (`+584241344659`), and email (`info@oitove.com`) `ContactPoint`.
3. **Missing `hasOfferCatalog` (`Service` nodes):** The 4 verified solutions in `SOLUTIONS_ITEMS` (`oitoV2Data.ts`) were not exposed to search/AI graphs. Added in `01-organization-schema.jsonld`.
4. **Missing `WebPage` node on `/`:** Added `WebPage` (`#webpage`) tying `isPartOf -> #website` and `about -> #org`.
5. **No `SearchAction`:** Intentionally omitted (no site search exists).
6. **Future `/blog`:** Not present in `src/app/`; when launched, emit `Article` / `BlogPosting` + `BreadcrumbList` + `Person` / `Organization` author/publisher referencing `#org`.

---

## 3. Generated Verified-Facts-Only Fixes

- `fixes/01-organization-schema.jsonld`: Updated homepage `@graph` (`ProfessionalService` `#org` with `image`, `contactPoint`, `hasOfferCatalog` for the 4 `SOLUTIONS_ITEMS`, plus `WebSite` `#website` and `WebPage` `#webpage`).
- `fixes/02-service-and-web-schema.jsonld`: Standalone `@graph` for `/desarrollo-web` (`WebPage`, `BreadcrumbList`, and `Service` with `hasOfferCatalog` for the 3 `WEB_FORMATS`).
- **Lightweight `/links` recommendation (for `src/app/links/page.tsx`):** Emit `WebPage` (`url: "https://oitove.com/links"`, `isPartOf: { "@id": "https://oitove.com/#website" }`, `about: { "@id": "https://oitove.com/#org" }`) + `BreadcrumbList` (`Inicio` -> `Links`).

---

## 4. `TO CONFIRM` (Omitted Unverified Facts)

The following properties were intentionally **omitted** from `.jsonld` fix files because they could not be verified from the codebase or live site:
1. **`foundingDate`:** No founding year/date is published in `src/` or `llms.txt`.
2. **`priceRange` / `Offer.price` / `priceCurrency`:** Site states no list prices are used (custom quotes).
3. **`AggregateRating` / `Review`:** No verified customer review scores, counts, or third-party review profiles exist.
4. **`streetAddress` / `postalCode` / `GeoCoordinates`:** Intentionally omitted per Service Area Business pattern in `src/lib/seo.ts`.
5. **`openingHoursSpecification`:** UI mentions `< 2h` WhatsApp response, but no formal operating hours are declared.
6. **Additional `sameAs` URLs:** Only `https://www.instagram.com/oito.vee/` is verified; LinkedIn, X, YouTube, TikTok, or Google Business Profile links are unconfirmed.
7. **`legalName` / `taxID`:** Only brand name `"oito"` is verified.
8. **`founder` / `employee`:** `TEAM_MEMBERS` exists in `oitoV2Data.ts` (Sebastián Castro), but `LabAbout` is currently commented out in `src/app/page.tsx`.
9. **`VideoObject` (`public/videos/sales-plan.mp4`):** Asset exists in `public/videos/`, not visibly rendered with verified `duration`, `uploadDate`, or `thumbnailUrl`.
