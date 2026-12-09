# Ready-to-Paste Fix Kit — oitove.com (`rediseno-v5`)

Índice de archivos listos para aplicar en el repositorio `rediseno-v5` antes del despliegue a producción.

---

## Archivos incluidos

| Archivo | Destino en el repo | Impacto | Estado |
|---|---|---|---|
| [01-organization-schema.jsonld](01-organization-schema.jsonld) | `src/lib/seo.ts` (`buildJsonLd()`) | Critical | Revisar `TO CONFIRM` (`sameAs`, `foundingDate`) |
| [02-service-and-web-schema.jsonld](02-service-and-web-schema.jsonld) | `src/app/desarrollo-web/page.tsx` | High | Listo (hechos verificados) |
| [03-robots-and-llms.txt](03-robots-and-llms.txt) | `src/app/robots.ts` y `public/llms.txt` | Critical | Confirmar Instagram y política `ai-train` |
| [04-titles-and-descriptions.csv](04-titles-and-descriptions.csv) | `page.tsx` de `/`, `/desarrollo-web`, `/links` y futuras rutas | High | Listo (validado con `metadata_template.py`) |
| [05-copy-and-offsite.md](05-copy-and-offsite.md) | `LabHero.tsx`, `LabSolutions.tsx`, `LabFaq.tsx`, `LabFooter.tsx` y perfiles | High | Revisar `TO CONFIRM` antes de pegar |

---

## Checklist rápido de despliegue (`rediseno-v5` → `main`)

1. **Corregir fuga de `canonical` y `openGraph.url`:** mover `alternates: { canonical: "/" }` y `openGraph.url: "/"` desde `src/app/layout.tsx` hacia `src/app/page.tsx`.
2. **Bloquear rutas de laboratorio:** añadir `robots: { index: false, follow: false }` (o `notFound()` en producción) en `src/app/comparativa-glass/page.tsx` y mantener `/preview-v2` fuera del sitemap.
3. **Actualizar `src/app/robots.ts` y `src/app/sitemap.ts`:** quitar `Disallow: /desarrollo-web`, reemplazar `Claude-Web` por `Claude-SearchBot` / `Claude-User`, añadir `OAI-SearchBot`, y publicar `/`, `/desarrollo-web` (y `/links` si se mantiene indexable) en `sitemap.ts` con fechas `lastModified` reales.
4. **Sincronizar Schema (`src/lib/seo.ts`):** reemplazar `FAQS` viejo por `FAQ_ITEMS` (o usar `01-organization-schema.jsonld`) e inyectar `02-service-and-web-schema.jsonld` en `/desarrollo-web/page.tsx`.
5. **Render SSR completo (`LabSolutions.tsx` y `LabFaq.tsx`):** mantener las 4 soluciones (incluido el enlace `Ir a desarrollo web`) y todas las respuestas FAQ en el HTML inicial sin desmontarlas con `AnimatePresence`.
6. **Correcciones móviles críticas (`lab.module.css`):** ajustar `.nav4FloatingDock` para no desbordar `360–375px` (`bottom: 16px`, compacto/scroll), mantener logo `oito` visible arriba en móvil, ocultar SVG horizontal de `how8Wrap` en móvil, elevar tamaños táctiles `>=44px` (`foot-8`, `faq-2`) y inputs `>=16px` (`font-size: 1rem`) para evitar zoom en iOS.
7. **Optimización de imágenes y headers (`next.config.ts`, `src/app/icon.png`):** usar `next/image` en `LabSolutions`, `LabMethodology` y `DesarrolloWebClient`, reducir `src/app/icon.png` de `3375×3375` (293 KB) a `192×192`, borrar `.png` sobrantes de `public/v2/`, y añadir headers de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `CSP`).

---

## Elementos `TO CONFIRM` (no inventados en el Fix Kit)

- **Instagram oficial:** `https://www.instagram.com/oito.vee/` (`seo.ts`, `llms.txt`, `gbp-checklist.md`) vs `https://instagram.com/oitove` (`LabFooter.tsx:14`).
- **Frecuencia de `oito recap` y conteo de lectores:** `semanal` vs `Dos entregas al mes`, veracidad de `"El diario #1 de IA en Venezuela"`, y si `640 lectores` es dato real medido.
- **Indexación de `/links`:** decidir si `/links` queda `index, follow` (añadir copy >=200 palabras + metadata completa) o `noindex, follow` como hub bio de redes.
- **Política de entrenamiento de IA:** mantener `GPTBot`/`ClaudeBot`/`Google-Extended` permitidos (`ai-train=yes`) o bloquear entrenamiento conservando buscadores (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`).
- **Datos comerciales opcionales para Schema/Copy:** `foundingDate`, rangos referenciales de precios en USD (`priceRange`), horarios de atención (`openingHoursSpecification`), nombres/logos de casos reales con permiso del cliente y reactivación de `LabAbout` con fotos reales.
- **Llaves para medición real post-deploy:** configurar `GOOGLE_API_KEY` (PSI/CrUX), verificar `https://oitove.com` en Google Search Console + Bing Webmaster Tools (`IndexNow`), y opcionalmente `MOZ_API_KEY` gratuita para backlinks.

---

## Verificación tras desplegar

```bash
python "C:/Users/sebastian.castro/.gemini/config/plugins/claude-seo/scripts/runtime.py" run transport_check.py https://oitove.com/ --json
python "C:/Users/sebastian.castro/.gemini/config/plugins/claude-seo/scripts/runtime.py" run agentic_check.py https://oitove.com/ --json
python "C:/Users/sebastian.castro/.gemini/config/plugins/claude-seo/scripts/runtime.py" run agentic_check.py https://oitove.com/desarrollo-web --json
```
