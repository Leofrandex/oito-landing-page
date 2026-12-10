'use client';

import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';
import { HUB_BASE, type HubPost } from './types';

export type HeroVariantId = 'hero-10' | 'hero-43' | 'hero-47';

function Copy({ posts }: { posts: HubPost[] }) {
  const categories = new Set(posts.map((p) => p.category)).size;
  return (
    <>
      <span className={h.eyebrow}>
        <span className={styles.wordmark} style={{ textTransform: 'none', letterSpacing: 0 }}>oito</span> learning hub
      </span>
      <h1 className={`${styles.heading} ${h.heroTitle}`}>
        Aprende a poner tu empresa en <span style={{ color: '#09bc8a' }}>automático</span>
      </h1>
      <p className={`${styles.mutedText} ${h.heroLead}`}>
        Guías prácticas de IA, WhatsApp y automatización para pymes en Venezuela. {posts.length} artículos y {categories}{' '}
        temas, sin tecnicismos y con lo que de verdad funciona aquí.
      </p>
      <div className={h.ctaRow}>
        <a href="#articulos" className={styles.btnPrimaryPill}>
          Ver artículos <ArrowDown size={16} strokeWidth={1.75} />
        </a>
        <a href="#recap" className={styles.btnGhostPill}>
          Suscríbete a oito recap
        </a>
      </div>
    </>
  );
}

const FAN = [
  { x: '-108%', y: 46, rotate: -9 },
  { x: '-50%', y: 0, rotate: 0 },
  { x: '8%', y: 46, rotate: 9 },
];

export default function HubHero({ variant, posts, image }: { variant: HeroVariantId; posts: HubPost[]; image: string }) {
  const [pillar] = posts;

  if (variant === 'hero-10') {
    const fan = [posts[1], posts[0], posts[2]];
    return (
      <div className={h.h10}>
        <div className={styles.container}>
          <Copy posts={posts} />
        </div>
        <div className={h.h10Fan}>
          {fan.map((p, i) => (
            <motion.div
              key={p.slug}
              className={h.h10Card}
              style={{ zIndex: i === 1 ? 2 : 1 }}
              initial={{ x: FAN[i].x, y: FAN[i].y + 80, rotate: FAN[i].rotate, opacity: 0 }}
              animate={{ x: FAN[i].x, y: FAN[i].y, rotate: FAN[i].rotate, opacity: 1 }}
              whileHover={{ y: FAN[i].y - 18 }}
              transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.1 + i * 0.08 }}
            >
              <Link href={`${HUB_BASE}/${p.slug}`} aria-label={p.h1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.cover} alt="" className={h.cover} />
                <span className={h.h10Chip}>{p.h1}</span>
              </Link>
            </motion.div>
          ))}
          <div className={h.h10Arc} aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (variant === 'hero-43') {
    const categories = new Set(posts.map((p) => p.category)).size;
    return (
      <div className={h.h43}>
        <div className={h.h43Media} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className={h.cover} />
        </div>
        <div className={styles.container}>
          <div className={h.h43Text}>
            <Copy posts={posts} />
            <div className={h.h43Stats}>
              <div>
                <strong>{posts.length}</strong>
                <span>guías prácticas</span>
              </div>
              <div>
                <strong>{categories}</strong>
                <span>temas</span>
              </div>
              <div>
                <strong>VE</strong>
                <span>escritas para Venezuela</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // hero-47
  return (
    <div className={`${styles.container} ${h.h47}`}>
      <div className={h.h47Frame}>
        <div className={h.h47Media} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className={h.cover} />
        </div>
        <div className={h.h47Panel}>
          <Copy posts={posts} />
          <Link href={`${HUB_BASE}/${pillar.slug}`} className={h.readMore} style={{ marginTop: 24 }}>
            Empieza por la guía pilar <ArrowRight size={15} strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}
