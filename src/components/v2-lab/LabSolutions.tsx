'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SOLUTIONS_ITEMS, type SolutionItem } from './oitoV2Data';
import styles from './lab.module.css';

function SolutionVisualPanel({ item }: { item: SolutionItem }) {
  return (
    <div className={styles.previewCard} style={{ padding: 20 }}>
      <div className={styles.mediaFrame16x10} style={{ marginBottom: 18 }}>
        <Image src={item.image} alt={item.title} fill sizes="(max-width: 960px) 92vw, 560px" className={styles.mediaImgCover} />
      </div>

      <div style={{ padding: '0 4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#09bc8a' }}>
            {item.category}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'rgba(234,255,246,0.68)' }}>{item.impact}</span>
        </div>

        <p className={styles.mutedText} style={{ fontSize: '0.94rem', marginBottom: 16 }}>
          {item.summary}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {item.highlights.map((h) => (
            <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', color: '#eafff6' }}>
              <CheckCircle2 size={15} strokeWidth={1.75} color="#09bc8a" style={{ flexShrink: 0 }} />
              <span>{h}</span>
            </div>
          ))}
        </div>

        {item.href && (
          <Link
            href={item.href}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              marginTop: 16,
              color: '#09bc8a',
              fontSize: '0.88rem',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            {item.hrefLabel} <ArrowUpRight size={15} strokeWidth={1.75} />
          </Link>
        )}
      </div>
    </div>
  );
}

export default function LabSolutions() {
  const [selectedId, setSelectedId] = useState<string>(SOLUTIONS_ITEMS[0].id);

  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div style={{ marginBottom: 34 }}>
          <h2 className={styles.heading} style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: 10 }}>
            Construimos soluciones tecnológicas para tu empresa
          </h2>
          <p className={styles.mutedText} style={{ maxWidth: 560 }}>
            Soluciones prácticas para vender mejor, ordenar tus procesos y escalar con Inteligencia Artificial.
          </p>
        </div>

        <div className={styles.show1Split}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {SOLUTIONS_ITEMS.map((item) => {
              const active = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  aria-controls={`solucion-${item.id}`}
                  aria-pressed={active}
                  className={styles.show1ItemBtn}
                >
                  {active && (
                    <motion.span
                      layoutId="show1-active-bg"
                      className={styles.show1ActiveBg}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <div className={styles.show1ItemInner}>
                    <div
                      className={styles.heading}
                      style={{
                        fontSize: '1.3rem',
                        fontWeight: 700,
                        color: active ? '#001416' : '#f4fcf9',
                        marginBottom: 4,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        color: active ? 'rgba(0,20,22,0.72)' : 'rgba(234,255,246,0.58)',
                      }}
                    >
                      {item.category} · {item.impact}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Los 4 paneles van en el HTML inicial (SEO/GEO sin JS); los inactivos solo se ocultan. */}
          <div>
            {SOLUTIONS_ITEMS.map((item) => {
              const active = item.id === selectedId;
              return (
                <motion.div
                  key={item.id}
                  id={`solucion-${item.id}`}
                  hidden={!active}
                  initial={false}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.22 }}
                >
                  <SolutionVisualPanel item={item} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
