# Ronda 2 — Re-auditoría con correcciones aplicadas y plan para llevarlo al máximo

**Fecha:** 2026-12-10 · **Build:** `lanzamiento-v5` @ `a67536e` (`next start`, `localhost:3011`)

## Puntaje estimado

| Categoría | Peso | Ayer | Ronda 1 | Ronda 2 | Qué cambió en la ronda 2 |
|---|---:|---:|---:|---:|---|
| Technical SEO | 22% | 58 | 88 | 90 | `llms.txt` completo |
| Content Quality | 23% | 54 | 72 | 72 | — |
| On-Page SEO | 20% | 56 | 88 | 85 | Detectado: 4 páginas de servicio sin `og:image` |
| Schema | 10% | 52 | 85 | 85 | Detectado: autor de artículos = organización, no persona |
| Performance | 10% | 64 | 75 | **65** | Medido con throttling móvil real (antes era sin throttling) |
| AI Search (GEO) | 10% | 49 | 70 | 75 | `llms.txt` con 15 enlaces (4 servicios + 6 guías) |
| Images | 5% | 38 | 75 | 80 | Portadas con `width`/`height` y `loading="lazy"` |
| **Total** | | **55** | **~80** | **~80** | La medición más estricta de performance compensa lo ganado |

## Performance móvil medida (Slow 4G: 150 ms RTT, 1,6 Mbps · CPU 4× más lento — preset de Lighthouse)

| Página | LCP | TBT | CLS | JS (comprimido) |
|---|---:|---:|---:|---:|
| `/` | 2,3–2,8 s | 2,5 s (5,3 s con los hilos animados*) | 0 | 231 KB |
| `/agentes-ia-whatsapp` | 2,5 s | 2,1–2,6 s | 0 | 243 KB |
| `/software-a-medida` | 2,3 s | 1,9 s | 0 | 243 KB |
| `/learning-hub` | 2,4 s | 3,0 s | 0 | 202 KB |
| Guía pilar | 3,1 s (portada) | 2,1 s | 0 | 245 KB |

Umbrales de Google: LCP bueno < 2,5 s · TBT bueno < 200 ms · CLS bueno < 0,1.
**Lectura:** CLS es perfecto y LCP está en el límite. **TBT es el punto débil**: el teléfono pasa ~2 s ejecutando JavaScript antes de responder bien al toque. Perfil de CPU en `/software-a-medida`: ~0,9 s es la evaluación de módulos de React/Next y los componentes cliente, ~0,85 s es layout/estilo.
\* En Chromium headless los hilos (WebGL) se dibujan por software, así que ese 5,3 s exagera lo que pasa en un teléfono con GPU. Los hilos son 🔒 innegociables: solo se pueden abaratar, no quitar.

## Plan para llevarlo al máximo (~90+)

### Antes de lanzar — rápidos, en código (≈1 h)
1. **`og:image` en las 4 páginas de servicio (Alta · 10 min).** El `openGraph` de cada página reemplaza al de la raíz y pierde la imagen: al compartir en WhatsApp o LinkedIn sale sin foto. Usar la imagen del hero de cada servicio.
2. **Enlaces servicio ↔ guía (Alta · 30 min).** Las guías reciben pocos enlaces (n8n vs Make: 3; App vs API: 4) y las páginas de servicio no enlazan a ninguna. Agregar "Guías relacionadas" en la plantilla de servicio:
   - Agentes → cuánto cuesta, Pago Móvil/BCV, App vs API
   - Automatización → IA sin cambiar de CRM, n8n vs Make
   - Software y Web → guía pilar
3. **Tracker de Apollo (Baja · 5 min).** Hoy carga con `afterInteractive` y un `nocache` aleatorio que impide el caché del navegador. Pasarlo a `lazyOnload` y quitar el `nocache` saca trabajo del arranque.
4. **Fuente Varela Round sin preload (Baja · 2 min).** Solo se usa en el wordmark "oito"; no necesita competir con el texto del hero.

### Necesita tu decisión
5. **Autor de los artículos = Sebastián Castro (`Person`) en vez de la organización.** Es la señal de E-E-A-T más barata, y el hub ya muestra tu foto y nombre. ¿Se puede publicar tu nombre como autor?

### Después de lanzar — performance (1–2 días, medir antes y después)
6. **Bajar TBT:** cargar con `dynamic()` los componentes cliente que están bajo el pliegue (FAQ, newsletter, comparación) y revisar qué de framer-motion se carga en las páginas que no animan. Meta: TBT < 600 ms en servicios.
7. **Hilos más baratos en móvil:** limitar a ~30 fps y DPR 1 en pantallas táctiles. Se ven igual y gastan la mitad.
8. **Portadas del hub con tamaños responsivos:** hoy se sirve el webp de 1600 px a un teléfono de 412 px (266 KB en el hub). Generar 800 px o pasar a `next/image`.
9. **Content-Security-Policy:** el único header de seguridad que falta.

### Después de lanzar — fuera del código (lo que más mueve el ranking)
10. **Search Console + Bing Webmaster** el día del deploy, con envío del sitemap.
11. **PageSpeed Insights** sobre oitove.com para confirmar estos números con la herramienta oficial; a las 4 semanas, Core Web Vitals de campo.
12. **Google Business Profile** (Caracas, área de servicio) y perfiles en LinkedIn y GitHub → sumar a `sameAs`.
13. **E-E-A-T:** reactivar "Quiénes somos" y nombrar al menos un caso real con permiso.
14. **Re-auditoría completa** con el pipeline de claude-seo sobre `https://oitove.com` a 30 días (2027-01-08).

## Evidencia
`raw/local-crawl-2.json` · `raw/perf-mobile.json` · `raw/perf-mobile-rm.json` (con reduced-motion) · perfil de CPU de `/software-a-medida` (resumen arriba).
