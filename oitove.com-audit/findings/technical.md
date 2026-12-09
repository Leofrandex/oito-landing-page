# Technical SEO Audit — `https://oitove.com/` & `rediseno-v5`

**Audit Scope:** Live production (`https://oitove.com/`, Stage 0 corpus) + Pre-deploy Next.js 16 (`rediseno-v5`) codebase (`src/`, `public/`, `next.config.ts`).  
**Live Baseline Score:** **74 / 100** (8 of 9 categories measured; CrUX/PSI field CWV not measured)  
**Pre-Deploy `rediseno-v5` Score:** **58 / 100** *(blocker regressions in SSR HTML visibility, JSON-LD parity, canonical inheritance, and exposed lab routes)*

---

## 1. Category Scorecard

| Category | Live Status | Pre-Deploy (`rediseno-v5`) Status | Pre-Deploy Score | Checks & Evidence Summary |
|---|---|---|---|---|
| **Crawlability** | Warn | Warn | **65 / 100** | `robots.txt` 200 OK; `sitemap.xml` 200 OK (`urlset`, 1 URL); HTML 238 KB (<2 MB). Fails: `Disallow: /desarrollo-web` conflicts with `index, follow` page; misses `OAI-SearchBot`/`Claude-SearchBot`; `/comparativa-glass` not excluded; `sitemap.ts` omits `/desarrollo-web` & uses `new Date()`. |
| **Indexability** | Pass | Fail | **55 / 100** | Live `page-checks.json`: 45/45 checks passed (0 findings), self-canonical, 1,310 words. Pre-deploy fails: `layout.tsx` leaks `canonical: "/"` & `og:url: "/"` to child routes; `/comparativa-glass` has zero `metadata`/`noindex`; `/desarrollo-web` blocked in `robots.ts` while `index, follow`; inactive `show-1` tabs & `faq-2` accordions omitted from SSR HTML. |
| **Security** | Warn | Warn | **72 / 100** | `transport-check.json`: TLSv1.3 Let's Encrypt valid (47 days left); 1-hop `308` HTTP→HTTPS; `www` resolves & redirects cleanly; no PHP CVE exposure. Fails: 4 Low + 2 Info header gaps (`HSTS` lacks `includeSubDomains`/preload; missing `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`); `next.config.ts` empty; apex cert SAN lacks `www.oitove.com`. |
| **URL Structure** | Pass | Pass | **90 / 100** | Clean lowercase hyphenated paths (`/`, `/desarrollo-web`, `/links`), 19-char root URL, 0 query params, 1-hop redirects, consistent no-trailing-slash policy. Minor: internal routes `/comparativa-glass` & `/preview-v2` exposed in `src/app/`. |
| **Mobile** | Pass | Warn | **75 / 100** | Viewport meta present; responsive CSS grid & `clamp()` type; `44x44px` dock targets (≥24px WCAG 2.2 AA). Gaps: `nav4BrandCorner` hidden (`display: none`) <960px; mobile bottom dock (~334px wide) tight/overflows 320px; icon-only dock labels rely on `:hover` tooltips; `show-1` hides 3/4 solutions behind tabs. |
| **Core Web Vitals** | Not measured | Not measured | **Not measured** | Live CrUX/PSI field data (LCP ≤2.5s, INP ≤200ms, CLS ≤0.1) not measured in Stage 0; `@vercel/speed-insights` installed. **Source risks flagged:** full-viewport WebGL Perlin shader (`Threads.tsx`), all 8 home sections `'use client'` + `framer-motion`, 1 Hz `LabLiveCounter` re-renders, raw `<img>` tags on unoptimized 171–576 KB JPEGs. |
| **Structured Data** | Pass | Fail | **50 / 100** | Live HTML: 1 valid JSON-LD `@graph` (`ProfessionalService`, `WebSite`, `FAQPage`). Pre-deploy **Critical**: `src/app/page.tsx` calls `buildJsonLd()` (`src/lib/seo.ts`), which imports deprecated `FAQS` (`src/components/Faq.tsx`) instead of `FAQ_ITEMS` (`oitoV2Data.ts`); `sameAs` Instagram handle (`oito.vee`) mismatches `LabFooter` (`oitove`). |
| **JS Rendering** | Pass | Fail | **55 / 100** | Live HTML SSRs full content + `<details>` FAQs. Pre-deploy: all 8 sections in `src/app/page.tsx` are `'use client'`; `LabSolutions` (`show-1`) unmounts 3/4 solution bodies + `/desarrollo-web` link; `LabFaq` (`faq-2`) unmounts 4/5 FAQ answers; `DesarrolloWebClient` unmounts 3/4 FAQ answers. |
| **IndexNow** | Fail | Fail | **0 / 100** | No IndexNow key verification `.txt` in `public/` and no submission endpoint/automation for Bing, Yandex, or Naver. |

---

## 2. Prioritized Findings & Fixes

### Critical (Fix Before Deploying `rediseno-v5`)

1. **`FAQPage` JSON-LD Contradicts Visible Page Content (`src/lib/seo.ts` vs `src/components/v2-lab/LabFaq.tsx`)**
   - **Evidence:** `src/app/page.tsx` injects `buildJsonLd()` from `src/lib/seo.ts:1`, which imports `FAQS` from `src/components/Faq.tsx` (6 legacy questions: *"¿Cuánto cuesta?"*, *"¿Y si todavía no sé qué necesito?"*, etc.). Meanwhile, `src/app/page.tsx:47` renders `<LabFaq variant="faq-2" />`, which displays `FAQ_ITEMS` from `src/components/v2-lab/oitoV2Data.ts:236-257` (5 different questions: *"¿Qué hace exactamente oito como partner tecnológico?"*, etc.).
   - **Impact:** Structured data directly contradicts visible text (spam/quality risk and wrong answers for AI engines). Note: Google retired FAQ rich results on 2026-05-07 (`raw/seo-updates.json`), so accurate alignment primarily protects compliance and AI answer citability.
   - **Fix:** Update `src/lib/seo.ts` to import `FAQ_ITEMS` from `@/components/v2-lab/oitoV2Data` (or remove `FAQPage` if unneeded). Also unify Instagram URL (`https://www.instagram.com/oito.vee/` in `seo.ts` & `public/llms.txt` vs `https://instagram.com/oitove` in `LabFooter.tsx:14`).

2. **`/comparativa-glass` Exposed Without `metadata`, `noindex`, or Production Guard (`src/app/comparativa-glass/page.tsx`)**
   - **Evidence:** Line 1 is `"use client";` with zero `metadata` export. It inherits root `layout.tsx` (`title`, `description`, `robots: { index: true, follow: true }`, and `alternates: { canonical: "/" }`), is not listed in `src/app/robots.ts`, and falls back to v1 `SiteChrome` (`Header`, `Footer`, `StickyWhatsAppCTA`).
   - **Fix:** Wrap in a Server Component calling `if (process.env.NODE_ENV === 'production') notFound();` (matching `src/app/design-system/page.tsx:6`) or delete the route before deploying `rediseno-v5`.

3. **Root `layout.tsx` Leaks `canonical: "/"` and `openGraph.url: "/"` to Child Routes (`src/app/layout.tsx:31-35`)**
   - **Evidence:** `src/app/layout.tsx` sets `alternates: { canonical: "/" }` and `openGraph.url: "/"` at the layout level. Any child route that omits `alternates` or `openGraph` (currently `/comparativa-glass`, `/preview-v2`, `/preview-v2/recap-cover`, and OG tags on `/desarrollo-web` & `/links`) inherits `/` as its canonical or OG URL.
   - **Fix:** Move `alternates: { canonical: "/" }`, `openGraph`, and `twitter` from `src/app/layout.tsx` into `src/app/page.tsx`. Require every indexable route to declare its own `alternates.canonical` and `openGraph`.

### High Priority (Fix Within 1 Week / Pre-Deploy)

4. **`robots.ts` Blocks `/desarrollo-web` While Page Requests Indexation (`src/app/robots.ts:9,14` vs `src/app/desarrollo-web/page.tsx:8-9`)**
   - **Evidence:** Both live `robots.txt` and `src/app/robots.ts` specify `Disallow: /desarrollo-web` for `*` and AI crawlers. Yet `src/app/desarrollo-web/page.tsx` sets `robots: { index: true, follow: true }`, `canonical: '/desarrollo-web'`, and is linked from `LabNavigation`, `LabSolutions`, `LabFooter`, and `/links`.
   - **Fix:** Remove `/desarrollo-web` from `disallow` in `src/app/robots.ts` and add `https://oitove.com/desarrollo-web` to `src/app/sitemap.ts`.

5. **SSR HTML Content Loss in `LabSolutions` (`show-1`), `LabFaq` (`faq-2`), and `DesarrolloWebClient`**
   - **Evidence:**
     - `LabSolutions.tsx:64,280-290` (`show-1`): Only `selectedId` (`agentes-ia`) renders `<SolutionVisualPanel />`. The summaries, 9 highlight bullets, 3 images, and `<Link href="/desarrollo-web">` for the other 3 solutions are unmounted and absent from SSR HTML.
     - `LabFaq.tsx:12,142-153` (`faq-2`): `useState(0)` + `{isOpen && <motion.div>...}` unmounts FAQ answers 2–5 from initial HTML.
     - `DesarrolloWebClient.tsx:109,417-428`: Unmounts FAQ answers 2–4 from initial HTML.
   - **Fix:** Keep all solution descriptions/links and all FAQ answers in the initial server-rendered DOM (e.g., CSS-animated `<details>`/`<summary>` like legacy `Faq.tsx`, or CSS visibility/grid expansion without conditional unmounting).

6. **Security Headers Missing in Live & `next.config.ts` (`raw/transport-check.json`, `next.config.ts`)**
   - **Evidence:** `transport-check.json` reports 4 Low + 2 Info findings: HSTS lacks `includeSubDomains` (current `max-age=63072000`), missing `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, and `Permissions-Policy`. `next.config.ts` is empty.
   - **Fix:** Configure a `headers()` rule in `next.config.ts` setting `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`), `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a non-breaking CSP. Note: Before enabling `Strict-Transport-Security: ...; includeSubDomains; preload`, verify every subdomain serves HTTPS and `www.oitove.com` / apex SAN coverage is aligned.

7. **Core Web Vitals Risks in `rediseno-v5` (Unoptimized Images, `'use client'` Hydration, WebGL Hero)**
   - **Evidence:**
     - `LabSolutions.tsx:16`, `LabMethodology.tsx:178`, `DesarrolloWebClient.tsx:209` use raw `<img>` tags without `next/image`, serving 171–576 KB JPEGs (`public/v2/sol-2.jpg` = 576 KB, `sol-3.jpg` = 457.9 KB) without WebP/AVIF or responsive `srcset`, plus ~6.5 MB of unused `.png` sources in `public/v2/`.
     - Every component on `src/app/page.tsx` is `'use client'` importing `framer-motion`; `LabHero` runs a continuous WebGL Perlin 2D shader (`Threads.tsx`, 31 lines); `LabLiveCounter` triggers `setInterval` state updates every 1s; `layout.tsx` loads `apollo-tracker` with a `?nocache=` bust.
   - **Fix:** Convert all `<img>` tags to `next/image` with explicit dimensions, `sizes`, and lazy-loading below the fold; delete unused `.png` files in `public/v2/`; move static sections (`LabSocialProof`, `LabMethodology` cards, `LabFooter` structure) to Server Components; pause `Threads` WebGL when off-screen or scrolled past hero and respect `prefers-reduced-motion`.

### Medium Priority (Fix Within 1 Month)

8. **AI Search Crawler Tokens & Outdated `llms.txt` (`src/app/robots.ts`, `public/llms.txt`)**
   - **Evidence:** `robots.ts:12` targets `["GPTBot", "ClaudeBot", "Claude-Web", "PerplexityBot", "Google-Extended"]`, omitting `OAI-SearchBot`, `ChatGPT-User`, and `Claude-SearchBot` (while keeping deprecated `Claude-Web`). `public/llms.txt` still describes the v1 single-page site and legacy case studies.
   - **Fix:** Replace `Claude-Web` with `Claude-SearchBot`, add `OAI-SearchBot` and `ChatGPT-User` explicitly, and update `public/llms.txt` to reflect `rediseno-v5` solutions and `/desarrollo-web`.

9. **Staging Route Exposure (`/preview-v2`, `/preview-v2/recap-cover`) & `sitemap.ts` Hygiene**
   - **Evidence:** `/preview-v2` and `/preview-v2/recap-cover` have `noindex, nofollow` in metadata but inherit `canonical: "/"` from `layout.tsx` and remain publicly routable in production. `src/app/sitemap.ts:7` uses `lastModified: new Date()`, changing timestamps on every request.
   - **Fix:** Guard `/preview-v2` routes with `notFound()` in production (like `/design-system`) or remove before launch; use static ISO `lastModified` dates in `sitemap.ts` and include `/desarrollo-web` (plus `/links` if kept indexable—if `/links` is meant for bio traffic only, consider `noindex, follow` or expand its 85-char meta description and add OG tags).

10. **Mobile Navigation Parity & 320px Dock Fit (`src/components/v2-lab/lab.module.css:1210-1219`)**
    - **Evidence:** Below `960px`, `.nav4BrandCorner` is `display: none` (removing the top logo link home), and `.nav4FloatingDock` renders 6 `44x44px` items horizontally (`334px` minimum width with gaps/padding), which overflows 320px viewports and hides icon labels behind hover-only `.nav4Tooltip`.
    - **Fix:** Restore a compact mobile header/logo link, tighten dock gap/padding on `<360px` screens (or use a mobile drawer/labelled bar), and add `aria-label` + visible text or accessible focus states.

### Low Priority (Backlog)

11. **Implement IndexNow Protocol (`public/`, `src/app/api/`)**
    - **Evidence:** Zero IndexNow verification key file or submission integration exists.
    - **Fix:** Add `<indexnow-key>.txt` in `public/` and trigger `api.indexnow.org` pings on new `/blog` publishes or service page deployments to accelerate Bing/Copilot/Yandex indexing.

12. **Subdomain TLS SAN & Trailing-Slash Consistency**
    - **Evidence:** `transport-check.json` shows `oitove.com` cert SAN only lists `oitove.com` (`covers_sibling: false`, though `www.oitove.com` has a working redirect cert). Live canonical is `https://oitove.com` while page URL is `https://oitove.com/` (treated as self-referencing).

---

## 3. Technical Readiness Requirements for Upcoming Pages

Before launching `/blog`, `/agentes-ia-whatsapp`, and `/automatizacion-procesos`:

1. **Prerequisite (All 3 Routes):** Fix `src/app/layout.tsx` first by removing `alternates.canonical: "/"` and `openGraph.url: "/"` so new routes never accidentally canonicalize to the homepage.
2. **Service Pages (`/agentes-ia-whatsapp`, `/automatizacion-procesos`):**
   - Server Component `page.tsx` with unique `title` (50–60 chars), `description` (120–160 chars), `alternates.canonical`, and route-specific `openGraph`/`twitter`.
   - Keep all copy, use-cases, and FAQs **server-rendered in initial HTML** (avoid `'use client'` conditional unmounting).
   - Emit `Service` (linked to `https://oitove.com/#org`), `BreadcrumbList`, and matching `FAQPage` JSON-LD.
   - Omit heavy WebGL `Threads` canvas on service pages to safeguard mobile LCP/INP; use `next/image`.
   - Add both URLs to `src/app/sitemap.ts`, link from homepage `LabSolutions` & `LabFooter`, and update `public/llms.txt`.
3. **Blog (`/blog` & `/blog/[slug]`):**
   - **SSG/ISR Server Components:** Use `generateStaticParams` + `generateMetadata` so every article renders 100% HTML server-side within Googlebot's 2 MB cap.
   - **Clean Slugs & Pagination:** Hyphenated lowercase slugs (<100 chars); crawlable `<a href>` pagination with self-referencing canonicals (no `rel="prev/next"`); `noindex, follow` on any future tag/search parameter views.
   - **Schema:** `BlogPosting` (`headline`, `datePublished`, `dateModified`, `author`, `publisher: { "@id": "https://oitove.com/#org" }`, `image` ≥1200 px, `mainEntityOfPage`) + `BreadcrumbList`.
   - **Discovery:** Dynamically enumerate published posts in `src/app/sitemap.ts` with real `updatedAt` timestamps and ping IndexNow on publish.
