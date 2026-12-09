'use client';

import { useEffect, useState } from 'react';
import styles from './lab.module.css';

/* Ilustrativo ("podría haber"), no un dato real. Mismos ritmos que el contador original. */
const METRICS = [
  { verb: 'calificado', noun: 'leads', divisor: 3.5 },
  { verb: 'enviado', noun: 'propuestas', divisor: 20 },
  { verb: 'validado', noun: 'facturas', divisor: 14 },
];

export default function LabLiveCounter() {
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs once with media query on mount
      setSecs(50);
      return;
    }
    const update = () => setSecs(Math.floor(performance.now() / 1000));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        marginTop: 56,
        padding: '12px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 28,
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
          color: 'rgba(234, 255, 246, 0.78)',
          lineHeight: 1.5,
        }}
      >
        En los{' '}
        <span
          className={styles.heading}
          style={{
            color: '#09bc8a',
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {secs}
        </span>{' '}
        segundos que llevas leyendo,{' '}
        <span className={styles.wordmark} style={{ color: '#ffffff' }}>
          oito
        </span>{' '}
        podría haber:
      </p>

      <div
        style={{
          width: '100%',
          maxWidth: 680,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 24,
        }}
      >
        {METRICS.map(({ verb, noun, divisor }) => (
          <div
            key={noun}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.09em',
                color: 'rgba(234, 255, 246, 0.5)',
                fontWeight: 600,
              }}
            >
              {verb}
            </span>
            <span
              className={styles.heading}
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.1rem)',
                fontWeight: 700,
                lineHeight: 1,
                color: '#09bc8a',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {Math.floor(secs / divisor)}
            </span>
            <span
              style={{
                fontSize: '0.94rem',
                color: '#eafff6',
                fontWeight: 500,
              }}
            >
              {noun}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
