import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabFooter from '@/components/v2-lab/LabFooter';
import { OITO_WHATSAPP } from '@/components/v2-lab/oitoV2Data';
import { POSTS, getPost, formatDate } from '@/lib/blog';
import { SITE_URL, breadcrumbList, jsonLdHtml } from '@/lib/seo';
import styles from '@/components/v2-lab/lab.module.css';
import b from '../blog.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.meta.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const { meta } = post;
  const path = `/blog/${meta.slug}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      locale: 'es_VE',
      siteName: 'oito',
      url: path,
      title: meta.title,
      description: meta.description,
      publishedTime: meta.date,
      modifiedTime: meta.updated ?? meta.date,
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { meta, Body } = post;
  const url = `${SITE_URL}/blog/${meta.slug}`;
  const related = POSTS.filter((p) => p.meta.slug !== meta.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: meta.h1,
        description: meta.description,
        url,
        mainEntityOfPage: url,
        datePublished: meta.date,
        dateModified: meta.updated ?? meta.date,
        inLanguage: 'es',
        keywords: meta.keyword,
        articleSection: meta.category,
        author: { '@id': `${SITE_URL}/#org` },
        publisher: { '@id': `${SITE_URL}/#org` },
        image: `${SITE_URL}/opengraph-image.png`,
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
      },
      breadcrumbList(`${url}#breadcrumb`, [
        { name: 'Inicio', url: `${SITE_URL}/` },
        { name: 'Blog', url: `${SITE_URL}/blog` },
        { name: meta.h1, url },
      ]),
    ],
  };

  return (
    <main id="top" className={styles.labPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <LabNavigation variant="nav-4" production basePath="/" />

      <article className={b.article}>
        <header className={b.header} style={{ paddingBottom: 24 }}>
          <div className={b.narrow}>
            <nav aria-label="Ruta de navegación" className={b.crumbs}>
              <Link href="/">Inicio</Link> <span aria-hidden="true">/</span> <Link href="/blog">Blog</Link>
            </nav>
            <span className={b.cat}>{meta.category}</span>
            <h1 className={`${styles.heading} ${b.h1}`}>{meta.h1}</h1>
            <p className={b.byline}>
              Por el equipo de <span className={styles.wordmark}>oito</span> ·{' '}
              <time dateTime={meta.date}>{formatDate(meta.date)}</time> · {meta.readingMinutes} min de lectura
            </p>
          </div>
        </header>

        <div className={b.narrow}>
          <aside className={b.answer} aria-label="Respuesta corta">
            <strong>En corto:</strong> {meta.answer}
          </aside>

          <nav className={b.toc} aria-label="Contenido del artículo">
            <p className={b.tocTitle}>En este artículo</p>
            <ol>
              {meta.toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={b.prose}>
            <Body />
          </div>

          <aside className={b.cta}>
            <h2 className={styles.heading}>¿Quieres aplicarlo en tu empresa?</h2>
            <p className={styles.mutedText}>
              Cuéntanos tu caso por WhatsApp y te decimos qué conviene automatizar primero, sin compromiso.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnMintPill}>
                Conversemos por WhatsApp <ArrowRight size={16} strokeWidth={1.75} />
              </a>
              <Link href={meta.service.href} className={b.ghost}>
                {meta.service.label}
              </Link>
            </div>
          </aside>

          <section className={b.related} aria-label="Artículos relacionados">
            <h2 className={styles.heading}>Sigue leyendo</h2>
            <ul>
              {related.map((p) => (
                <li key={p.meta.slug}>
                  <Link href={`/blog/${p.meta.slug}`}>{p.meta.h1}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <LabFooter variant="foot-8" />
    </main>
  );
}
