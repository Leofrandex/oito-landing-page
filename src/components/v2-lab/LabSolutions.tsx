'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { m as motion, AnimatePresence } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { ArrowUpRight, Plus, X, CheckCircle2 } from 'lucide-react';
import { SOLUTIONS_ITEMS, OITO_WHATSAPP, type SolutionItem } from './oitoV2Data';
import styles from './lab.module.css';

export type SolutionsVariantId = 'show-1' | 'show-7' | 'show-10';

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

export default function LabSolutions({ variant }: { variant: SolutionsVariantId }) {
  const [openId, setOpenId] = useState<string>(SOLUTIONS_ITEMS[0].id);
  const [selectedId, setSelectedId] = useState<string>(SOLUTIONS_ITEMS[0].id);

  const selectedItem = SOLUTIONS_ITEMS.find((s) => s.id === selectedId) ?? SOLUTIONS_ITEMS[0];

  if (variant === 'show-10') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div style={{ maxWidth: 680, marginBottom: 38 }}>
            <h2 className={styles.heading} style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', fontWeight: 700, marginBottom: 12 }}>
              Soluciones que crecen con tu negocio.
            </h2>
            <p className={styles.mutedText} style={{ marginBottom: 16 }}>
              Cuatro frentes concretos para incorporar Inteligencia Artificial sin complicar tu operación diaria.
            </p>
            <a
              href={OITO_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#f4fcf9', fontWeight: 600, fontSize: '0.92rem', textDecoration: 'none' }}
            >
              Consultar por WhatsApp <ArrowUpRight size={16} strokeWidth={1.75} color="#09bc8a" />
            </a>
          </div>

          <div>
            {SOLUTIONS_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={styles.show10Row}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className={styles.show10RowBtn}
                    style={{ gridTemplateColumns: '2fr 1fr 1fr 44px' }}
                  >
                    <span className={styles.heading} style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                      {item.title}
                    </span>
                    <span className={styles.show10HideSm} style={{ fontSize: '0.88rem', color: 'rgba(234,255,246,0.62)' }}>
                      {item.category}
                    </span>
                    <span style={{ fontSize: '0.88rem', color: '#09bc8a', fontWeight: 600 }}>{item.impact}</span>
                    <span className={styles.show10IconBtn} aria-hidden="true">
                      {isOpen ? <X size={16} strokeWidth={1.75} /> : <Plus size={16} strokeWidth={1.75} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className={styles.show10Expanded}>
                          <div>
                            <p className={styles.mutedText} style={{ marginBottom: 16 }}>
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
                          </div>

                          <div className={styles.mediaFrame16x10}>
                            <Image src={item.image} alt={item.title} fill sizes="(max-width: 960px) 92vw, 480px" className={styles.mediaImgCover} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'show-7') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={styles.show7Grid}>
            <div className={styles.show7Sticky}>
              <h2 className={styles.heading} style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', fontWeight: 700, lineHeight: 1.06, marginBottom: 16 }}>
                Soluciones claras, medidas en resultados.
              </h2>
              <p className={styles.mutedText} style={{ marginBottom: 18, maxWidth: 420 }}>
                Acompañamos a tu empresa para que la Inteligencia Artificial resuelva trabajo real desde la primera semana.
              </p>
              <a
                href={OITO_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#f4fcf9', fontWeight: 600, fontSize: '0.92rem', textDecoration: 'none', marginBottom: 24 }}
              >
                Conversemos sobre tu empresa <ArrowUpRight size={16} strokeWidth={1.75} color="#09bc8a" />
              </a>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedItem.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <SolutionVisualPanel item={selectedItem} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SOLUTIONS_ITEMS.map((item) => {
                const active = selectedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    onMouseEnter={() => setSelectedId(item.id)}
                    className={`${styles.show7Card} ${active ? styles.show7CardActive : ''}`}
                  >
                    <div>
                      <h3 className={styles.heading} style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: 6 }}>
                        {item.title}
                      </h3>
                      <div style={{ fontSize: '0.82rem', color: '#09bc8a', marginBottom: 10 }}>
                        {item.category} · {item.impact}
                      </div>
                      <p className={styles.mutedText} style={{ fontSize: '0.92rem' }}>
                        {item.summary}
                      </p>
                    </div>
                    <span className={styles.show10IconBtn} style={{ borderRadius: '50%', flexShrink: 0 }} aria-hidden="true">
                      <ArrowUpRight size={16} strokeWidth={1.75} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: show-1 (Four items over animated preview)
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
