import type { Metadata } from 'next';
import { POSTS, formatDate } from '@/lib/blog';
import HubArticleLayout from '@/components/learning-hub/HubArticleLayout';
import type { HubPost } from '@/components/learning-hub/types';
import b from '../blog/blog.module.css';
import PreviewHubClient from './PreviewHubClient';

export const metadata: Metadata = {
  title: 'oito | Comparador del learning hub',
  description: 'Laboratorio privado para comparar variantes de las secciones del oito learning hub.',
  robots: { index: false, follow: false },
};

// Portadas generadas para cada artículo (Nano Banana 3), en el orden de POSTS.
const COVERS = [
  'art-guia-ia-pymes',
  'art-cuanto-cuesta',
  'art-pago-movil-bcv',
  'art-ia-sin-crm',
  'art-whatsapp-app-vs-api',
  'art-n8n-make-zapier',
].map((n) => `/learning-hub/${n}.webp`);

const HUB_HERO = '/learning-hub/hub-hero.webp';
const PURPOSE_IMAGES = [1, 2, 3, 4, 5, 6].map((n) => `/learning-hub/hub-${n}.webp`);

export default function PreviewLearningHubPage() {
  const posts: HubPost[] = POSTS.map(({ meta }, i) => ({
    slug: meta.slug,
    h1: meta.h1,
    description: meta.description,
    category: meta.category,
    date: meta.date,
    dateLabel: formatDate(meta.date),
    readingMinutes: meta.readingMinutes,
    cover: COVERS[i % COVERS.length],
  }));
  const { meta, Body } = POSTS[0];

  return (
    <PreviewHubClient
      posts={posts}
      heroImage={HUB_HERO}
      purposeImages={PURPOSE_IMAGES}
      article={
        <HubArticleLayout key="articulo" post={posts[0]} answer={meta.answer} toc={meta.toc}>
          <div className={b.prose}>
            <Body />
          </div>
        </HubArticleLayout>
      }
    />
  );
}
