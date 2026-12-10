# Re-auditoría SEO & GEO — rama `lanzamiento-v5` (build de producción local)

**Fecha:** 2026-12-10 · **Base de comparación:** `oitove.com-audit/` (2026-12-09)
**Alcance:** `next start` en `localhost:3011` — 13 URLs del sitemap + `/links`, `/blog` y rutas de laboratorio.

## 1. Veredicto

- **SEO Health Score estimado: ~80/100** (ayer `rediseno-v5`: 55 · producción v1: 70).
- **AI Search / GEO estimado: ~70/100** (ayer: 49).
- Los 4 bloqueadores críticos de ayer están resueltos. Lo que queda no bloquea el lanzamiento: `llms.txt` desactualizado, falta CSP, imágenes del hub sin dimensiones y autoridad off-site.

> **Limitación:** los scripts de claude-seo rechazan `localhost` (protección SSRF), así que esta re-auditoría se hizo con peticiones propias al build local y revisión en navegador, no con el pipeline completo. Los puntajes son estimaciones con la misma ponderación de ayer. Sin GSC, CrUX, PSI ni backlinks. **Repetir el pipeline completo sobre `https://oitove.com` después del deploy.**

## 2. Ayer vs hoy

| Hallazgo de ayer (2026-12-09) | Hoy |
|---|---|
| `robots.ts` bloqueaba `/desarrollo-web`; faltaban OAI-SearchBot y Claude-SearchBot | ✅ Todo `Allow`; bots de búsqueda IA declarados |
| Sitemap incompleto | ✅ 13 URLs: home, 4 servicios, hub y 6 artículos; `/links` fuera |
| `canonical: "/"` filtrado a subpáginas | ✅ Cada ruta tiene canonical propio |
| `/comparativa-glass` y `/preview-v2` indexables | ✅ 404 en producción |
| Soluciones y FAQ fuera del HTML inicial (SSR) | ✅ 4 soluciones y 6/6 FAQ en el HTML inicial |
| `FAQPage` desfasado con el DOM | ✅ 6 preguntas en JSON-LD = 6 en la página |
| H1 del home sin "automatización", "IA", "Venezuela" | ✅ "Automatización con IA para empresas en Venezuela" |
| Instagram inconsistente | ✅ `oito.ve` en schema y `llms.txt` |
| Sin páginas de servicio ni blog | ✅ 4 páginas de servicio (1.200–1.700 palabras, `Service` + `BreadcrumbList` + `FAQPage`) y learning hub con 6 artículos (`BlogPosting`) |
| `icon.png` de 293 KB | ✅ 9 KB |
| Sin headers de seguridad | ✅ nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy y HSTS · ⚠️ falta CSP |
| Móvil: dock desbordado, inputs <16px, salto al contenido | ✅ 0 px de desborde a 375 px en 6 páginas; input de 16 px con `name`; skip link primero |
| `/links` thin content | ✅ `noindex, follow` |

## 3. Puntaje estimado por categoría

| Categoría | Peso | Ayer | Hoy | Pendiente principal |
|---|---:|---:|---:|---|
| Technical SEO | 22% | 58 | 88 | Falta CSP |
| Content Quality | 23% | 54 | 72 | "Quiénes somos" oculto; casos anónimos (E-E-A-T) |
| On-Page SEO | 20% | 56 | 88 | — |
| Schema | 10% | 52 | 85 | `sameAs` solo con Instagram |
| Performance (lab, sin throttling) | 10% | 64 | 75 | JS ~200 KB; LCP 1,7 s y CLS 0 en local (no es dato de campo) |
| AI Search (GEO) | 10% | 49 | 70 | `llms.txt` sin `/software-a-medida` ni 3 artículos |
| Images | 5% | 38 | 75 | Portadas del hub con `<img>` sin `width`/`height` |
| **Total** | 100% | **55** | **~80** | |

## 4. Lo que queda, por prioridad

**Antes de lanzar (≈15 min en total):**
1. **`public/llms.txt` desactualizado (Media).** Faltan `/software-a-medida` y 3 artículos: `ia-sin-cambiar-crm-n8n`, `whatsapp-business-app-vs-api-ia` y `n8n-vs-make-zapier-pymes`. Esto le resta a la citabilidad en asistentes de IA.
2. **Portadas del learning hub (Baja).** Las 6 portadas son `<img>` sin `width`/`height` ni `loading="lazy"`. Riesgo de layout shift y de carga extra. El `alt=""` es correcto porque son decorativas.

**Después de lanzar (semanas 1–4):**
3. **Content-Security-Policy (Baja-Media).** Es el único header de seguridad que falta. Requiere probar GSAP, framer-motion, Vercel Analytics y el formulario hacia n8n.
4. **Consolas (Alta, off-site).** Alta en Google Search Console y Bing Webmaster, y envío del sitemap el día del deploy.
5. **Entidad off-site (Media).** Perfil de Google Business (`docs/gbp-checklist.md`) y perfiles de LinkedIn y GitHub para sumar a `sameAs`.
6. **E-E-A-T (Media).** Reactivar "Quiénes somos" cuando haya material del equipo, y pedir permiso para nombrar al menos 1 caso real.
7. **Re-auditoría completa sobre `https://oitove.com`** con el pipeline de claude-seo, a 30 días (2027-01-08).

## 5. Evidencia

- `raw/local-crawl.json`: status, title, description, canonical, robots, H1, palabras en el HTML inicial, tipos JSON-LD, imágenes y enlaces internos por URL, más los headers del home.
- `raw/robots.txt`.
- Navegador a 375 px: `scrollWidth = 375` en `/`, `/learning-hub`, la guía pilar, `/agentes-ia-whatsapp`, `/software-a-medida` y `/links`.
