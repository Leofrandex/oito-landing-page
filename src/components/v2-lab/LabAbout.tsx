'use client';

import { useState } from 'react';
import { User } from 'lucide-react';
import { TEAM_MEMBERS } from './oitoV2Data';
import styles from './lab.module.css';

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

export default function LabAbout() {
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
