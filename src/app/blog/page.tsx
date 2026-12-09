import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabNewsletter from '@/components/v2-lab/LabNewsletter';
import LabFooter from '@/components/v2-lab/LabFooter';
import { POSTS, formatDate } from '@/lib/blog';
import { SITE_URL, breadcrumbList, jsonLdHtml } from '@/lib/seo';
import styles from '@/components/v2-lab/lab.module.css';
import b from './blog.module.css';

const TITLE = 'Blog de Automatización e IA para Empresas | oito';
const DESCRIPTION =
  'Guías prácticas, casos de uso y estrategias de Inteligencia Artificial, agentes de WhatsApp y automatización operativa para negocios en Venezuela.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: 'oito', url: '/blog', title: TITLE, description: DESCRIPTION },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      url: `${SITE_URL}/blog`,
      name: 'Blog de oito',
      description: DESCRIPTION,
      inLanguage: 'es',
      publisher: { '@id': `${SITE_URL}/#org` },
      blogPost: POSTS.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.meta.h1,
        url: `${SITE_URL}/blog/${p.meta.slug}`,
        datePublished: p.meta.date,
      })),
    },
    breadcrumbList(`${SITE_URL}/blog#breadcrumb`, [
      { name: 'Inicio', url: `${SITE_URL}/` },
      { name: 'Blog', url: `${SITE_URL}/blog` },
    ]),
  ],
};

export default function BlogIndex() {
  const [pillar, ...rest] = POSTS;
  return (
    <main id="top" className={styles.labPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <LabNavigation variant="nav-4" production basePath="/" />

      <section className={b.header}>
        <div className={styles.container}>
          <nav aria-label="Ruta de navegación" className={b.crumbs}>
            <Link href="/">Inicio</Link> <span aria-hidden="true">/</span> <span>Blog</span>
          </nav>
          <h1 className={`${styles.heading} ${b.h1}`}>
            Blog de automatización e IA para empresas en <span style={{ color: '#09bc8a' }}>Venezuela</span>
          </h1>
          <p className={styles.mutedText} style={{ maxWidth: 620, fontSize: '1.05rem' }}>
            Guías prácticas para incorporar agentes de IA, WhatsApp y automatización a la operación de tu empresa, sin
            tecnicismos y con lo que de verdad funciona aquí.
          </p>
        </div>
      </section>

      <section className={styles.sectionPad} style={{ paddingTop: 16 }}>
        <div className={styles.container}>
          <Link href={`/blog/${pillar.meta.slug}`} className={`${styles.previewCard} ${b.pillar}`}>
            <span className={b.cat}>{pillar.meta.category} · {pillar.meta.readingMinutes} min</span>
            <h2 className={styles.heading}>{pillar.meta.h1}</h2>
            <p className={styles.mutedText}>{pillar.meta.description}</p>
            <span className={b.more}>
              Leer la guía <ArrowUpRight size={15} strokeWidth={1.75} />
            </span>
          </Link>

          <ul className={b.grid}>
            {rest.map(({ meta }) => (
              <li key={meta.slug}>
                <Link href={`/blog/${meta.slug}`} className={`${styles.previewCard} ${b.card}`}>
                  <span className={b.cat}>{meta.category} · {meta.readingMinutes} min</span>
                  <h2 className={styles.heading}>{meta.h1}</h2>
                  <p className={styles.mutedText}>{meta.description}</p>
                  <time dateTime={meta.date} className={b.date}>
                    {formatDate(meta.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="newsletter">
        <LabNewsletter variant="news-3" live />
      </section>

      <LabFooter variant="foot-8" />
    </main>
  );
}
