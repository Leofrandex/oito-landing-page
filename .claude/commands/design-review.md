---
description: Revisión de diseño de 7 fases (WCAG AA, responsive, interacción) sobre una página o URL
argument-hint: [url-o-archivo] [foco opcional, ej. "nav móvil" o "hero"]
---

Usa el subagente **design-review** para auditar el objetivo de abajo. Maneja un navegador real
vía el MCP `claude-in-chrome`, captura cada tier de viewport y devuelve hallazgos rankeados
(Bloqueantes → Nitpicks), en español.

Objetivo: $1
Foco (opcional): $2

Si no se dio objetivo, pide la URL del dev server corriendo (`npm run dev`, normalmente
`http://localhost:3000`) — no la asumas.

El subagente debe leer `docs/design-system.md` antes de juzgar: ante conflicto visual, el
design-system manda. Arregla los hallazgos Bloqueantes y de severidad Alta antes de reportar el
trabajo como completo.

Si no se puede abrir un navegador, cae a `node scripts/design-audit.mjs --url <url>` y reporta
solo los hallazgos heurísticos, etiquetados claramente como tales.
