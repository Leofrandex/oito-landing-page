'use client';

import Link from 'next/link';
import { Instagram, MessageCircle, Mail, Link2 } from 'lucide-react';
import { FOOTER_COLUMNS, OITO_WHATSAPP } from './oitoV2Data';
import { INSTAGRAM_URL } from '@/lib/constants';
import styles from './lab.module.css';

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

export default function LabFooter() {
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
