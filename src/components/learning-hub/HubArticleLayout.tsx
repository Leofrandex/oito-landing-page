'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';
import { HUB_BASE, type HubPost } from './types';

type Props = {
  post: HubPost;
  answer: string;
  toc: { id: string; label: string }[];
  children: ReactNode;
};

/** blog-13: índice lateral fijo que marca la sección que estás leyendo. */
export default function HubArticleLayout({ post, answer, toc, children }: Props) {
  const [active, setActive] = useState(toc[0]?.id);

  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const limit = window.innerHeight * 0.35;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= limit) current = el.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [toc]);

  const tocList = (
    <ol>
      {toc.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`} aria-current={active === t.id ? 'true' : undefined}>
            {t.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div className={h.b13Grid}>
          <nav className={h.b13Toc} aria-label="Contenido del artículo">
            <p>En este artículo</p>
            {tocList}
            <p className={styles.mutedText} style={{ fontWeight: 400, marginTop: 18 }}>
              {post.readingMinutes} min de lectura
            </p>
          </nav>

          <article>
            <nav aria-label="Ruta de navegación" className={h.meta} style={{ marginBottom: 20 }}>
              <Link href="/" style={{ color: 'inherit' }}>Inicio</Link> /{' '}
              <Link href={HUB_BASE} style={{ color: 'inherit' }}>Learning hub</Link>
            </nav>
            <h1 className={`${styles.heading} ${h.b13Title}`}>{post.h1}</h1>
            <p className={`${styles.mutedText} ${h.b13Lead}`}>{answer}</p>
            <div className={h.a12Author} style={{ color: 'rgba(234,255,246,0.7)' }}>
              <span className={h.a12Avatar}>oito</span>
              <span>
                <strong style={{ display: 'block', color: '#f4fcf9' }}>Equipo oito</strong>
                {post.category} · <time dateTime={post.date}>{post.dateLabel}</time> · {post.readingMinutes} min
              </span>
            </div>
            <details className={h.b13TocMobile}>
              <summary>En este artículo</summary>
              {tocList}
            </details>
            <div className={h.b13Cover}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.cover} alt="" width={1600} height={1067} className={h.cover} fetchPriority="high" />
            </div>
            {children}
          </article>
        </div>
      </div>
    </div>
  );
}
