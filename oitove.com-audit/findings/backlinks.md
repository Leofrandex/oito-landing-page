# Backlink Profile Analysis — `https://oitove.com/`

**Audit Date:** 2026-12-09
**Target URL:** `https://oitove.com/` (`oitove.com`)
**Detected Stack:** Next.js (App Router / Turbopack, `/_next/static/`, `X-Nextjs-Prerender: 1`) on Vercel (`Server: Vercel`) — Parsed (`raw/homepage.html`, `raw/homepage.json`, confidence: 0.95)
**Active Tier:** Tier 0 — Basic (Common Crawl Web Graph + Backlink Verification Crawler)

## Backlink Health Score: INSUFFICIENT DATA (0/7 factors scored)

> **Tier 0 Limitations:** Neither Moz API (`MOZ_API_KEY`), Bing Webmaster Tools API (`BING_WEBMASTER_API_KEY`), Keywords Everywhere (`KEYWORDSEVERYWHERE_API_KEY`), nor DataForSEO MCP is configured. Under Tier 0, **no numeric health score, DA, PA, DR, referring domain count, anchor distribution, or spam score can be measured** (`Not Assessed`). Run `/seo backlinks setup` to configure free Moz/Bing keys for a scoreable profile.

---

## 1. Data Sources & Execution Status

| Source | Status | Confidence | Freshness / Details |
|---|---|---|---|
| `backlinks_auth.py --check` | Executed (Tier 0) | 0.95 | `2026-12-09` — Only `commoncrawl` and `verify` available; Moz, Bing, Keywords Everywhere unconfigured |
| `commoncrawl_graph.py oitove.com` | Timed out / Skipped | 0.50 | Latest release `cc-main-2026-sep-oct-nov` (Sep–Nov 2026); canceled after >10 min streaming 2.68 GB `domain-ranks.txt.gz`. CC CDX API (`CC-MAIN-2026-47`, `CC-MAIN-2026-39`) returned HTTP 504 |
| `verify_backlinks.py` | Executed | 0.95 | `2026-12-09T04:45:16Z` — Checked known `sameAs` profile `https://www.instagram.com/oito.vee/` (`unverifiable_js`, HTTP 200) |
| `parse_html.py` (Stage 0 corpus) | Executed | 0.95 | Parsed `raw/homepage.html` (11 external outbound `<a>` links, 11–13 internal links, 3 JSON-LD blocks) |
| `domain_history.py oitove.com` | Executed | 0.95 | WHOIS fallback: created `2026-02-20`, expires `2027-02-20`, registrar `Squarespace Domains LLC`, age `0.8` years |
| `crt.sh` Certificate Transparency | Executed | 0.90 | Observed subdomains: `oitove.com`, `www.oitove.com`, `demos.oitove.com`, `inst.oitove.com`, `n8n.oitove.com` |
| External Web Search Discovery | Blocked / Unavailable | — | Firecrawl CLI blocked (no API key from VPN/proxy IP); DuckDuckGo HTML & Brave Search presented CAPTCHA/429; Bing raw fetch returned generic non-matching SERP; Playwright MCP locked by active browser session |
| Moz / Bing / Keywords Everywhere / DataForSEO | Not Configured | — | No API keys or MCP data available |

---

## 2. Confidence-Weighted Factor Breakdown

| Factor | Weight | Status | Value | Data Source (Confidence) |
|---|---|---|---|---|
| Referring domain count | 20% | warn (Unmeasured) | `Not Assessed` | Not Assessed (requires DataForSEO or Moz) |
| Domain quality distribution | 20% | warn (Unmeasured) | `Not Assessed` | Not Assessed (requires DataForSEO or Moz) |
| Anchor text naturalness | 15% | warn (Unmeasured) | `Not Assessed` | Not Assessed (requires DataForSEO, Moz, or Bing) |
| Toxic link ratio | 20% | warn (Unmeasured) | `Not Assessed` | Not Assessed (requires DataForSEO or Moz) |
| Link velocity trend | 10% | warn (Unmeasured) | `Not Assessed` | Not Assessed (DataForSEO only) |
| Follow/nofollow ratio | 5% | warn (Unmeasured) | `Not Assessed` | Not Assessed (requires DataForSEO or Bing) |
| Geographic relevance | 10% | warn (Unmeasured) | `Not Assessed` | Not Assessed (requires DataForSEO or Bing) |

---

## 3. Domain Authority, History & Presence Signals

| Metric | Value | Status | Source (Confidence) |
|---|---|---|---|
| Domain Registration Date | `2026-02-20` (`0.8` years old) | warn | WHOIS fallback via `domain_history.py` (0.95) |
| Registrar | `Squarespace Domains LLC` | info | WHOIS fallback via `domain_history.py` (0.95) |
| Common Crawl PageRank / Rank | `Not Assessed` (download timed out on `cc-main-2026-sep-oct-nov`) | warn | Common Crawl (0.50) |
| Common Crawl Harmonic Centrality | `Not Assessed` (download timed out on `cc-main-2026-sep-oct-nov`) | warn | Common Crawl (0.50) |
| Moz DA / PA / Spam Score | `Not Assessed` (no `MOZ_API_KEY`) | warn | Not Assessed |
| Keywords Everywhere Open PageRank | `Not Assessed` (no `KEYWORDSEVERYWHERE_API_KEY`) | warn | Not Assessed |
| Indexed / Linkable Site Surface | 1 URL in `sitemap.xml` (`https://oitove.com/`); `robots.txt` disallows `/design-system` and `/desarrollo-web` | warn | `sitemap-discovery.json` & `robots.txt` (0.95) |

---

## 4. Backlink Verification & Known Entity Profiles

| Source URL | Status | HTTP | Target Found | Notes | Source (Confidence) |
|---|---|---|---|---|---|
| `https://www.instagram.com/oito.vee/` | `unverifiable_js` | 200 | `null` (JS-rendered) | Declared in JSON-LD `ProfessionalService.sameAs` and linked from homepage footer. Cannot confirm bio link via raw HTTP GET; verify manually | `verify_backlinks.py` (0.95) |

- **Reciprocal link check:** No confirmed reciprocal links detected (`verify_backlinks.py` returned `0` `verified` HTML backlinks). Note that the homepage links out to `https://www.instagram.com/oito.vee/`.
- **External search mention discovery:** Could not verify external third-party backlinks/mentions automatically because public search scrapers were gated in this environment (Firecrawl API-key requirement on VPN/proxy IP, DuckDuckGo/Brave CAPTCHA, Bing unrendered/generic response, Playwright MCP session lock).

---

## 5. On-Page Link Profile (Outbound vs. Internal Surface)

From `raw/homepage.html` and `raw/sxo-parsed-homepage.json` (`parse_html.py`, confidence: 0.95):

- **Internal links (`parse_html.py`):** 11 links (all pointing to `https://oitove.com/` or anchor fragments `#casos`, `#soluciones`, `#metodologia`, `#faq`). Raw DOM contains 24 `<a>` elements total (13 internal including skip link `#contenido` and `mailto:info@oitove.com` if rendered as anchor/text, 11 external).
- **External outbound links:** 11 links across **2 unique external domains** — all marked `rel="noopener noreferrer"`:

| Destination Domain / URL | Count | Anchor Texts Observed | `rel` Attributes |
|---|---|---|---|
| `https://wa.me/584241344659` | 10 | `"WhatsApp"` (x3), `"Hablemos por WhatsApp"` (x5), empty text with `aria-label="WhatsApp"` (x1), `"WhatsApp"` with `aria-label="Escríbenos por WhatsApp"` (x1) | `noopener`, `noreferrer` |
| `https://www.instagram.com/oito.vee/` | 1 | empty text with `aria-label="Instagram"` | `noopener`, `noreferrer` |

---

## 6. Prioritized Recommendations

| Priority | Finding | Actionable Recommendation |
|---|---|---|
| **High** | **No backlink measurement API configured (Tier 0)** | Register a free Moz API key (`MOZ_API_KEY`, 2,500 rows/month) and Bing Webmaster Tools API key (`BING_WEBMASTER_API_KEY`) via `/seo backlinks setup` to obtain verified referring domains, DA/PA, anchor text ratios, and spam score. |
| **High** | **Single-URL site & young domain (0.8 yrs) limit natural link attraction** | Create dedicated linkable assets beyond the single landing page — e.g., detailed B2B case study pages (cybersecurity lead-routing, logistics RAG outreach, pharma field-force app) and Venezuela SME automation guides/benchmarks that clients, partners, and tech media can reference. |
| **Medium** | **Narrow external entity footprint (`sameAs` = Instagram only)** | Create and verify official profiles on **Google Business Profile** (Caracas, VE), **LinkedIn Company Page**, **GitHub** (e.g., public n8n workflow templates), and **YouTube**; add their URLs to `ProfessionalService.sameAs` and link them in the footer. |
| **Medium** | **No client/partner attribution backlinks observed** | Request partner/directory listings and "Powered by oito" or case-study cross-links from satisfied B2B clients (cybersecurity, logistics, pharma) and local Venezuelan business directories/chambers where appropriate (avoiding generic spam directories). |
| **Low** | **Instagram bio link unconfirmed (`unverifiable_js`)** | Manually verify that `https://oitove.com/` is present and clickable in the `@oito.vee` Instagram bio. |
| **Low** | **Non-production subdomains in CT logs (`demos.oitove.com`, `inst.oitove.com`, `n8n.oitove.com`)** | Ensure service/demo subdomains are `noindex` / auth-gated so they do not compete with or dilute `oitove.com` brand searches. |

---

## Cross-Skill References

- For E-E-A-T and content linkability improvements, run `/seo content https://oitove.com/`.
- For crawlability, `robots.txt` (`Disallow: /desarrollo-web`), and indexation checks, run `/seo technical https://oitove.com/`.
