import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabFooter from '@/components/v2-lab/LabFooter';
import HubArticleLayout from '@/components/learning-hub/HubArticleLayout';
import { OITO_WHATSAPP } from '@/components/v2-lab/oitoV2Data';
import { POSTS, COVERS, getPost, toHubPosts } from '@/lib/blog';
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
  const path = `/learning-hub/${meta.slug}`;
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
      images: [`${SITE_URL}${COVERS[meta.slug]}`],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [`${SITE_URL}${COVERS[meta.slug]}`],
    },
  };
}

export default async function HubArticlePage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { meta, Body } = post;
  const hubPost = toHubPosts().find((p) => p.slug === meta.slug)!;
  const url = `${SITE_URL}/learning-hub/${meta.slug}`;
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
        image: `${SITE_URL}${COVERS[meta.slug]}`,
        isPartOf: { '@id': `${SITE_URL}/learning-hub#blog` },
      },
      breadcrumbList(`${url}#breadcrumb`, [
        { name: 'Inicio', url: `${SITE_URL}/` },
        { name: 'Learning hub', url: `${SITE_URL}/learning-hub` },
        { name: meta.h1, url },
      ]),
    ],
  };

  return (
    <main id="top" className={styles.labPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <LabNavigation basePath="/" />

      <HubArticleLayout post={hubPost} answer={meta.answer} toc={meta.toc}>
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
                <Link href={`/learning-hub/${p.meta.slug}`}>{p.meta.h1}</Link>
              </li>
            ))}
          </ul>
        </section>
      </HubArticleLayout>

      <LabFooter />
    </main>
  );
}
