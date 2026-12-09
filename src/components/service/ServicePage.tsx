import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabFooter from '@/components/v2-lab/LabFooter';
import { FaqDetailsList } from '@/components/v2-lab/LabFaq';
import { OITO_WHATSAPP } from '@/components/v2-lab/oitoV2Data';
import { buildServiceJsonLd, jsonLdHtml } from '@/lib/seo';
import styles from '@/components/v2-lab/lab.module.css';
import s from './service.module.css';

/** Contenido de una página de servicio. Solo datos: la plantilla pone diseño, schema y SSR. */
export type ServicePageContent = {
  path: string; // "/agentes-ia-whatsapp"
  breadcrumb: string; // "Agentes de IA para WhatsApp"
  serviceName: string; // nombre del Service en JSON-LD
  serviceType: string;
  schemaDescription: string;
  eyebrow: string;
  /** H1: `before` + `highlight` (en menta) + `after`. */
  h1: { before: string; highlight: string; after?: string };
  lead: string;
  ctaLabel: string;
  image: { src: string; alt: string; caption: [string, string] };
  /** Respuesta directa de 40–60 palabras (citabilidad en buscadores e IA). */
  answer: { question: string; text: string };
  /** Bloques de tarjetas (qué hace, casos de uso, entregables…). */
  sections: {
    id: string;
    title: string;
    intro: string;
    cards: { title: string; desc: string; tag?: string; bullets?: string[] }[];
  }[];
  /** Bloque de prosa opcional (contexto local, arquitectura…). */
  prose?: { id: string; title: string; paragraphs: string[] }[];
  comparison?: {
    title: string;
    intro: string;
    columns: [string, string, string];
    rows: [string, string, string][];
  };
  steps: { title: string; intro: string; items: { title: string; desc: string }[] };
  faqs: { q: string; a: string }[];
  related: { href: string; label: string; desc: string }[];
};

export default function ServicePage({ c }: { c: ServicePageContent }) {
  const jsonLd = buildServiceJsonLd({
    path: c.path,
    name: c.serviceName,
    breadcrumb: c.breadcrumb,
    serviceType: c.serviceType,
    description: c.schemaDescription,
    offers: c.sections[0]?.cards.map((card) => ({ name: card.title, description: card.desc })),
    faqs: c.faqs,
  });

  return (
    <main id="top" className={styles.labPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <LabNavigation variant="nav-4" production basePath="/" />

      {/* Hero sin shader WebGL para carga instantánea */}
      <section className={s.hero}>
        <div className={`${styles.container} ${s.heroGrid}`}>
          <div>
            <nav aria-label="Ruta de navegación" className={s.crumbs}>
              <Link href="/">Inicio</Link> <span aria-hidden="true">/</span> <span>{c.breadcrumb}</span>
            </nav>
            <div className={s.eyebrow}>{c.eyebrow}</div>
            <h1 className={`${styles.heading} ${s.h1}`}>
              {c.h1.before} <span style={{ color: '#09bc8a' }}>{c.h1.highlight}</span>
              {c.h1.after}
            </h1>
            <p className={styles.mutedText} style={{ fontSize: '1.05rem', maxWidth: 540, marginBottom: 28 }}>
              {c.lead}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnMintPill}>
                {c.ctaLabel} <ArrowRight size={16} strokeWidth={1.75} />
              </a>
              <Link href="/#soluciones" className={s.ghostLink}>
                Ver todas las soluciones
              </Link>
            </div>
          </div>

          <div className={styles.previewCard} style={{ padding: 16 }}>
            <div className={styles.mediaFrame16x10}>
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                priority
                sizes="(max-width: 960px) 92vw, 560px"
                className={styles.mediaImgCover}
              />
            </div>
            <div className={s.caption}>
              <span style={{ color: '#09bc8a', fontWeight: 700 }}>{c.image.caption[0]}</span>
              <span style={{ color: 'rgba(234,255,246,0.62)' }}>{c.image.caption[1]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Respuesta directa */}
      <section className={styles.sectionPad} style={{ paddingTop: 24, paddingBottom: 24 }}>
        <div className={styles.container}>
          <div className={s.answer}>
            <h2 className={styles.heading}>{c.answer.question}</h2>
            <p>{c.answer.text}</p>
          </div>
        </div>
      </section>

      {c.sections.map((sec) => (
        <section key={sec.id} id={sec.id} className={styles.sectionPad} style={{ paddingTop: 32 }}>
          <div className={styles.container}>
            <div style={{ maxWidth: 660, marginBottom: 34 }}>
              <h2 className={`${styles.heading} ${s.h2}`}>{sec.title}</h2>
              <p className={styles.mutedText}>{sec.intro}</p>
            </div>
            <div className={s.cardGrid}>
              {sec.cards.map((card) => (
                <div key={card.title} className={`${styles.previewCard} ${s.card}`}>
                  <div>
                    {card.tag && <div className={s.tag}>{card.tag}</div>}
                    <h3 className={styles.heading} style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: 10 }}>
                      {card.title}
                    </h3>
                    <p className={styles.mutedText} style={{ fontSize: '0.93rem' }}>
                      {card.desc}
                    </p>
                  </div>
                  {card.bullets && (
                    <ul className={s.bullets}>
                      {card.bullets.map((b) => (
                        <li key={b}>
                          <CheckCircle2 size={15} strokeWidth={1.75} color="#09bc8a" style={{ flexShrink: 0 }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {c.prose?.map((block) => (
        <section key={block.id} id={block.id} className={styles.sectionPad} style={{ paddingTop: 32 }}>
          <div className={styles.container}>
            <div className={s.prose}>
              <h2 className={`${styles.heading} ${s.h2}`}>{block.title}</h2>
              {block.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      ))}

      {c.comparison && (
        <section className={styles.sectionPad} style={{ paddingTop: 32 }}>
          <div className={styles.container}>
            <div style={{ maxWidth: 660, marginBottom: 28 }}>
              <h2 className={`${styles.heading} ${s.h2}`}>{c.comparison.title}</h2>
              <p className={styles.mutedText}>{c.comparison.intro}</p>
            </div>
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    {c.comparison.columns.map((col) => (
                      <th key={col} scope="col">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.comparison.rows.map(([label, a, b]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{a}</td>
                      <td>{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className={styles.sectionPad} style={{ paddingTop: 32 }}>
        <div className={styles.container}>
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 38px' }}>
            <h2 className={`${styles.heading} ${s.h2}`}>{c.steps.title}</h2>
            <p className={styles.mutedText}>{c.steps.intro}</p>
          </div>
          <ol className={styles.how8Wrap} style={{ listStyle: 'none', padding: 0 }}>
            {c.steps.items.map((item, i) => (
              <li key={item.title} className={styles.how8Card} style={{ padding: 24 }}>
                <div className={s.tag}>Paso 0{i + 1}</div>
                <h3 className={styles.heading} style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                  {item.title}
                </h3>
                <p className={styles.mutedText} style={{ fontSize: '0.9rem' }}>
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className={styles.sectionPad} style={{ paddingTop: 32 }}>
        <div className={styles.container}>
          <div className={styles.faq2Grid}>
            <div>
              <h2 className={`${styles.heading} ${s.h2}`}>Preguntas frecuentes</h2>
              <p className={styles.mutedText} style={{ marginBottom: 22 }}>
                Si tu caso no aparece aquí, escríbenos y lo conversamos directo.
              </p>
              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnMintPill}>
                Hablar por WhatsApp <ArrowUpRight size={16} strokeWidth={1.75} />
              </a>
            </div>
            <FaqDetailsList items={c.faqs} />
          </div>
        </div>
      </section>

      <section className={styles.sectionPad} style={{ paddingTop: 32 }}>
        <div className={styles.container}>
          <h2 className={`${styles.heading} ${s.h2}`} style={{ marginBottom: 22 }}>
            Sigue explorando
          </h2>
          <div className={s.cardGrid}>
            {c.related.map((r) => (
              <Link key={r.href} href={r.href} className={`${styles.previewCard} ${s.relatedCard}`}>
                <span className={styles.heading} style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                  {r.label} <ArrowUpRight size={15} strokeWidth={1.75} color="#09bc8a" />
                </span>
                <span className={styles.mutedText} style={{ fontSize: '0.9rem' }}>
                  {r.desc}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LabFooter variant="foot-8" />
    </main>
  );
}
