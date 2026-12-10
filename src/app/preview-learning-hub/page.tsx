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

// Portadas provisionales (fotos del home) hasta que cada artículo tenga la suya.
const COVERS = ['/v2/sol-1.jpg', '/v2/method-2.jpg', '/v2/sol-3.jpg', '/v2/method-1.jpg', '/v2/sol-2.jpg', '/v2/method-3.jpg'];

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
      article={
        <HubArticleLayout post={posts[0]} answer={meta.answer} toc={meta.toc}>
          <div className={b.prose}>
            <Body />
          </div>
        </HubArticleLayout>
      }
    />
  );
}
