'use client';

import { ArrowRight } from 'lucide-react';
import Threads from '@/components/Threads';
import { OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

// Velos de degradado sobre los hilos (izq, der, inf).
const VEIL = [
  'linear-gradient(to right, rgba(0, 20, 22, 0.78) 0%, rgba(0, 20, 22, 0.32) 45%, transparent 72%)',
  'linear-gradient(to left, rgba(0, 20, 22, 0.75) 0%, transparent 25%)',
  'linear-gradient(to bottom, transparent 80%, #001416 100%)',
].join(', ');

export default function LabHero() {
  return (
    <div
      className={styles.heroStage}
      style={{
        minHeight: '100svh',
        background:
          'radial-gradient(60% 60% at 75% 45%, rgba(9, 188, 138, 0.12), transparent 65%), #001416',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          opacity: 1,
        }}
      >
        <Threads
          amplitude={2.0}
          distance={0.0}
          speed={1.0}
          canvasOpacity={1.0}
          lineCount={31}
          dprScale={0.85}
          useMask={false}
          enableMouseInteraction={false}
          isLoaded={true}
          contained={true}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: VEIL,
          }}
        />
      </div>

      <div className={styles.container} style={{ position: 'relative', zIndex: 2 }}>
        <div className={styles.hero34Content} style={{ paddingBottom: 0 }}>
          <h1 className={styles.heroTitle}>
            Tu empresa opera con{' '}
            <span style={{ color: '#09bc8a' }}>inteligencia real.</span>
            {/* Línea keyword SEO dentro del H1 (decisión 2026-07-19, híbrido B). */}
            <span className={styles.heroKeyword}>Automatización con IA para empresas en Venezuela</span>
          </h1>
          <p className={styles.heroLead}>
            Somos el partner tecnológico de empresas en Venezuela que integran Inteligencia Artificial, automatización y software a medida en su operación diaria.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <a
              href={OITO_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimaryPill}
            >
              Conversemos por WhatsApp
            </a>
            <a
              href="#soluciones"
              className={styles.navSecondaryLink}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}
            >
              Ver soluciones <ArrowRight size={16} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
