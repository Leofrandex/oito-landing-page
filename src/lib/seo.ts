import { FAQ_ITEMS, SOLUTIONS_ITEMS } from "@/components/v2-lab/oitoV2Data";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/constants";

export const SITE_URL = "https://oitove.com";
const ORG_ID = `${SITE_URL}/#org`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type Faq = { q: string; a: string };

export function faqPage(id: string, faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** JSON-LD del home: ProfessionalService + WebSite + WebPage + FAQPage (fuente única: FAQ_ITEMS del home v2). */
export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: "oito",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo_oito.png` },
        image: `${SITE_URL}/logo_oito.png`,
        description:
          "Estudio de automatización e IA para pymes en Venezuela. Automatizamos lo repetitivo de tu negocio para que tú te enfoques en crecer.",
        email: "info@oitove.com",
        telephone: "+584241344659",
        sameAs: [INSTAGRAM_URL],
        /* Service area business: la dirección verificable es privada (GBP);
         * aquí solo ciudad y país, nunca la calle. */
        address: { "@type": "PostalAddress", addressLocality: "Caracas", addressCountry: "VE" },
        areaServed: { "@type": "Country", name: "Venezuela" },
        knowsLanguage: "es",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+584241344659",
          email: "info@oitove.com",
          url: WHATSAPP_URL,
          availableLanguage: ["es"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluciones de IA, automatización y desarrollo web",
          itemListElement: SOLUTIONS_ITEMS.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              serviceType: s.category,
              description: s.summary,
              url: `${SITE_URL}${s.href ?? "/#soluciones"}`,
              provider: { "@id": ORG_ID },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "oito",
        inLanguage: "es",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "oito | Automatización e IA para Empresas en Venezuela",
        inLanguage: "es",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
      faqPage(`${SITE_URL}/#faq`, FAQ_ITEMS),
    ],
  };
}

/** JSON-LD de una página de servicio: WebPage + BreadcrumbList + Service (+ FAQPage opcional). */
export function buildServiceJsonLd(opts: {
  path: string; // "/agentes-ia-whatsapp"
  name: string;
  breadcrumb: string;
  serviceType: string;
  description: string;
  offers?: { name: string; description: string }[];
  faqs?: Faq[];
}) {
  const url = `${SITE_URL}${opts.path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: opts.name,
      description: opts.description,
      inLanguage: "es",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    breadcrumbList(`${url}#breadcrumb`, [
      { name: "Inicio", url: `${SITE_URL}/` },
      { name: opts.breadcrumb, url },
    ]),
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: opts.name,
      serviceType: opts.serviceType,
      description: opts.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "Venezuela" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: WHATSAPP_URL,
        availableLanguage: ["es"],
      },
      ...(opts.offers && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: opts.name,
          itemListElement: opts.offers.map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o.name, description: o.description },
          })),
        },
      }),
    },
  ];
  if (opts.faqs?.length) graph.push(faqPage(`${url}#faq`, opts.faqs));
  return { "@context": "https://schema.org", "@graph": graph };
}

export function breadcrumbList(id: string, items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** Inyecta JSON-LD escapando "<" para que ningún texto pueda cerrar el <script>. */
export function jsonLdHtml(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
