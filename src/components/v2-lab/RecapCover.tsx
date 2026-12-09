import styles from './lab.module.css';

export default function RecapCover() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '7 / 8',
        borderRadius: 14,
        overflow: 'hidden',
        border: '1px solid rgba(9, 188, 138, 0.28)',
        background:
          'radial-gradient(circle at 50% 46%, rgba(9, 188, 138, 0.16), transparent 60%), #001416',
        padding: '28px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      {/* Textura sutil de hilos de Oito */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 460"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.24,
        }}
      >
        <path d="M -20 330 C 110 270, 260 350, 420 260" fill="none" stroke="#00ffaa" strokeWidth="1.2" />
        <path d="M -20 355 C 125 295, 270 375, 420 290" fill="none" stroke="#09bc8a" strokeWidth="1" />
      </svg>

      {/* Título protagonista + autoridad */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            fontSize: 'clamp(2.2rem, 4.4vw, 3rem)',
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            color: '#ffffff',
          }}
        >
          <span className={styles.wordmark}>oito</span>{' '}
          <span className={styles.heading} style={{ color: '#09bc8a', fontWeight: 700 }}>
            recap
          </span>
        </div>

        <p
          style={{
            fontSize: '0.82rem',
            fontWeight: 600,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            color: 'rgba(234, 255, 246, 0.78)',
            marginTop: 12,
          }}
        >
          El diario #1 de IA en Venezuela
        </p>

        {/* Cierre mínimo balanceado */}
        <div
          aria-hidden="true"
          style={{
            width: 36,
            height: 2,
            borderRadius: 999,
            background: '#09bc8a',
            margin: '20px auto 14px',
            opacity: 0.85,
          }}
        />
        <p style={{ fontSize: '0.78rem', color: 'rgba(234, 255, 246, 0.58)', letterSpacing: '0.03em' }}>
          Noticias · Tips · Tendencias
        </p>
      </div>
    </div>
  );
}
