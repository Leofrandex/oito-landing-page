'use client';

import { useEffect, useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { CheckCircle2, User } from 'lucide-react';
import { ABOUT_VALUES, TEAM_MEMBERS } from './oitoV2Data';
import styles from './lab.module.css';

export type AboutVariantId = 'about-6' | 'about-1' | 'about-4';

function TeamPortrait({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={styles.about6PhotoWrap}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          color: 'rgba(234,255,246,0.55)',
          padding: 20,
          textAlign: 'center',
        }}
      >
        <User size={42} strokeWidth={1.25} color="#09bc8a" />
        <span style={{ fontSize: '0.82rem' }}>Foto real del equipo aquí</span>
      </div>
    );
  }

  return (
    <div className={styles.about6PhotoWrap}>
      <img
        src={src}
        alt={alt}
        className={styles.mediaImgCover}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function LabAbout({ variant }: { variant: AboutVariantId }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (variant === 'about-6') return;
    const ms = variant === 'about-4' ? 5000 : 4500;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_VALUES.length);
    }, ms);
    return () => clearInterval(timer);
  }, [variant]);

  if (variant === 'about-6') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <h2 className={styles.heading} style={{ fontSize: 'clamp(2.3rem, 5vw, 3.8rem)', fontWeight: 700, lineHeight: 1.02, marginBottom: 42 }}>
            Conoce al equipo
          </h2>

          <div className={styles.about6Grid}>
            <div>
              <h3 className={styles.heading} style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 12 }}>
                Quiénes somos
              </h3>
              <p className={styles.mutedText} style={{ fontSize: '0.96rem', maxWidth: 320 }}>
                Somos las personas reales detrás de <span className={styles.wordmark}>oito</span>. Trabajamos directo contigo, sin capas comerciales, para construir soluciones de Inteligencia Artificial útiles y sostenibles para tu empresa.
              </p>
            </div>

            <div className={styles.about6Cards}>
              {TEAM_MEMBERS.map((member) => (
                <div key={member.name} className={styles.about6Card}>
                  <TeamPortrait src={member.image} alt={member.name} />
                  <div>
                    <div className={styles.heading} style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>
                      {member.name}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#09bc8a', fontWeight: 600, marginBottom: 10 }}>
                      {member.role}
                    </div>
                    <p className={styles.mutedText} style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const current = ABOUT_VALUES[activeIndex];

  if (variant === 'about-1') {
    const next = ABOUT_VALUES[(activeIndex + 1) % ABOUT_VALUES.length];

    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={styles.about1Grid}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 12 }}>
              {ABOUT_VALUES.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: active ? '#ffffff' : 'rgba(234,255,246,0.44)',
                      fontWeight: active ? 700 : 500,
                      fontSize: '0.96rem',
                      padding: '4px 0',
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: active ? '#09bc8a' : 'rgba(234,255,246,0.28)',
                        boxShadow: active ? '0 0 8px #09bc8a' : 'none',
                      }}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <h2 className={styles.heading} style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', fontWeight: 700, marginBottom: 10 }}>
                Conoce al equipo detrás de <span className={styles.wordmark}>oito</span>
              </h2>
              <p className={styles.mutedText} style={{ marginBottom: 28, maxWidth: 540 }}>
                Un equipo técnico enfocado en construir soluciones de Inteligencia Artificial claras, rápidas y útiles desde la primera entrega.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 0.8fr)', gap: 18 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.25 }}
                    className={styles.previewCard}
                    style={{ minHeight: 300, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  >
                    <div>
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#09bc8a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        {current.role}
                      </span>
                      <h3 className={styles.heading} style={{ fontSize: '1.7rem', fontWeight: 700, marginTop: 10, marginBottom: 12 }}>
                        {current.headline}
                      </h3>
                      <p className={styles.mutedText} style={{ fontSize: '0.95rem' }}>
                        {current.description}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                      {current.highlights.map((h) => (
                        <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#eafff6' }}>
                          <CheckCircle2 size={14} strokeWidth={1.75} color="#09bc8a" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % ABOUT_VALUES.length)}
                  style={{
                    borderRadius: 24,
                    padding: 24,
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    textAlign: 'left',
                    color: 'inherit',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity: 0.6,
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(234,255,246,0.55)', marginBottom: 6 }}>Siguiente</div>
                    <div className={styles.heading} style={{ fontSize: '1.2rem', fontWeight: 700 }}>{next.label}</div>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(234,255,246,0.68)' }}>{next.role}</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: about-4 (Three columns with progress ring)
  const radius = 11;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div className={styles.about4Grid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {ABOUT_VALUES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={styles.about4TabBtn}
                  style={{ color: active ? '#ffffff' : 'rgba(234,255,246,0.34)' }}
                >
                  <span>{item.label}</span>
                  {active && (
                    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                      <circle cx="14" cy="14" r={radius} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" />
                      <motion.circle
                        key={`ring-${activeIndex}`}
                        cx="14"
                        cy="14"
                        r={radius}
                        fill="none"
                        stroke="#09bc8a"
                        strokeWidth="2.5"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference}
                        strokeLinecap="round"
                        transform="rotate(-90 14 14)"
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 5, ease: 'linear' }}
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24 }}
              style={{
                minHeight: 330,
                borderRadius: 24,
                padding: 28,
                background:
                  'radial-gradient(circle at 25% 20%, rgba(9,188,138,0.22), transparent 55%), linear-gradient(160deg, #002a2c 0%, #001416 100%)',
                border: '1px solid rgba(9,188,138,0.28)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={styles.wordmark} style={{ fontSize: '1.1rem', color: '#f4fcf9' }}>oito</span>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: 'rgba(0,20,22,0.7)', color: '#00ffaa' }}>
                  {current.visualTag}
                </span>
              </div>

              <div>
                <div className={styles.heading} style={{ fontSize: '3rem', fontWeight: 700, color: '#09bc8a', lineHeight: 1 }}>
                  {current.metric}
                </div>
                <div style={{ fontSize: '0.88rem', color: 'rgba(234,255,246,0.78)', marginTop: 6 }}>
                  {current.metricLabel}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {current.highlights.map((h) => (
                  <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: '#eafff6' }}>
                    <CheckCircle2 size={14} strokeWidth={1.75} color="#09bc8a" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-copy`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#09bc8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                {current.role}
              </div>
              <h3 className={styles.heading} style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: 14 }}>
                {current.headline}
              </h3>
              <p className={styles.mutedText} style={{ fontSize: '0.96rem' }}>
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
