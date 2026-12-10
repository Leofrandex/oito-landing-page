'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';
import { HUB_BASE, type HubPost } from './types';

export type ArticlesVariantId = 'blog-10' | 'blog-7' | 'blog-2';

function Meta({ p }: { p: HubPost }) {
  return (
    <span className={h.meta}>
      <strong>{p.category}</strong>
      <span className={h.dot} />
      <time dateTime={p.date}>{p.dateLabel}</time>
      <span className={h.dot} />
      {p.readingMinutes} min
    </span>
  );
}

function Cover({ p }: { p: HubPost }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={p.cover} alt="" className={h.cover} loading="lazy" />;
}

const href = (p: HubPost) => `${HUB_BASE}/${p.slug}`;

export default function HubArticles({ variant, posts }: { variant: ArticlesVariantId; posts: HubPost[] }) {
  const [topic, setTopic] = useState('Todos');
  const topics = ['Todos', ...Array.from(new Set(posts.map((p) => p.category)))];
  const [pillar] = posts;
  // El destacado (guía pilar) se muestra solo con "Todos"; con un tema, la lista filtrada.
  const filtered = topic === 'Todos' ? posts : posts.filter((p) => p.category === topic);

  if (variant === 'blog-10') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={h.b10Grid}>
            <aside className={h.b10Side}>
              <h2 className={styles.heading} style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 10 }}>
                Artículos
              </h2>
              <p className={styles.mutedText} style={{ fontSize: '0.9rem' }}>
                Guías y casos sobre IA, WhatsApp y automatización, ordenados por tema.
              </p>
              <ul className={h.filterList} aria-label="Filtrar por tema">
                {topics.map((t) => (
                  <li key={t}>
                    <button type="button" className={h.filterItem} aria-pressed={topic === t} onClick={() => setTopic(t)}>
                      {t}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
            <ul className={h.b10Rows}>
              {filtered.map((p) => {
                const featured = topic === 'Todos' && p.slug === pillar.slug;
                return (
                  <li key={p.slug}>
                    <Link href={href(p)} className={`${h.b10Row} ${featured ? h.b10RowFeatured : ''}`}>
                      <div className={h.b10Body}>
                        {featured && <span className={h.badge} style={{ alignSelf: 'flex-start' }}>Guía pilar</span>}
                        <h3 className={styles.heading}>{p.h1}</h3>
                        <Meta p={p} />
                        <p className={styles.mutedText}>{p.description}</p>
                        <span className={h.readMore}>
                          Leer artículo <ArrowUpRight size={15} strokeWidth={1.75} />
                        </span>
                      </div>
                      <div className={h.b10Media}>
                        <Cover p={p} />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'blog-7') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={`${h.listHead}`}>
            <h2 className={styles.heading}>Artículos</h2>
          </div>
          <div className={h.b7Grid}>
            <aside className={h.b7Side}>
              <p>Temas</p>
              <div className={h.filterPills} role="group" aria-label="Filtrar por tema">
                {topics.map((t) => (
                  <button key={t} type="button" className={h.filterPill} aria-pressed={topic === t} onClick={() => setTopic(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </aside>
            <ul className={h.b7Cards}>
              {filtered.map((p) => {
                const featured = topic === 'Todos' && p.slug === pillar.slug;
                return (
                  <li key={p.slug} className={featured ? h.b7Featured : undefined}>
                    <Link href={href(p)} className={h.b7Card}>
                      <div className={h.b7Media}>
                        <Cover p={p} />
                      </div>
                      {featured && <span className={h.badge} style={{ alignSelf: 'flex-start' }}>Guía pilar</span>}
                      <h3 className={styles.heading}>{p.h1}</h3>
                      <p className={styles.mutedText}>{p.description}</p>
                      <Meta p={p} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // blog-2: destacado grande + "Publicado recientemente" en lista compacta
  const rest = posts.filter((p) => p.slug !== pillar.slug);
  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <Link href={href(pillar)} className={h.b2Featured}>
          <div className={h.b2FeaturedMedia}>
            <Cover p={pillar} />
          </div>
          <div className={h.b2FeaturedBody}>
            <span className={h.badge} style={{ alignSelf: 'flex-start' }}>Guía pilar</span>
            <h2 className={styles.heading}>{pillar.h1}</h2>
            <p className={styles.mutedText}>{pillar.description}</p>
            <Meta p={pillar} />
            <span className={styles.btnPrimaryPill} style={{ alignSelf: 'flex-start' }}>
              Leer la guía <ArrowUpRight size={15} strokeWidth={1.75} />
            </span>
          </div>
        </Link>

        <h2 className={`${styles.heading} ${h.b2SubHead}`}>Publicado recientemente</h2>
        <ul className={h.b2List}>
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={href(p)} className={h.b2Row}>
                <div className={h.b2Thumb}>
                  <Cover p={p} />
                </div>
                <div>
                  <h3 className={styles.heading}>{p.h1}</h3>
                  <p className={styles.mutedText}>{p.description}</p>
                  <span className={`${h.meta} ${h.b2MetaSm}`} style={{ marginTop: 8 }}>
                    <strong>{p.category}</strong>
                    <span className={h.dot} />
                    {p.readingMinutes} min de lectura
                  </span>
                </div>
                <span className={h.b2Date}>
                  <time dateTime={p.date}>{p.dateLabel}</time>
                  <br />
                  {p.readingMinutes} min de lectura
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
