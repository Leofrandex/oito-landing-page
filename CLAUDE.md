# CLAUDE.md — Guía del proyecto (oito landing)

> **Guía delgada, a propósito.** Este archivo se carga en el contexto de cada sesión, así que se mantiene corto: qué es el proyecto, cómo se trabaja y **punteros** a `docs/`. El conocimiento y las decisiones NO viven aquí — viven en `docs/`.

---

## 1. Qué es este proyecto

Landing page de **oito**, un estudio de automatización e IA para **pymes en Venezuela** (decisión geo 2026-07-21, ver decisiones fijadas). Rediseño publicado en `main`.

Stack y comandos: ver `package.json`. Dos cosas que ese archivo no dice:
- Contacto: solo WhatsApp (ver decisiones fijadas)
- Deploy: Vercel (Analytics + Speed Insights)

---

## 2. Cómo se maneja la documentación

**Regla de oro: `CLAUDE.md` apunta, `docs/` guarda.** Este archivo no es un basurero de decisiones ni de historial; cuanto más engorda, más caro es leerlo cada sesión y menos sirve como guía.

**Empieza siempre por [`docs/index.md`](docs/index.md)** — es el mapa de todo lo que existe. La entrada para V.O.L.T. (base común de vault) es [`oitoweb-vault/00-inicio.md`](oitoweb-vault/00-inicio.md), que enlaza `docs/` sin moverlo. Dónde vive cada cosa:

| Necesitas… | Vas a… |
|---|---|
| Saber qué sigue / estado / SEO / datos pendientes | [`docs/roadmap.md`](docs/roadmap.md) |
| Una decisión vigente (posicionamiento, copy, marca, glass) | [`docs/decisiones-fijadas.md`](docs/decisiones-fijadas.md) |
| Valores visuales exactos (tipografía, glass, paleta, nodos) | [`docs/design-system.md`](docs/design-system.md) — 📐 manda ante cualquier conflicto visual |
| Copy y casos | [`docs/content/copy-deck.md`](docs/content/copy-deck.md) |
| Specs y planes por fase | `docs/superpowers/specs/` y `docs/superpowers/plans/` |
| Ledger de ejecución fase por fase | `.superpowers/sdd/progress.md` |

**Al trabajar:**
- Cuando **fijes una decisión**, va a `docs/decisiones-fijadas.md` (con fecha), NO a este archivo. Aquí, como mucho, se ajusta un puntero.
- Cuando crees un doc con vida propia en `docs/`, **añade su línea a `docs/index.md`**.
- Si una sección de este `CLAUDE.md` empieza a acumular detalle, es señal de que debe **mudarse a `docs/`** y dejar solo el puntero.
- Nada es definitivo hasta estar en `docs/decisiones-fijadas.md` marcado como ✅ FIJADO.

**Estado actual:** rediseño en `oito-page-v5`; siguiente = **Contenido v2** (ver `docs/roadmap.md`).

---

## 3. Convenciones de trabajo

- Responder e interactuar con el usuario en **español**.
- Cada iniciativa: brainstorming → spec aprobado → plan → implementación → verificación.
- Ejecución de planes con **subagent-driven-development** (implementer + reviewer por tarea).
- **Gate de revisión UX/diseño (2026-07-05):** usar `ui-ux-pro-max` + `frontend-design` como **lente de revisión/crítica** (no de generación — la dirección la fija `docs/design-system.md`) al cierre de cada fase Visual y como catch-up de lo ya construido. Auditar estados de interacción, accesibilidad (contraste/targets/foco), jerarquía de CTAs y consistencia; triar hallazgos contra el design-system.
  - **Cómo se ejecuta (2026-08-08):** `/design-review <url>` → subagente `design-review` (7 fases sobre navegador real vía `claude-in-chrome`, viewports 375→1920, WCAG 2.1 AA). Alternativa headless/CI: `node scripts/design-audit.mjs --url <url>` (opt-in, requiere `npm i -D playwright`).
- No fusionar a `main` sin aprobación explícita.

---

## 4. Cierre de sesión (V.O.L.T.)

Al terminar una sesión que cambió el **estado** del proyecto (dinero, alcance, fechas, compromisos con el cliente, fase o bloqueos), corre la skill `cierre-sesion` (`C:/Users/sebastian.castro/.claude/skills/cierre-sesion/SKILL.md`; otros agentes: lean ese archivo y sigan sus pasos). La skill encuentra el tracker de este proyecto en la Bóveda por su `vault_local` y actualiza bitácora, tracker e índice del área.

- **Sube solo estado.** El detalle técnico (código, bugs, nodos, specs) **nunca** sube: se queda en este vault.
- El hook Stop de `.claude/settings.json` (`V.O.L.T/hooks/cierre-aviso.mjs`) solo **avisa** si el vault cambió hoy y la bitácora central no; no bloquea. Sesiones de solo lectura o de solo código sin cambio de estado terminan sin cierre.
