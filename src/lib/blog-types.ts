/** Metadatos de un artículo del blog. Cada post vive en src/content/blog/<slug>.tsx y exporta `meta` + un componente por defecto con el cuerpo. */
export type PostMeta = {
  slug: string;
  /** <title> SEO (≤ 60 caracteres, sin " | oito": la plantilla no lo añade). */
  title: string;
  /** Meta description, 120–155 caracteres. */
  description: string;
  /** H1 visible (puede ser más largo que el title). */
  h1: string;
  /** ISO yyyy-mm-dd */
  date: string;
  updated?: string;
  readingMinutes: number;
  keyword: string;
  category: 'Guía' | 'WhatsApp e IA' | 'Automatización' | 'Costos y ROI';
  /** Respuesta directa de 40–60 palabras que se muestra arriba del cuerpo. */
  answer: string;
  /** Índice: cada id debe existir como <h2 id> en el cuerpo. */
  toc: { id: string; label: string }[];
  /** Página de servicio a la que empuja el artículo (CTA final). */
  service: { href: string; label: string };
};
