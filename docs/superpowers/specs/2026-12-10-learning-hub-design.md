# oito learning hub: página real — diseño corto

**Fecha:** 2026-12-10 · **Estado:** aprobado por el usuario · **Rama:** `rediseno-v5`

## Intención

Reemplazar `/blog` (nunca publicado en `main`) por **oito learning hub** en `/learning-hub`. Tiene que explicar qué es el hub y su misión, mostrar los artículos y captar suscriptores para oito recap. Las decisiones de nombre, slug y estructura ya están en `docs/decisiones-fijadas.md` (2026-12-09 y 2026-12-10).

## Combinación elegida en el comparador

```
Logo: logo-svg-3-bloque · Hero: hero-10 · Propósito: about-5 · Artículos: blog-2 · oito recap: stepper · Artículo: blog-13
```

## Qué se construye

1. **`/learning-hub`**, en este orden:
   1. Hero 10. El logo SVG 3 reemplaza el eyebrow de texto.
   2. About 5.
   3. Blog 2.
   4. Stepper de oito recap, con el formulario real de `/api/newsletter`.
2. **`/learning-hub/<slug>`**, con el layout Blog 13:
   - índice fijo y scroll-spy;
   - respuesta corta y portada nueva;
   - el cuerpo del artículo.

   Después del cuerpo se mantienen el CTA de WhatsApp más el servicio y "Sigue leyendo", como en `/blog/[slug]`. Metadata y JSON-LD igual que hoy, con las rutas nuevas. `isPartOf` apunta a `/learning-hub#blog`.
3. **Migración:**
   - Redirecciones permanentes `/blog` → `/learning-hub` y `/blog/:slug` → `/learning-hub/:slug`, en `next.config.ts`.
   - Actualizar sitemap, breadcrumbs, enlaces internos (páginas de servicio, 404, footer en `oitoV2Data`) y el ícono del dock. "Blog" pasa a "Learning hub".
4. **Portadas:**
   - Mapa slug → portada en `src/lib/blog.ts`, para no tocar los 6 archivos de contenido.
   - La portada de cada artículo también se usa como imagen OG/JSON-LD.
5. **Limpieza:**
   - Se borran `/preview-learning-hub` y las variantes no elegidas (hero-43/47, about-12, blog-10/7).
   - Se borran las propuestas de logo no elegidas.
   - `src/app/blog/` desaparece. Su CSS (`blog.module.css`, usado por la 404 y por la prosa) se mueve a `src/app/learning-hub/`.

## No-objetivos

- No se renombra `src/content/blog`.
- No hay archivo de ediciones del recap.
- No se cambia el contenido de los artículos.

## Decisiones del builder

- Los componentes quedan con una sola variante: se quita la prop `variant` y el código muerto.
- Se elimina el caption "Imagen de portada provisional.", porque las portadas ya son definitivas.
- La foto real de la cita de Sebastián sigue pendiente. Mientras tanto se muestran las iniciales "SC".

## Approaches

Solo hay un camino sensato: reusar los componentes del comparador ya verificados y borrar el resto. Reescribir desde cero duplicaría trabajo. Conservar las variantes dejaría código muerto en el bundle.
