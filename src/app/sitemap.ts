import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

/* /links queda fuera (noindex, follow). Fechas = último cambio real de cada página. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, string][] = [
    ["", "2026-12-09"],
    ["/desarrollo-web", "2026-12-09"],
    ["/agentes-ia-whatsapp", "2026-12-09"],
    ["/automatizacion-procesos", "2026-12-09"],
    ["/software-a-medida", "2026-12-10"],
    ["/learning-hub", "2026-12-09"],
  ];
  return [
    ...pages.map(([path, date]) => ({ url: `${SITE_URL}${path}`, lastModified: new Date(date) })),
    ...POSTS.map(({ meta }) => ({
      url: `${SITE_URL}/learning-hub/${meta.slug}`,
      lastModified: new Date(meta.updated ?? meta.date),
    })),
  ];
}
