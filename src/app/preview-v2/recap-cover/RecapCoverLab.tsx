'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import RecapCover from '@/components/v2-lab/RecapCover';
import styles from '@/components/v2-lab/lab.module.css';

export default function RecapCoverLab() {
  return (
    <main className={styles.labPage} style={{ padding: '40px 0 84px' }}>
      <div className={styles.container}>
        <div style={{ marginBottom: 28 }}>
          <Link
            href="/preview-v2"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.86rem',
              color: '#09bc8a',
              textDecoration: 'none',
              marginBottom: 10,
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={15} /> Volver al comparador completo
          </Link>
          <h1 className={styles.heading} style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', fontWeight: 700 }}>
            Portada final:{' '}
            <span style={{ color: '#09bc8a' }}>
              <span className={styles.wordmark}>oito</span> recap
            </span>
          </h1>
          <p className={styles.mutedText} style={{ marginTop: 6, maxWidth: 620 }}>
            Versión vertical compacta (7:8), centrada, minimalista y ya integrada dentro de la sección en el comparador.
          </p>
        </div>

        <div style={{ maxWidth: 490, margin: '0 auto' }}>
          <div className={styles.previewCard} style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'rgba(234,255,246,0.65)', marginBottom: 10 }}>
              <strong style={{ color: '#09bc8a', fontSize: '0.96rem' }}>
                <span className={styles.wordmark}>oito</span> recap
              </strong>
              <span>Newsletter semanal de IA</span>
            </div>
            <div style={{ padding: '6px 0 12px', borderBottom: '1px solid rgba(255,255,255,0.08)', fontSize: '0.82rem', marginBottom: 16 }}>
              <span style={{ color: 'rgba(234,255,246,0.48)', marginRight: 10 }}>Para</span>
              <span style={{ color: '#00ffaa', fontWeight: 600 }}>tu@empresa.com</span>
            </div>

            <RecapCover />
          </div>
        </div>
      </div>
    </main>
  );
}
