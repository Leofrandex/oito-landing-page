import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';
import { HUB_BASE, type HubPost } from './types';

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
  return <img src={p.cover} alt="" width={1600} height={1067} className={h.cover} loading="lazy" decoding="async" />;
}

const href = (p: HubPost) => `${HUB_BASE}/${p.slug}`;

export default function HubArticles({ posts }: { posts: HubPost[] }) {
  const [pillar] = posts;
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
