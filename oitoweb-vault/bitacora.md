---
title: oitoweb — Bitácora del vault
tags: [bitacora, oitoweb]
updated: 2026-12-08
---

> [!info] Lo más nuevo arriba. Hitos del vault desde 2026-10-21. El detalle de ejecución sigue en `.superpowers/sdd/progress.md`; las decisiones, en [docs/decisiones-fijadas.md](../docs/decisiones-fijadas.md).

## 2026-12-08 — Rediseño v2: prototipo interactivo, Hero de hilos y portada de oito recap
- **Posicionamiento y arquitectura (Opción A):** **oito** se reposiciona como **partner tecnológico de empresas con soluciones de Inteligencia Artificial** (foco Venezuela, contacto directo por WhatsApp). Rutas activas: `/` (nuevo Home de 8 bloques) y `/links` (intacto); `/desarrollo-web` y `/blog` quedan para fase 2.
- **Laboratorio interactivo desplegado en preview (sin tocar producción `oitove.com`):** `/preview-v2` y `/preview-v2/recap-cover` publicados en `https://oito-landing-page-hkqs1m1rt-sebastians-projects-9a344fb5.vercel.app/preview-v2`.
- **Combinación de bloques fijada:** `nav-4` (con botón `oito recap`, sin `Links`), `hero-34-hilos`, `sp-9` (stack tecnológico mientras llegan logos/permisos de clientes), `show-1` (4 pilares: Agentes de IA, Automatización de procesos operativos, Plataformas y software a medida con IA, Desarrollo de páginas web), `how-8` (3 visuales oscuros editoriales), `about-6` (retratos y bios del equipo), `news-3` (`oito recap`), `faq-2`, `foot-8`.
- **Hero WebGL (`Threads.tsx`) fijado:** `amplitude=2.00`, `distance=0.00`, `speed=1.0`, `opacity=1.00`, `lineCount=31`, `dpr=0.85`, `mask=false`, `veils={left:true, right:true, bottom:true}`, `enableMouseInteraction=false`, contenido al Hero con pausa automática vía `IntersectionObserver`.
- **Newsletter `oito recap` (*El diario #1 de IA en Venezuela*):** portada vertical centrada `7:8` en HTML/SVG (`RecapCover.tsx`) aprobada e integrada en `/preview-v2`.
- **Notas técnicas para la próxima sesión:** redactar spec y plan de implementación definitiva sobre `/`; adaptar `src/app/api/newsletter/route.ts` para aceptar suscripción solo-correo desde Home sin romper el formulario completo de `/links`; reemplazar fotos placeholder del equipo (`public/v2/team-*.jpg`) por fotos y bios reales.

## 2026-10-21 — base común de vault
- Se crea `oitoweb-vault/` con [00-inicio.md](00-inicio.md) y esta bitácora. `docs/` **no se movió**: lo citan `CLAUDE.md`, el subagente y el comando `design-review` (`.claude/`) y comentarios del código. `00-inicio.md` lo enlaza como pendientes, decisiones y referencias.
- La ficha de la Bóveda (`oitoweb.md`) apunta ahora su `entrada` a `oitoweb-vault/00-inicio.md`.
