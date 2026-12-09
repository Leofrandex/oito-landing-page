# Agent Readiness Audit (`seo-agentic`) — `https://oitove.com/` (Live) & `rediseno-v5` (Pre-Deploy)

- **Audit date:** 2026-12-09
- **Targets:** Live `https://oitove.com/` (plus `/links`, `/desarrollo-web`), shared Stage 0 corpus (`oitove.com-audit/raw/`), and pre-deploy branch `rediseno-v5` (`src/app/`, `src/components/v2-lab/`, `public/llms.txt`).
- **Lighthouse Agentic Browsing:** `N/A` (PSI v5 returned HTTP `429` daily quota exceeded on both mobile and desktop; local Lighthouse CLI not completed).
- **Agent-UX Heuristic (0–100):** `unavailable` at runtime (Chromium accessibility-tree capture timed out / Playwright profile locked). HTML-only fallback on live `raw/homepage.html` (`server-rendered` passed with `1,321` words): `div_onclick_widgets: 0`, `real_buttons: 1`, `real_anchors: 24`, `semantic_landmarks: 24`, `inputs_without_label: 0`, `inputs_without_aria: 3` (3 range sliders labelled via `<label for>`).
- **P0 failures:** `0` measured P0 failures on live `https://oitove.com/` (`agentic_check.py`); `1` P0 warning on live `/links` (`words_without_js: 90`); **multiple P0/P1 pre-deploy regressions** identified in `rediseno-v5` (`robots.ts` blocking `/desarrollo-web`, unmounted `faq-2` & `show-1` content, missing `name` attributes on forms, broken skip-link target).

> **One-sentence diagnosis:** Live `https://oitove.com/` serves server-rendered content and native `<details>` FAQs cleanly to agents today (with `/llms.txt` failing Lighthouse's Markdown-link check), while the pre-deploy `rediseno-v5` branch introduces unmounted FAQ/solution content, missing ARIA tab semantics, un-named form controls, and a stale `Disallow: /desarrollo-web` rule in `src/app/robots.ts`.

---

## 1. Lighthouse Agentic Browsing

- **Mobile (`psi-mobile`):** `N/A` — PSI v5 error: `HTTP 429: Quota exceeded for quota metric 'Queries' and limit 'Queries per day' of service 'pagespeedonline.googleapis.com'`.
- **Desktop (`psi-desktop`):** `N/A` — PSI v5 error: `HTTP 429` (same daily quota limit; no Google API key configured).
- **Local Lighthouse CLI (`--local`):** `N/A (Lighthouse CLI not run / did not complete within timeout)`.
- **Reference baseline (Lighthouse `13.5.0`, checked `2026-09-23`):** Category `agentic-browsing` computes an `X/N` fraction (max `N = 6`; never a percentage). Based on `agentic_check.py` (which ports Lighthouse's exact `llms-txt` and `ard-schema` rules):
  - `agent-accessibility-tree`: **Not measured** (requires PSI/Lighthouse run; 33 axe rules).
  - `cumulative-layout-shift`: **Not measured** (requires PSI/Lighthouse run; passes at score ≥ 0.9 / CLS ≤ 0.1).
  - `llms-txt`: **Expected Fail** (deterministic check confirms `https://oitove.com/llms.txt` returns `200` with `0` Markdown links `[..](..)`, failing Lighthouse's `llms-txt` rule).
  - `ard-schema`: **N/A** (no `ai-catalog.json` signalled and `/.well-known/ai-catalog.json` returns `404`).
  - `webmcp-registered-tools` / `webmcp-form-coverage` / `webmcp-schema-validity`: **N/A / Informative** (no WebMCP tools or declarative form annotations detected).

### Paths that add a counted audit (options, not goals)

1. Fixing `/llms.txt` to include valid Markdown `[name](url)` links converts `llms-txt` from a counted **fail** to a counted **pass** (`N = 3` when combined with `agent-accessibility-tree` and `cumulative-layout-shift`).
2. Annotating all `<form>` elements (`toolname`/`tooldescription`) or registering imperative WebMCP tools adds `webmcp-schema-validity` (and `webmcp-form-coverage` when all forms are annotated) to `N` (up to `5`), only recommended for forms safe and complete for agent submission (`name` attributes required on controls).
3. Publishing a signalled `ai-catalog.json` adds `ard-schema` (`N` up to `6`), only appropriate if oito operates external agent resources (MCP server, A2A agent).

---

## 2. Agent-UX Heuristic & Codebase Accessibility Audit (`rediseno-v5` vs Live)

*(Kept strictly separate from the Lighthouse `X/N` fraction.)*

| Surface | Live `https://oitove.com/` | Pre-deploy `rediseno-v5` |
|---|---|---|
| **Runtime Agent-UX score (0–100)** | `unavailable` (Chromium session lock/timeout) | Not run (branch not deployed) |
| **Static HTML (`agentic_check.py` + `analyze_html`)** | `/`: `1,321` words without JS (`pass`); `0` `<div onclick>`; `0` unlabelled inputs; `6` native `<details>` FAQs. `/links`: `90` words without JS (`warn`), `4` labelled controls (all missing `name`). `/desarrollo-web`: redirects to `/`. | Standalone `/`, `/desarrollo-web`, and `/links` using `v2-lab` components. |

### Component-by-Component Inspection (`rediseno-v5`)

1. **`nav-4` icon-only dock links (`src/components/v2-lab/LabNavigation.tsx:37-87`, `lab.module.css:221-299, 1210-1219`):**
   - Uses real `<nav aria-label="Navegación principal">` and `<a href>` elements; all 6 dock links have explicit `aria-label` (`Soluciones`, `Metodología`, `Desarrollo web`, `FAQ`, `oito recap`, `WhatsApp directo`), plus corner logo `<a aria-label="oito inicio">`.
   - Target size is `44x44px` (`lab.module.css:260-261`), meeting WCAG 2.2 AA (`24x24`) and Apple HIG (`44x44`).
   - **Gaps:**
     - `.nav4Tooltip` is hover-only (`.nav4DockItem:hover .nav4Tooltip`), never shown on `:focus-visible`, and lacks `aria-hidden="true"`. Screenshot/vision-only agents and keyboard-only users see unlabeled icons.
     - On `961px–1260px` desktop widths, the `position: fixed; left: 20px` dock overlaps the `.container` (`max-width: 1180px`) left edge, risking vision-pipeline occlusion of hero/section controls.
     - `nav-4` sits outside `<header>` directly inside `<main>`, and `SiteChrome.tsx:18-23` places `<div id="contenido" tabIndex={-1}>` *around* `<LabNavigation />`, breaking `layout.tsx:70`'s `"Saltar al contenido"` skip link (it lands before the dock instead of past it).
2. **`show-1` interactive tabs (`src/components/v2-lab/LabSolutions.tsx:223-294`):**
   - Uses real `<button type="button">` controls (good).
   - **Gaps:**
     - Missing tablist semantics: no `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, or `role="tabpanel"` (contrast with `sp-6` in `LabSocialProof.tsx:76-85`, which implements `role="tablist"`/`role="tab"`/`aria-selected`). Agents reading the accessibility tree cannot tell which solution is active.
     - Unmounted inactive panels: only `selectedItem` (`agentes-ia` by default) is rendered inside `<AnimatePresence mode="wait">` (`LabSolutions.tsx:280-290`). Summaries, highlights, and the `<Link href="/desarrollo-web">Ir a desarrollo web</Link>` CTA (`lines 40-56`) are absent from SSR HTML and the initial accessibility tree.
     - `onMouseEnter` switches the active panel (`line 244`), causing panel shifts when pointer/vision agents pass over buttons.
3. **`faq-2` unmounted answers & schema drift (`src/components/v2-lab/LabFaq.tsx:98-161`, `DesarrolloWebClient.tsx:399-432`, `src/lib/seo.ts:1,39-46`):**
   - **P0/P1 Regression vs Live:** Live `/` uses native `<details>`/`<summary>` (`src/components/Faq.tsx:52-58`), exposing all 6 answers in SSR HTML and the accessibility tree without JS. `rediseno-v5` `faq-2` (`openIndex = 0`) and `DesarrolloWebClient.tsx` (`openFaq = 0`) conditionally mount answers via `{isOpen && (<motion.div>...)}`, hiding **4/5 answers on `/`** and **3/4 answers on `/desarrollo-web`** from non-JS crawlers and initial tree snapshots.
   - **Duplicate buttons in `faq-2` (`LabFaq.tsx:122-138`):** Each FAQ item renders *two* buttons for the same toggle—one wrapping the question text (`aria-expanded={isOpen}`) and a second `+`/`×` icon button (`aria-label="Ver respuesta"` / `"Cerrar respuesta"`, missing `aria-expanded` and question context).
   - **JSON-LD vs DOM drift (`src/app/page.tsx:22` + `src/lib/seo.ts:1`):** `buildJsonLd()` still imports the old 6 `FAQS` from `src/components/Faq.tsx`, whereas `page.tsx` renders 5 different `FAQ_ITEMS` in `LabFaq`.
4. **`oito recap` newsletter forms (`src/components/v2-lab/LabNewsletter.tsx:159-185`, `src/app/links/LinksClient.tsx:80-155`):**
   - Both use real `<form onSubmit={...} noValidate>` and native `<input>` / `<select>` / `<button type="submit">`.
   - `LinksClient.tsx` properly binds `<label htmlFor>` and `autoComplete` on all 4 controls, plus `role="alert"` and `role="status"`.
   - **Gaps:**
     - **Missing `name` attributes on every input/select** in both `LabNewsletter.tsx` (`email` input) and `LinksClient.tsx` (`nl-nombre`, `nl-correo`, `nl-empresa`, `nl-interes`). Confirmed live: `agentic_fix.py webmcp https://oitove.com/links --json` returned `"tools": []` because controls without `name` cannot be mapped to `FormData`, `form.elements.namedItem()`, or WebMCP schemas.
     - `LabNewsletter.tsx` (`news-3`) uses `aria-label` without a `<label>`, lacks `autoComplete="email"`, and omits `role="alert"` / `aria-invalid` / `aria-describedby` on its inline error `<p>` (`line 179`).
5. **`WhatsApp` external CTAs (`oitoV2Data.ts:54`, `LabHero.tsx:387`, `DesarrolloWebClient.tsx:179,389`, `LinksClient.tsx:160`):**
   - All primary CTAs point externally to `https://wa.me/584241344659` (`target="_blank" rel="noopener noreferrer"`).
   - **Agent friction:** Browsing agents cannot complete a quote/lead request inside WhatsApp without a user's authenticated WhatsApp client, and neither `/` nor `/desarrollo-web` offers an on-site project-inquiry form fallback (`mailto:info@oitove.com` is footer-only). Links do not indicate external/new-tab handoff in accessible text.

---

## 3. Findings by Priority (P0 to P3)

### P0 — Critical Blockers & Regressions
1. **`[P0 | Pre-deploy]` `src/app/robots.ts` blocks `/desarrollo-web` while `rediseno-v5` promotes it as a core indexable page.**
   - *Evidence:* `src/app/robots.ts:9,14` (`disallow: ["/design-system", "/desarrollo-web"]`) vs `src/app/desarrollo-web/page.tsx:9` (`robots: { index: true, follow: true }`) and links in `LabNavigation.tsx`, `LabSolutions.tsx`, `LabFooter.tsx`, `LinksClient.tsx`. On live, `/desarrollo-web` redirects to `/`.
   - *Fix:* Remove `"/desarrollo-web"` from `disallow` in `src/app/robots.ts` (and add `/desarrollo-web` + `/links` to `src/app/sitemap.ts`; optionally disallow `/preview-v2`).
2. **`[P0 | Live /links]` Low word count without JS on `/links` (`server-rendered: warn`).**
   - *Evidence:* `agentic_check.py https://oitove.com/links --json` -> `words_without_js: 90` (below 200-word heuristic threshold), though form markup is server-rendered.
   - *Fix:* Add concise server-rendered context (who `oito recap` is for, what topics it covers, contact summary) on `/links` if `/links` is intended for agent discovery.
3. **`[P0 | Pre-deploy]` `faq-2` and `show-1` unmount content from SSR HTML and the accessibility tree.**
   - *Evidence:* `LabFaq.tsx:141-153` (4/5 answers unmounted), `DesarrolloWebClient.tsx:416-428` (3/4 answers unmounted), `LabSolutions.tsx:280-290` (3/4 solutions + `/desarrollo-web` link unmounted).
   - *Fix:* Use native `<details>/<summary>` (or keep answers/panels in DOM with `hidden`/CSS disclosure) and add `role="tablist"`/`role="tab"`/`aria-selected`/`aria-controls`/`role="tabpanel"` on `show-1`.

### P1 — High-Priority Agent Usability & Discovery
4. **`[P1 | Live & Pre-deploy]` `/llms.txt` fails Lighthouse `llms-txt` rule (`contains no Markdown links`).**
   - *Evidence:* `agentic_check.py` -> `status: 200`, `bytes: 1364`, `lighthouse: "fail"`, `errors: ["contains no Markdown links"]`. `public/llms.txt` also has `format_notes` (`2` `malformed-link` warnings on lines 22 & 24, `3` `empty-section`, `8` `item-without-link`, `1` `no-link-list`) and stale copy (`"landing única"`).
   - *Fix:* Deploy the validated draft in `oitove.com-audit/fixes/03-robots-and-llms.txt` Part 2 (passes Lighthouse `llms-txt` with `0` format notes).
5. **`[P1 | Pre-deploy]` Missing `name` attributes on `oito recap` form controls + `LabNewsletter` error/label gaps.**
   - *Evidence:* `LinksClient.tsx:85-144` (`nl-nombre`, `nl-correo`, `nl-empresa`, `nl-interes` lack `name`), `LabNewsletter.tsx:161-179` (lacks `name`, `autoComplete="email"`, `role="alert"`). Confirmed by `agentic_fix.py webmcp https://oitove.com/links --json` returning `"tools": []`.
   - *Fix:* Add `name` (`nombre`, `correo`, `empresa`, `interes`), `autoComplete="email"`, and `role="alert"` + `aria-describedby` on validation errors.
6. **`[P1 | Pre-deploy]` `nav-4` hover-only tooltips, duplicate FAQ toggle buttons, and broken skip-link target.**
   - *Evidence:* `lab.module.css:279-299` (`.nav4Tooltip` visible only on `:hover`), `LabFaq.tsx:122-138` (2 buttons per question, icon button missing `aria-expanded`), `SiteChrome.tsx:18-23` (`#contenido` wraps `LabNavigation`).
   - *Fix:* Reveal `.nav4Tooltip` on `:focus-visible` and add `aria-hidden="true"` to tooltip; merge `faq-2` into one `<button aria-expanded>` per question; move `#contenido` below `LabNavigation`.
7. **`[P1 | Pre-deploy]` Legacy `Claude-Web` token and missing search/user tokens in `src/app/robots.ts`; `Content-Signal` absent (`info`).**
   - *Evidence:* `agentic_check.py` -> `content-signal: info`; `src/app/robots.ts:12` uses deprecated `Claude-Web` and omits `OAI-SearchBot`/`Claude-SearchBot`.
   - *Fix:* Update `src/app/robots.ts` per `03-robots-and-llms.txt` Part 1 (repeating `Content-Signal` in every group per RFC 9309, after confirming `ai-train=yes|no` policy).
8. **`[P1 | Live & Pre-deploy]` No Markdown delivery (`markdown-delivery: info`) & external-only `wa.me` contact flow.**
   - *Evidence:* `Accept: text/markdown` returns `text/html` without `Vary: Accept`; `/index.md` returns `404`. All conversion CTAs go to `wa.me/584241344659`.
   - *Fix:* Optional Markdown negotiation/alternates; consider an accessible on-site contact/callback form or clear `mailto:` fallback for agents that cannot launch WhatsApp.

### P2 & P3 — Optional Enhancements (`N/A` / `Info`)
9. **`[P2 | Info]` WebMCP imperative tools (`webmcp-tools`, `webmcp-entry-point`):** `0` `registerTool` call sites; `document.modelContext` / `navigator.modelContext` unused. Optional enhancement once form `name` attributes exist; mark newsletter/contact tools `consequentialHint: true` with user confirmation.
10. **`[P2/P3 | N/A]` `/.well-known/*` & ARD (`ai-catalog.json`):** All probed paths (`/api-catalog`, `/oauth-protected-resource`, `/oauth-authorization-server`, `/agent-card.json`, `/ucp`, `/ai-catalog.json`) cleanly return HTTP `404` (`http-404: pass`, `catch_all_200: false`). Not needed unless oito publishes public APIs, OAuth, A2A, MCP cards, or checkout.
11. **`[P3 | Info]` WebMCP declarative form attributes (`webmcp-form-annotations`):** `LinksClient.tsx` `<form>` (and `LabNewsletter.tsx` in `rediseno-v5`) lack `toolname`/`tooldescription`. Annotate fully (with `name` + `toolparamdescription` on every parameter) or omit completely so `webmcp-schema-validity` does not score `0.5` (failure).

---

## 4. AI Agent Access Policy (`https://oitove.com/robots.txt`)

- **Training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`):** **Allowed** on `/` and `/links`; **Disallowed** on `/design-system` and `/desarrollo-web` (`GPTBot`, `ClaudeBot`, `Google-Extended` via named group; `Applebot-Extended`, `CCBot` via `*`).
- **Search / citability crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`):** **Allowed** on `/` and `/links`; **Disallowed** on `/design-system` and `/desarrollo-web` (`PerplexityBot` via named group; `OAI-SearchBot` and `Claude-SearchBot` via `*`).
- **User-triggered agents (`ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Google-Agent`):** `Claude-User` honours `robots.txt` (`Allow: /`, `Disallow: /design-system`, `/desarrollo-web` via `*`); `ChatGPT-User` ("may not apply"), `Perplexity-User` ("generally ignores"), and `Google-Agent` ("generally ignores") fall through to `*`. Note: `rediseno-v5` adds `/preview-v2` (unlisted in `robots.ts` disallow).
- **WAF / Bot behavior (`--ua-matrix`):** **Not tested** (`--ua-matrix` requires site-owner authorization). Standard fetcher received `200 OK` on `/` and `/links` via Vercel edge with no CAPTCHA/challenge.

---

## 5. Discovery & Standards Status Notes

*(Vendor matrix checked `2026-09-23` — 77 days before `2026-12-09`, exceeding the 60-day refresh threshold; run `/seo agentic refresh` to re-verify fast-moving rows.)*

| Item | Status / Posture | Date Checked | Notes |
|---|---|---|---|
| **`/llms.txt`** | Community proposal (`llmstxt.org` v2) | 2026-09-23 | Checked by Lighthouse (`llms-txt`); ignored by Google Search; no consumer agent confirmed to fetch it. |
| **Markdown (`Accept: text/markdown`)** | Plain HTTP content negotiation (RFC 9110) + practice | 2026-09-23 | Optional; no primary source confirms consumer agents send `Accept: text/markdown`. |
| **`Content-Signal`** | Cloudflare CC0 policy (2025-09-24); IETF draft expired 2026-04-04 | 2026-09-23 | Stated preference only; Google does not list or act on it. |
| **WebMCP (`document.modelContext`)** | W3C Web ML Community Group **draft** (not a W3C standard) | 2026-09-23 | Chrome origin trial M149–M156; ChatGPT desktop calls imperative tools only; WebKit opposes; Mozilla neutral. |
| **ARD (`ai-catalog.json`)** | ARD 1.0 community spec (`ards-project/ard-spec`) | 2026-09-23 | Validated by Lighthouse 13.5 `ard-schema`; only publish when real MCP/A2A resources exist. |
| **Web Bot Auth** | IETF **draft** (`draft-ietf-webbotauth-httpsig-protocol-00`, 2026-09-01) | 2026-09-23 | Edge signature verification; not required on origin app code. |
| **MCP Server Card** | Open, unmerged proposal (`SEP-2127`, updated 2026-09-12) | 2026-09-23 | Previous `/.well-known/mcp.json` (`SEP-1649`) closed; N/A for oito today. |

---

## 6. Prioritized Recommendations

1. **Unblock `/desarrollo-web` in `src/app/robots.ts`, replace `Claude-Web`, and decide `Content-Signal` (`03-robots-and-llms.txt` Part 1)** -> Unblocks commercial page for AI search & training crawlers -> *Verify:* `python runtime.py run agentic_check.py https://oitove.com/desarrollo-web --json` (`search_crawlers_blocked_at_root` / `robots-ai-groups`).
2. **Mount all `LabFaq` (`faq-2` + `DesarrolloWebClient`) answers and `LabSolutions` (`show-1`) panels in SSR DOM + add ARIA tablist & single FAQ toggle button + sync `src/lib/seo.ts` `FAQS`** -> Restores full content parity for non-JS agents and accessibility-tree consumers -> *Verify:* Inspect SSR HTML & accessibility snapshot for all 5 FAQ answers and all 4 solutions; rerun `agent_ux_check.py`.
3. **Replace `public/llms.txt` with `03-robots-and-llms.txt` Part 2 (after confirming Instagram handle `oito.vee` vs `oitove`)** -> Resolves `agentic_check.py` `llms-txt` P1 fail and eliminates all `format_notes` -> *Verify:* `python runtime.py run agentic_check.py https://oitove.com/ --json` (`llms-txt: pass`).
4. **Add `name` attributes, `autoComplete`, and `role="alert"` to `LabNewsletter.tsx` and `LinksClient.tsx` forms** -> Enables native `FormData`, browser autofill, and optional WebMCP tool generation -> *Verify:* `python runtime.py run agentic_fix.py webmcp https://oitove.com/links --json` returns non-empty tool scaffold.
5. **Fix `LabNavigation` (`nav-4`) focus-visible tooltips, `961–1260px` container clearance, and `SiteChrome.tsx` `#contenido` skip-link placement** -> Improves keyboard, screen-reader, and vision-agent navigation -> *Verify:* Keyboard Tab test from `Skip to content` lands on `<main>` hero, and dock focus shows labels.
