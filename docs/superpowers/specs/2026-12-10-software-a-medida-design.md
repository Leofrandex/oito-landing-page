# Página de servicio: Software a medida — diseño corto

**Fecha:** 2026-12-10 · **Rama:** `servicios-plantilla` · **Estado:** implementado (2026-12-10)

## Intención
Dar a "Software a medida" su página propia (decisión fijada 2026-12-09: hoy apunta a `/#soluciones`). Debe atraer a pymes en Venezuela que necesitan **portales para clientes, apps móviles o sistemas internos**, y probar capacidad con proyectos reales.

## Objetivos / no-objetivos
- **Sí:** página `/software-a-medida` con la plantilla `ServicePage` ya cerrada (respuesta dividida, tarjetas 2×2/3 col, tarjetas con mini pantalla, matriz comparativa).
- **No:** componentes nuevos de plantilla, capturas reales, nombres o logos de clientes (todo por sector, pendiente de permiso).
- **Anti-objetivo:** que se lea como página de desarrollo web, o que prometa precios o plazos sin base.

## Enfoque
Misma plantilla, solo contenido nuevo (`src/app/software-a-medida/{page,content}.ts`) + mini pantallas en `ServiceBlocks.tsx`. Se descartó una plantilla distinta: la actual ya cubre todos los bloques y mantiene consistencia entre servicios.

## Lo decidido con el usuario
- Tipos de proyecto: portales para clientes · apps móviles · sistemas internos.
- **Proyectos que hemos construido** (los 3 como proyectos del equipo, anonimizados por sector):
  1. *Distribución farmacéutica* — app móvil de rastreo de fuerza de campo (GPS en segundo plano, offline, cámara anti-fraude) + panel supervisor.
  2. *Equipos médicos* — plataforma interna de operaciones (servicio técnico, logística, cobranza, compras, importación desde SAP, firmas, portal de clientes). Proyecto Hospitalar, presentado como del equipo.
  3. *Salud* — PWA de trazabilidad de desechos hospitalarios (pesaje, evidencia fotográfica, firmas, reportes PDF regulatorios).
- **Comparación:** software a medida (oito) vs. **hojas de cálculo y procesos a mano**, con símbolos por fila y grupos.

## Estructura
1. Hero: eyebrow, H1 con palabra en menta, lead, CTA de WhatsApp, imagen `/v2/sol-3.jpg`.
2. Respuesta directa: "¿Qué es el software a medida y cuándo lo necesita mi empresa?" (40–60 palabras).
3. `servicios` — Qué construimos: 3 tarjetas con viñetas.
4. `proyectos` — Proyectos que hemos construido: 3 tarjetas con mini pantalla y etiqueta de sector.
5. Prosa: por qué a medida en Venezuela (offline-first, código a tu nombre, integración con SAP/Excel/WhatsApp).
6. Comparación vs. hojas de cálculo.
7. Pasos (3), FAQ (incluye "¿por qué no comprar un software hecho?"), Sigue explorando.

## Integración
- `sitemap.ts`: añadir `/software-a-medida`.
- Enlaces "Software a medida" en `oitoV2Data.ts` (footer, mini dock, tarjeta de soluciones): **se cambian en el merge**, porque ese archivo también lo toca el agente del blog.

## Queda al criterio del constructor
Redacción final del copy (voz del copy deck, español venezolano neutro), contenido exacto de las mini pantallas, FAQ (5–6), metadata (title ≤ 60, description ~155).
