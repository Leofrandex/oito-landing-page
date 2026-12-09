'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { METHODOLOGY_STEPS, OITO_WHATSAPP } from './oitoV2Data';
import LabLiveCounter from './LabLiveCounter';
import styles from './lab.module.css';

export type MethodologyVariantId = 'how-8' | 'how-5' | 'how-1';

export default function LabMethodology({ variant }: { variant: MethodologyVariantId }) {
  const carouselRef = useRef<HTMLDivElement>(null);

  if (variant === 'how-5') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={styles.how5Grid}>
            <div>
              <h2 className={styles.heading} style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, marginBottom: 16 }}>
                Cómo trabajamos contigo
              </h2>
              <p className={styles.mutedText} style={{ marginBottom: 26, maxWidth: 420 }}>
                Sin procesos burocráticos ni meses de espera. Un método claro desde el diagnóstico hasta la operación diaria con tu equipo.
              </p>
              <a
                href={OITO_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnMintPill}
                style={{ marginBottom: 18 }}
              >
                Agendar diagnóstico <ArrowRight size={16} strokeWidth={1.75} />
              </a>
              <p style={{ fontSize: '0.88rem', color: 'rgba(234,255,246,0.68)' }}>
                ¿Tienes un reto puntual?{' '}
                <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: '#f4fcf9', fontWeight: 700, textDecoration: 'underline' }}>
                  Escríbenos directo.
                </a>
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {METHODOLOGY_STEPS.map((item, idx) => (
                <div key={item.step} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                  <div className={styles.how5StepNum}>{idx + 1}</div>
                  <div>
                    <h3 className={styles.heading} style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 6 }}>
                      {item.title}
                    </h3>
                    <p className={styles.mutedText} style={{ fontSize: '0.94rem' }}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <LabLiveCounter />
        </div>
      </div>
    );
  }

  if (variant === 'how-1') {
    const scrollCarousel = (dir: -1 | 1) => {
      carouselRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
    };

    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, marginBottom: 34 }}>
            <div>
              <h2 className={styles.heading} style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, lineHeight: 1.08, marginBottom: 18 }}>
                Del diagnóstico a producción en tres pasos
              </h2>
              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnPrimaryPill}>
                Empezar ahora
              </a>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" onClick={() => scrollCarousel(-1)} className={styles.show10IconBtn} aria-label="Paso anterior">
                <ChevronLeft size={16} strokeWidth={1.75} />
              </button>
              <button type="button" onClick={() => scrollCarousel(1)} className={styles.show10IconBtn} aria-label="Siguiente paso">
                <ChevronRight size={16} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div ref={carouselRef} className={styles.how1Carousel}>
            {METHODOLOGY_STEPS.map((item, idx) => (
              <div key={item.step} className={styles.how1Slide}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: 'rgba(9,188,138,0.18)',
                      color: '#00ffaa',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {idx + 1}
                  </span>
                  <h3 className={styles.heading} style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {item.title}
                  </h3>
                </div>
                <p className={styles.mutedText} style={{ fontSize: '0.88rem', minHeight: 44 }}>
                  {item.shortDesc}
                </p>
                <div className={styles.mediaFrame16x10}>
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 960px) 92vw, 400px" className={styles.mediaImgCover} />
                </div>
              </div>
            ))}
          </div>
          <LabLiveCounter />
        </div>
      </div>
    );
  }

  // Default: how-8 (Three steps with images + drawing connector)
  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
          <h2 className={styles.heading} style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, lineHeight: 1.08, marginBottom: 14 }}>
            Tres pasos claros hacia una operación inteligente.
          </h2>
          <p className={styles.mutedText}>
            Entendemos tu negocio, implementamos la solución adecuada y te acompañamos a medida que creces.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <svg
            aria-hidden="true"
            className={styles.how8Connector}
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              top: 112,
              left: '8%',
              width: '84%',
              height: 30,
              zIndex: 0,
              pointerEvents: 'none',
            }}
          >
            <motion.path
              d="M 0 20 L 1000 20"
              stroke="rgba(9, 188, 138, 0.45)"
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            />
          </svg>

          <div className={styles.how8Wrap}>
            {METHODOLOGY_STEPS.map((item) => (
              <div key={item.step} className={styles.how8Card} style={{ padding: 16 }}>
                <div className={styles.mediaFrame16x10}>
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 960px) 92vw, 400px" className={styles.mediaImgCover} />
                </div>
                <div style={{ padding: '4px 4px 6px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#09bc8a', marginBottom: 4 }}>
                    {item.badge}
                  </div>
                  <h3 className={styles.heading} style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p className={styles.mutedText} style={{ fontSize: '0.88rem' }}>
                    {item.shortDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <LabLiveCounter />
      </div>
    </div>
  );
}
