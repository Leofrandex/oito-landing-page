'use client';

import Image from 'next/image';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { METHODOLOGY_STEPS } from './oitoV2Data';
import LabLiveCounter from './LabLiveCounter';
import styles from './lab.module.css';

export default function LabMethodology() {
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
