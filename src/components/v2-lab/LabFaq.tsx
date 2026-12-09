'use client';

import { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Plus, X, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

export type FaqVariantId = 'faq-2' | 'faq-9';

/** Lista FAQ en burbujas con <details>/<summary>; reutilizable en páginas de servicio. */
export function FaqDetailsList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {items.map((item, idx) => (
        <details key={item.q} className={styles.faqDetails} open={idx === 0}>
          <summary className={styles.faqBubbleQ}>
            <span>{item.q}</span>
            <span className={styles.faqToggle} aria-hidden="true">
              <Plus size={15} strokeWidth={1.75} />
            </span>
          </summary>
          <div className={styles.faqBubbleA}>{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export default function LabFaq({ variant }: { variant: FaqVariantId }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (variant === 'faq-9') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={styles.faq9Grid}>
            <div
              style={{
                borderRadius: 24,
                padding: 32,
                background: '#001a1c',
                border: '1px solid rgba(255,255,255,0.1)',
                position: 'sticky',
                top: 92,
              }}
            >
              <h2 className={styles.heading} style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', fontWeight: 700, lineHeight: 1.06, marginBottom: 14 }}>
                ¿Dudas que prefieres resolver con una persona?
              </h2>
              <p className={styles.mutedText} style={{ fontSize: '0.92rem', marginBottom: 24 }}>
                Si estás evaluando integrar IA en tu empresa y quieres aterrizar alcance o tiempos reales, escríbenos directo.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: '18px 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 22 }}>
                <div>
                  <div className={styles.heading} style={{ fontSize: '1.6rem', fontWeight: 700, color: '#09bc8a' }}>&lt; 2h</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(234,255,246,0.58)' }}>Primera respuesta</div>
                </div>
                <div>
                  <div className={styles.heading} style={{ fontSize: '1.6rem', fontWeight: 700, color: '#09bc8a' }}>100%</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(234,255,246,0.58)' }}>A medida y en español</div>
                </div>
              </div>

              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnPrimaryPill} style={{ width: '100%' }}>
                Escribir por WhatsApp <ArrowRight size={16} strokeWidth={1.75} />
              </a>
            </div>

            <div className={styles.faq9CardsGrid}>
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={styles.faq9Card}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                      <span className={styles.heading} style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.35 }}>
                        {item.q}
                      </span>
                      <span style={{ color: '#09bc8a', flexShrink: 0, marginTop: 2 }}>
                        {isOpen ? <X size={16} strokeWidth={1.75} /> : <Plus size={16} strokeWidth={1.75} />}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className={styles.mutedText} style={{ fontSize: '0.88rem', paddingTop: 12 }}>
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: faq-2 (FAQ as chat bubbles)
  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div className={styles.faq2Grid}>
          <div>
            <h2 className={styles.heading} style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, lineHeight: 1.06, marginBottom: 22 }}>
              Antes de empezar tu proyecto
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnPrimaryPill}>
                Conversemos por WhatsApp
              </a>
              <a href="#soluciones" className={styles.btnGhostPill}>
                Ver soluciones <ArrowRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* <details> nativo: todas las respuestas en el HTML inicial, sin JS. */}
          <FaqDetailsList items={FAQ_ITEMS} />
        </div>
      </div>
    </div>
  );
}
