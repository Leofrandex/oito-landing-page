# Fix 05 — Copy Rewrites (Answer-Blocks, SSR & Off-Site Profiles)

> **Verified-Facts / `TO CONFIRM` Honesty Gate:** Ninguno de estos textos inventa precios fijos, métricas de clientes ni testimonios sin verificar. Los elementos por confirmar están marcados explícitamente con `TO CONFIRM`.

---

## 1. Home (`/`) — Hero H1 & Subtítulo SEO-friendly (`LabHero.tsx`)

- **H1 actual (`rediseno-v5`):** `Tu empresa opera con inteligencia real.` *(pierde las keywords principales `automatización`, `IA` y `Venezuela`)*.
- **Propuesta H1 (mantiene diseño corto + recupera SEO):**
  > **Automatización con IA** para empresas en Venezuela.
  - *Alternativa si quieres mantener la frase actual como gancho:*
    **`H1`:** `Automatización e inteligencia artificial` *(eyebrow/apoyo visible dentro del `<h1>`)* + `Tu empresa opera con inteligencia real.`
- **Subtítulo (primeros 40–60 palabras optimizadas para AI Overviews / GEO):**
  > Diseñamos e integramos **agentes de IA en WhatsApp, automatizaciones operativas y software a medida** conectados a las herramientas que tu empresa ya usa en Venezuela, con primeras entregas en **2 a 4 semanas**.

---

## 2. Home (`/`) — Bloque Direct-Answer para Citabilidad (Soluciones + FAQ en SSR)

Regla técnica obligatoria antes de publicar `rediseno-v5`:
- En `LabSolutions.tsx` (`show-1`), renderizar los 4 paneles en el DOM inicial (ocultando inactivos visualmente con CSS o `hidden`/tabs ARIA, **sin desmontarlos** de React) para que Googlebot, OAI-SearchBot y PerplexityBot lean los 4 servicios y el enlace a `/desarrollo-web` sin JavaScript.
- En `LabFaq.tsx` (`faq-2`) y `DesarrolloWebClient.tsx`, usar `<details>`/`<summary>` nativo o mantener las respuestas montadas en DOM.
- En `src/lib/seo.ts`, importar `FAQ_ITEMS` de `src/components/v2-lab/oitoV2Data.ts` (o retirar `FAQPage` ya que Google Search retiró los rich results de FAQ el 2026-05-07).

### Pregunta faltante de alto impacto comercial (agregar a `FAQ_ITEMS`)
> **¿Cuánto cuesta implementar una automatización o agente de IA?**
> Cada proyecto se cotiza según el flujo y las integraciones necesarias (WhatsApp Business API, CRM, facturación). Empezamos con una conversación gratuita por WhatsApp para definir el alcance exacto y entregarte una propuesta cerrada antes de iniciar. *(TO CONFIRM: agregar rango orientativo en USD cuando el negocio defina piso de proyecto).*

---

## 3. `/desarrollo-web` — Señal geográfica Venezuela & Comparativa Rápida

- **Subtítulo Hero (`DesarrolloWebClient.tsx`):**
  > Diseñamos y desarrollamos páginas web profesionales en **Venezuela** con Next.js, diseñadas para cargar al instante en móvil, posicionar en Google y convertir visitas en conversaciones por WhatsApp.
- **Sección comparativa sugerida (responde búsqueda frecuente "WordPress vs Next.js"):**
  - Incluir tabla breve: *Velocidad móvil / Seguridad sin plugins / Integración con IA y n8n / Propiedad del código 100% tuyo*.
- **TO CONFIRM (en `/desarrollo-web`):**
  - Rango referencial de inversión en USD (landing vs sitio corporativo vs web app).
  - 2–3 capturas reales o demos navegables de proyectos web aprobados por clientes.

---

## 4. `/links` y `oito recap` — Limpieza de Contradicciones

1. **Unificar periodicidad de `oito recap`:** decidir entre `semanal` (`LabNewsletter.tsx`, `LinksClient.tsx`) vs `Dos entregas al mes` (`LabFooter.tsx` `foot-9`).
2. **Validar o retirar afirmaciones no verificadas:**
   - `RecapCover.tsx`: `"El diario #1 de IA en Venezuela"` → reemplazar por `"El resumen práctico de IA para empresas en Venezuela"` si no existe respaldo medible.
   - `LabNewsletter.tsx`: `useState(640)` (`"Más de 640 lectores"`) → confirmar conteo real de suscriptores en n8n/DB o cambiar a `"Ediciones prácticas · Cero spam"`.
3. **Añadir atributos `name`** a los 4 campos de `LinksClient.tsx` (`nombre`, `correo`, `empresa`, `interes`) y `<label>` + `name="correo"` + `autoComplete="email"` en `LabNewsletter.tsx`.

---

## 5. Perfiles Off-Site & Consistencia de Entidad (`sameAs`)

### Contradicción crítica a resolver primero
- `src/lib/seo.ts:18`, `src/components/Footer.tsx:46`, `public/llms.txt:24` y `docs/gbp-checklist.md` apuntan a **`https://www.instagram.com/oito.vee/`**.
- `src/components/v2-lab/LabFooter.tsx:14` apunta a **`https://instagram.com/oitove`**.
- **Acción:** confirmar cuál es el handle activo y dejar uno solo en todos los archivos.

### Bios listas para copiar en perfiles externos
- **Instagram / X (<=150 chars):**
  `Estudio de automatización e IA para pymes en Venezuela. Agentes WhatsApp, procesos n8n, software y web a medida. 👇 Hablemos:` + `https://oitove.com/links`
- **LinkedIn / GitHub / Clutch / Directorios VE:**
  `oito es un estudio tecnológico en Venezuela especializado en agentes de IA para ventas y atención por WhatsApp, automatización de procesos operativos (n8n, CRM, facturación), software a medida y desarrollo web en Next.js. Trabajamos de forma remota con empresas hispanohablantes.`
  - **NAP exacto para directorios y GBP (SAB):** Nombre: `oito` · Área de servicio: `Caracas, Venezuela (remoto)` *(sin publicar calle)* · Teléfono: `+58 424-1344659` · Correo: `info@oitove.com` · Web: `https://oitove.com`.
- **Pendiente off-site de mayor retorno GEO:** crear/verificar **Google Business Profile** (`docs/gbp-checklist.md`), página de empresa en **LinkedIn**, organización **GitHub**, y canal de **YouTube** con demos reales de agentes WhatsApp y n8n (enlaces en `sameAs` dentro de `01-organization-schema.jsonld`).
