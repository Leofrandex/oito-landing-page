'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Instagram, MessageCircle, Mail, Link2 } from 'lucide-react';
import { FOOTER_COLUMNS, OITO_WHATSAPP } from './oitoV2Data';
import { INSTAGRAM_URL } from '@/lib/constants';
import styles from './lab.module.css';

export type FooterVariantId = 'foot-8' | 'foot-9' | 'foot-14';

const SOCIAL_ITEMS = [
  { label: 'WhatsApp', href: OITO_WHATSAPP, icon: 'wa' as const },
  { label: 'Instagram', href: INSTAGRAM_URL, icon: 'ig' as const },
  { label: 'Correo', href: 'mailto:info@oitove.com', icon: 'mail' as const },
  { label: 'Links', href: '/links', icon: 'links' as const },
];

function SocialIcon({ kind }: { kind: (typeof SOCIAL_ITEMS)[number]['icon'] }) {
  switch (kind) {
    case 'wa':
      return <MessageCircle size={17} strokeWidth={1.5} />;
    case 'ig':
      return <Instagram size={17} strokeWidth={1.5} />;
    case 'mail':
      return <Mail size={17} strokeWidth={1.5} />;
    case 'links':
      return <Link2 size={17} strokeWidth={1.5} />;
  }
}

export default function LabFooter({ variant }: { variant: FooterVariantId }) {
  const [footEmail, setFootEmail] = useState('');
  const [footSent, setFootSent] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const handleFootSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!footEmail.includes('@')) return;
    setFootSent(true);
  };

  if (variant === 'foot-9') {
    return (
      <footer style={{ paddingTop: 72, paddingBottom: 24, overflow: 'hidden' }}>
        <div className={styles.container}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 36, marginBottom: 48 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, gridColumn: 'span 2' }}>
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(234,255,246,0.48)', marginBottom: 14 }}>{col.title}</div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {col.links.map((l) => (
                      <li key={l.label}>
                        {l.href.startsWith('/') ? (
                          <Link href={l.href} className={styles.navSecondaryLink} style={{ padding: 0, color: '#f4fcf9' }}>
                            {l.label}
                          </Link>
                        ) : (
                          <a
                            href={l.href}
                            target={l.external ? '_blank' : undefined}
                            rel={l.external ? 'noopener noreferrer' : undefined}
                            className={styles.navSecondaryLink}
                            style={{ padding: 0, color: '#f4fcf9' }}
                          >
                            {l.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ padding: 22, borderRadius: 20, background: '#001a1c', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className={styles.heading} style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 6 }}>
                  Suscríbete a <span style={{ color: '#09bc8a' }}><span className={styles.wordmark}>oito</span> recap</span>
                </div>
                <p className={styles.mutedText} style={{ fontSize: '0.82rem', marginBottom: 14 }}>
                  Casos reales y automatización aplicable. Cada semana.
                </p>
                {footSent ? (
                  <div style={{ fontSize: '0.84rem', color: '#00ffaa', fontWeight: 600 }}>Listo en vista previa para {footEmail}.</div>
                ) : (
                  <form onSubmit={handleFootSubscribe} className={styles.newsFormPill}>
                    <input
                      type="email"
                    name="correo"
                    autoComplete="email"
                      value={footEmail}
                      onChange={(e) => setFootEmail(e.target.value)}
                      placeholder="Ingresa tu correo"
                      aria-label="Correo para newsletter en footer"
                      className={styles.newsInput}
                    />
                    <button type="submit" className={styles.btnPrimaryPill} style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
                      Enviar
                    </button>
                  </form>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderRadius: 16, background: '#001a1c', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>Síguenos</span>
                <div style={{ display: 'flex', gap: 10 }}>
                  {SOCIAL_ITEMS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={s.label}
                      style={{ color: 'rgba(234,255,246,0.75)' }}
                    >
                      <SocialIcon kind={s.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.giantWordmark} style={{ color: '#f4fcf9', opacity: 0.92 }}>
            oito
          </div>
        </div>
      </footer>
    );
  }

  if (variant === 'foot-14') {
    const rowLinks = [
      { label: 'Soluciones', href: '#soluciones' },
      { label: 'Metodología', href: '#metodologia' },
      { label: 'Nosotros', href: '#nosotros' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Links', href: '/links' },
    ];

    return (
      <footer style={{ padding: '36px 0' }}>
        <div className={styles.container}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className={styles.navLogoMark} aria-hidden="true">o</span>
              <span className={styles.wordmark} style={{ fontSize: '1.15rem', color: '#ffffff' }}>oito</span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(234,255,246,0.48)', marginLeft: 8 }}>© 2026</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22 }} onMouseLeave={() => setHoverIdx(null)}>
              {rowLinks.map((l, idx) => (
                <a
                  key={l.label}
                  href={l.href}
                  onMouseEnter={() => setHoverIdx(idx)}
                  style={{ position: 'relative', fontSize: '0.9rem', color: 'rgba(234,255,246,0.8)', textDecoration: 'none', paddingBottom: 4 }}
                >
                  {l.label}
                  {hoverIdx === idx && (
                    <motion.span
                      layoutId="foot14-underline"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: 2,
                        borderRadius: 999,
                        background: '#09bc8a',
                      }}
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    />
                  )}
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 14 }}>
              {SOCIAL_ITEMS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  style={{ color: 'rgba(234,255,246,0.68)' }}
                >
                  <SocialIcon kind={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Default: foot-8 (Centered footer with outline wordmark)
  return (
    <footer style={{ paddingTop: 72, paddingBottom: 28, overflow: 'hidden' }}>
      <div className={styles.container}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 36, marginBottom: 44 }}>
          <div>
            <p className={styles.mutedText} style={{ fontSize: '0.92rem', marginBottom: 18 }}>
              <span className={styles.wordmark} style={{ color: '#f4fcf9' }}>oito</span> es el partner tecnológico de empresas que integran Inteligencia Artificial con criterio y resultados reales.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {SOCIAL_ITEMS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className={styles.show10IconBtn}
                  style={{ borderRadius: '50%' }}
                >
                  <SocialIcon kind={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <div className={styles.heading} style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 14 }}>{col.title}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith('/') ? (
                      <Link href={l.href} className={styles.navSecondaryLink} style={{ padding: 0 }}>
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        target={l.external ? '_blank' : undefined}
                        rel={l.external ? 'noopener noreferrer' : undefined}
                        className={styles.navSecondaryLink}
                        style={{ padding: 0 }}
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`${styles.giantWordmark} ${styles.giantOutline}`}>oito</div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingTop: 22, borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '0.8rem', color: 'rgba(234,255,246,0.52)' }}>
          <span>© 2026 <span className={styles.wordmark}>oito</span> · Partner tecnológico en IA</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link href="/links" style={{ color: 'inherit', textDecoration: 'none' }}>Hub de enlaces</Link>
            <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>Contacto directo</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
