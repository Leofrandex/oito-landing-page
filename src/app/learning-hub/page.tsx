import type { Metadata } from 'next';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabFooter from '@/components/v2-lab/LabFooter';
import HubHero from '@/components/learning-hub/HubHero';
import HubPurpose from '@/components/learning-hub/HubPurpose';
import HubArticles from '@/components/learning-hub/HubArticles';
import HubRecap from '@/components/learning-hub/HubRecap';
import { POSTS, toHubPosts } from '@/lib/blog';
import { SITE_URL, breadcrumbList, jsonLdHtml } from '@/lib/seo';
import styles from '@/components/v2-lab/lab.module.css';

const TITLE = 'oito learning hub: guías de IA y automatización para pymes';
const DESCRIPTION =
  'Guías prácticas, casos de uso y estrategias de Inteligencia Artificial, agentes de WhatsApp y automatización operativa para negocios en Venezuela.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/learning-hub' },
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    siteName: 'oito',
    url: '/learning-hub',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/learning-hub/hub-hero.webp'],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/learning-hub/hub-hero.webp'] },
};

const PURPOSE_IMAGES = [1, 2, 3, 4, 5, 6].map((n) => `/learning-hub/hub-${n}.webp`);

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/learning-hub#blog`,
      url: `${SITE_URL}/learning-hub`,
      name: 'oito learning hub',
      description: DESCRIPTION,
      inLanguage: 'es',
      publisher: { '@id': `${SITE_URL}/#org` },
      blogPost: POSTS.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.meta.h1,
        url: `${SITE_URL}/learning-hub/${p.meta.slug}`,
        datePublished: p.meta.date,
      })),
    },
    breadcrumbList(`${SITE_URL}/learning-hub#breadcrumb`, [
      { name: 'Inicio', url: `${SITE_URL}/` },
      { name: 'Learning hub', url: `${SITE_URL}/learning-hub` },
    ]),
  ],
};

export default function LearningHubPage() {
  const posts = toHubPosts();
  return (
    <main id="top" className={styles.labPage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <LabNavigation basePath="/" />
      <HubHero posts={posts} />
      <section id="proposito">
        <HubPurpose purposeImages={PURPOSE_IMAGES} />
      </section>
      <section id="articulos">
        <HubArticles posts={posts} />
      </section>
      <section id="recap">
        <HubRecap />
      </section>
      <LabFooter />
    </main>
  );
}
