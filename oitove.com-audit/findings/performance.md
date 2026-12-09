# Performance & Core Web Vitals Audit — `oitove.com` (Live) + `rediseno-v5` (Pre-Deploy)

- **Audit Date**: 2026-12-09
- **Targets**:
  - Live production (`v1`): `https://oitove.com/`
  - Pre-deploy codebase (`rediseno-v5`): `c:\Users\sebastian.castro\Documents\oito\Pagina web\landing page v5`
- **Scores (Code + Lab Evidence Estimate — NOT measured PSI/CrUX)**:
  - **Performance Score**: **64 / 100** (Needs Improvement)
  - **Images Score**: **38 / 100** (Poor)

> [!IMPORTANT]
> **Measurement Limitation**: `GOOGLE_API_KEY` is not configured (`pagespeed_check.py` returned `"PSI rate limit exceeded"`), CrUX field data is unavailable, and local Lighthouse CLI timed out after 60s. **No measured Lighthouse/PSI/CrUX scores are fabricated.** All findings below come from live HTTP/HTML inspection (`raw/homepage.html`, `raw/page-checks.json`, live `urllib` timing) and static source/asset inspection of `rediseno-v5`. Run PSI/Lighthouse immediately after deploying `rediseno-v5` to establish baseline lab CWV (LCP, INP, CLS, TBT).

---

## 1. Core Web Vitals & Live Telemetry (`https://oitove.com/`)

| Signal | Live Observed Value (`v1`) | Threshold / Target | Pre-Deploy (`rediseno-v5`) Impact |
|---|---|---|---|
| **TTFB** (single client probe) | `844.5 ms` (`x-vercel-cache: HIT`, `age: 310262`, gzip) | `<= 800 ms` (good) | Same Vercel Edge + Next.js static prerender architecture; monitor p75 via Vercel SpeedInsights & PSI after deploy |
| **HTML Document Size** | `238,367 B` (`~232.8 KB`, 54 inline scripts = `123,261 B` RSC) | Keep lean | Simplified DOM in `rediseno-v5` (`LabHero`/`LabSolutions`/etc.) removes `CasesShowcase` dual-DOM + SVG glass filter |
| **DOM Nodes** | `972` nodes (depth `15`, max children `60`) | `< 1,500` nodes | Smaller in `rediseno-v5` (no duplicated `CasesShowcase` desktop/mobile panes) |
| **LCP Risk** | Live `/` has `0` `<img>` tags; text `h1` delayed by `Threads` + JS hydration | `<= 2.5 s` | `/` LCP is text `<h1>` over WebGL `Threads`; `/desarrollo-web` LCP is raw `<img>` `/v2/sol-4.jpg` (`289 KB`, `2688x1520`) without `fetchPriority="high"` or `next/image` |
| **INP Risk** | Heavy `gsap` ScrollTrigger + `Threads` (`40` lines, `1.5` DPR) + Apollo `afterInteractive` | `<= 200 ms` | `Threads` tuned (`31` lines, `0.85` DPR, `IntersectionObserver`), **but** `/` still ships `ogl` + `gsap` + full `framer-motion` + `react-icons/si` + Apollo `?nocache` `afterInteractive` |
| **CLS Risk** | Live `/` = `0` images | `<= 0.1` | `rediseno-v5` raw `<img>` tags lack HTML `width`/`height`, though CSS `.mediaFrame16x10` (`aspect-ratio: 16/10`) and `.about6PhotoWrap` (`aspect-ratio: 4/5`) reserve boxes once CSS loads |

---

## 2. Specific Bottlenecks Identified

### A. Images & Static Assets (`Images Score: 38 / 100`)

1. **Zero `next/image` usage across `rediseno-v5`**:
   - `src/components/v2-lab/LabSolutions.tsx:16,138` (`sol-1.jpg`..`sol-4.jpg`)
   - `src/components/v2-lab/LabMethodology.tsx:122,178` (`method-1.jpg`..`method-3.jpg`)
   - `src/app/desarrollo-web/DesarrolloWebClient.tsx:209` (`sol-4.jpg` — Hero LCP image)
   - `src/components/v2-lab/LabAbout.tsx:37` (`team-1.jpg`, `team-2.jpg` — commented out on `/`, active in `/preview-v2`)
   - All use raw `<img>` without `width`/`height` HTML attributes, `srcset`, or AVIF/WebP format negotiation.
2. **Grossly oversized raster files served to small card containers (~400–650 px wide)**:
   - `/` eager load: `sol-1.jpg` (`214.1 KB`, `2688x1520`) + `method-1.jpg` (`217.7 KB`, `2688x1520`) + `method-2.jpg` (`171.2 KB`, `2688x1520`) + `method-3.jpg` (`179.4 KB`, `2688x1520`) = **`782.4 KB`** eager JPEG payload (no `loading="lazy"` or `decoding="async"` on below-the-fold methodology cards).
   - Interactive solution switches load `sol-2.jpg` (`576.0 KB`, `1344x756`), `sol-3.jpg` (`457.9 KB`, `1344x756`), `sol-4.jpg` (`289.0 KB`, `2688x1520`) — up to **`~2.1 MB`** of JPEGs on `/` if all tabs are clicked.
   - `team-1.jpg` (`669.8 KB`, `896x1200`) and `team-2.jpg` (`658.8 KB`, `896x1200`) are >650 KB each if `LabAbout` is re-enabled.
3. **Oversized `src/app/icon.png` Favicon**:
   - `src/app/icon.png` is **`293.4 KB` (`3375x3375 px` PNG)** and is emitted on every page (`<link rel="icon" href="/icon.png?..." sizes="3375x3375">`).
4. **7.27 MB of dead `.png` remnants in `public/v2/` + unused PNGs in `public/`**:
   - `public/v2/sol-1.png`..`sol-4.png` (`4,242 KB`) and `public/v2/method-1.png`..`method-3.png` (`3,203 KB`) total **`7,445.3 KB` (~7.27 MB)** unreferenced in `src/`.
   - `public/hilos-fondo.png` (`324.1 KB`) and `public/oito_logo_2.png` (`196.3 KB`) have zero references in `src/`.

### B. Client JS Bundle Weight & Animation Stack

1. **Heavy overlapping libraries in the `/` critical bundle**:
   - `ogl` (`^1.0.11`) + `gsap` (`^3.14.2`) + `@gsap/react` (`^2.1.2`) imported by `src/components/Threads.tsx` inside `LabHero.tsx`. Note: in `hero-34-hilos` (`contained=true`, `useMask=false`), GSAP is imported **solely** to animate `opacity: 0 -> 1` over `0.6s` (`Threads.tsx:191`) — replaceable with a 3-line CSS transition.
   - `framer-motion` (`^12.34.3`) imported as full `motion` + `AnimatePresence` (not `LazyMotion` + `m`) across 6 components (`LabNavigation`, `LabSocialProof`, `LabSolutions`, `LabMethodology`, `LabFaq`, `LabFooter`).
   - `react-icons/si` (`^5.5.0`) imported for 12 brand icons in `LabSocialProof.tsx` without `experimental.optimizePackageImports` in `next.config.ts`.
2. **Dead v1 imports in `src/components/SiteChrome.tsx`**:
   - `SiteChrome.tsx` (`"use client"`) statically imports `ThreadsBackground`, `Header`, `Footer`, and `StickyWhatsAppCTA` even though `usesV2Layout` skips rendering them on `/`, `/desarrollo-web`, `/links`, and `/preview-v2`.
3. **Un-split hero variants in `src/components/v2-lab/LabHero.tsx`**:
   - `KnotCanvas`, `ParticleOceanCanvas`, and the `/preview-v2` live editor UI live in the same `"use client"` file as production `hero-34-hilos`, bloating the Home hero chunk.

### C. WebGL Shader, Fonts & Third-Party Scripts

1. **WebGL Perlin2D shader (`Threads.tsx` & `LabHero.tsx`)**:
   - Positives: `hero-34-hilos` reduces `lineCount` from `40` to `31`, caps `dprScale` at `0.85`, enables `contained={true}` (`IntersectionObserver` pauses `requestAnimationFrame` off-screen), respects `prefers-reduced-motion`, and gates the FPS loop behind `!production`.
   - Risks: Still runs a 31-loop `Perlin2D` fragment shader per pixel on Hero mount (GPU/battery cost on budget Android devices) and `evaluatePause()` attaches a `scroll` listener running `document.querySelectorAll('.section-light')` (`Threads.tsx:379`) even on v2 routes that have no `.section-light` elements.
2. **Font Preloads (`src/app/layout.tsx:9-24`)**:
   - Preloads 3 `.woff2` files (`Varela_Round`, `DM_Sans`, `Outfit`). `DM_Sans` omits explicit `weight` array (loads full variable range), and `Varela_Round` preloads a full font file solely for 4 characters (`"oito"` in `.wordmark`).
3. **Third-Party Scripts (`src/app/layout.tsx:74-83`)**:
   - `<Analytics />` + `<SpeedInsights />` (lightweight).
   - Apollo tracker uses `strategy="afterInteractive"` with `?nocache=` random query string (`layout.tsx:81`), preventing HTTP caching and competing with post-hydration interactivity.
4. **Empty `next.config.ts`**:
   - Missing `images.formats: ['image/avif', 'image/webp']`, `experimental.optimizePackageImports`, and `Cache-Control` headers for static `/v2/*` assets.

---

## 3. Prioritized Recommendations

| Priority | Action | Target Files | Expected Impact |
|---|---|---|---|
| **P0 (Critical)** | Replace raw `<img>` with `next/image` (`sizes`, WebP/AVIF, `loading="lazy"` on `LabMethodology` / `LabSolutions`, `priority` on `/desarrollo-web` Hero `sol-4.jpg`). Set `images: { formats: ['image/avif', 'image/webp'] }` in `next.config.ts`. | `LabSolutions.tsx`, `LabMethodology.tsx`, `DesarrolloWebClient.tsx`, `LabAbout.tsx`, `next.config.ts` | **-80% to -90% image bytes** (~1.05 MB -> ~150 KB on `/`; faster `/desarrollo-web` LCP) |
| **P0 (Critical)** | Replace `src/app/icon.png` (`3375x3375`, 293 KB) with a properly sized 48x48 / 192x192 PNG (<10 KB), and delete unused `public/v2/*.png` (7.27 MB) + unused `public/*.png`. | `src/app/icon.png`, `public/v2/*.png`, `public/hilos-fondo.png`, `public/oito_logo_2.png` | **-285 KB per-visit favicon** + **-7.7 MB repo/CDN bloat** |
| **P1 (High)** | Remove `gsap` / `@gsap/react` from `Threads.tsx` `contained` fade-in (use CSS `transition: opacity 600ms ease-out`), lazy-load `Threads` (`ssr: false` or after first paint / mobile fallback), and split `KnotCanvas`/`ParticleOceanCanvas`/editor out of `LabHero.tsx`. | `Threads.tsx`, `LabHero.tsx` | **-35 to -50 KB min+gz JS** + faster Hero FCP/LCP & lower INP/TBT |
| **P1 (High)** | Switch `framer-motion` imports to `<LazyMotion features={domAnimation}>` + `m.*`, add `experimental: { optimizePackageImports: ['react-icons', 'lucide-react'] }`, and lazy-import legacy v1 components in `SiteChrome.tsx` with `next/dynamic`. | `LabNavigation.tsx`, `LabSocialProof.tsx`, `LabSolutions.tsx`, `LabMethodology.tsx`, `LabFaq.tsx`, `LabFooter.tsx`, `SiteChrome.tsx`, `next.config.ts` | **-30 to -60 KB min+gz JS** across `/` |
| **P2 (Medium)** | Change Apollo tracker from `strategy="afterInteractive"` + `?nocache=` to `strategy="lazyOnload"` (remove cache-buster if Apollo allows). | `src/app/layout.tsx:77-83` | Improves TBT/INP and eliminates uncached 3P script fetch on hydration |
| **P2 (Medium)** | Skip `Varela_Round` preload (`preload: false`) or replace the 4-letter `"oito"` wordmark with an inline `<svg>` logo; restrict `DM_Sans` weights if variable font isn't needed. | `src/app/layout.tsx:9-24` | Frees 1 critical font preload slot for `Outfit` / `DM_Sans` |
| **P3 (Low)** | Skip `document.querySelectorAll('.section-light')` scroll listener in `Threads.tsx` when `contained={true}` and no `.section-light` exists on the page. | `src/components/Threads.tsx:379-408` | Eliminates unnecessary scroll-handler DOM queries on `/` |

---

## 4. Post-Deploy Verification Checklist

1. Run PageSpeed Insights (`pagespeed_check.py https://oitove.com/ --json`) with `GOOGLE_API_KEY` set (mobile & desktop) after deploying `rediseno-v5`.
2. Run PSI on `https://oitove.com/desarrollo-web` to verify `/v2/sol-4.jpg` Hero LCP (`<= 2.5s`) and `next/image` AVIF/WebP delivery.
3. Inspect Vercel Build Output (`npm run build`) route chunk sizes for `/` (`First Load JS`) before and after removing `gsap` / switching to `LazyMotion`.
