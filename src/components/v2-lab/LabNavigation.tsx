'use client';

import { useState } from 'react';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Layers, Workflow, Users, HelpCircle, Laptop, MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { NAV_LINKS, OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

export type NavVariantId = 'nav-12' | 'nav-4';

function getIcon(icon: (typeof NAV_LINKS)[number]['icon']) {
  switch (icon) {
    case 'layers':
      return <Layers size={18} strokeWidth={1.5} />;
    case 'workflow':
      return <Workflow size={18} strokeWidth={1.5} />;
    case 'users':
      return <Users size={18} strokeWidth={1.5} />;
    case 'help':
      return <HelpCircle size={18} strokeWidth={1.5} />;
    case 'laptop':
      return <Laptop size={18} strokeWidth={1.5} />;
  }
}

export default function LabNavigation({
  variant,
  production = false,
  basePath = '',
}: {
  variant: NavVariantId;
  production?: boolean;
  basePath?: string;
}) {
  const [hovered, setHovered] = useState<string>(NAV_LINKS[0].href);

  if (variant === 'nav-4') {
    const resolveHref = (href: string) => (basePath && href.startsWith('#') ? `${basePath}${href}` : href);

    const dockElements = (
      <>
        <a href={basePath || '#top'} className={styles.nav4BrandCorner} aria-label="oito inicio">
          oito
        </a>

        <nav className={styles.nav4FloatingDock} aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <motion.a
              key={item.href}
              href={resolveHref(item.href)}
              whileHover={{ scale: 1.16 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={styles.nav4DockItem}
              aria-label={item.label}
            >
              {getIcon(item.icon)}
              <span className={styles.nav4Tooltip}>{item.label}</span>
            </motion.a>
          ))}
          <motion.a
            href={resolveHref('#newsletter')}
            whileHover={{ scale: 1.16 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className={styles.nav4DockItem}
            aria-label="oito recap"
          >
            <Mail size={18} strokeWidth={1.5} />
            <span className={styles.nav4Tooltip}>
              <span className={styles.wordmark}>oito</span> recap
            </span>
          </motion.a>
          <motion.a
            href={OITO_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.16 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className={styles.nav4DockItem}
            style={{ background: 'rgba(9, 188, 138, 0.16)', borderColor: 'rgba(9, 188, 138, 0.4)', color: '#00ffaa' }}
            aria-label="WhatsApp directo"
          >
            <MessageCircle size={18} strokeWidth={1.5} />
            <span className={styles.nav4Tooltip}>WhatsApp</span>
          </motion.a>
        </nav>
      </>
    );

    if (production) {
      return (
        <>
          {dockElements}
          {/* Destino del skip link: después de la nav, para que "Saltar al contenido" la salte de verdad. */}
          <span id="contenido" tabIndex={-1} />
        </>
      );
    }

    return (
      <div className={styles.nav4PreviewArea}>
        {dockElements}

        <div className={styles.nav4StageInfo}>
          <p style={{ fontSize: '0.8rem', color: '#09bc8a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
            Navigation 4 activa
          </p>
          <p className={styles.mutedText} style={{ fontSize: '0.92rem' }}>
            Dock lateral flotante fijo a la izquierda con escalado elástico al pasar el cursor y marca circular <span className={styles.wordmark}>oito</span> en esquina superior. Pasa el cursor sobre los iconos de la izquierda para probarlo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <header className={styles.nav12Wrap}>
      <nav className={styles.nav12Pill} aria-label="Navegación principal">
        <a href="#top" className={styles.navLogoLink}>
          <span className={styles.navLogoMark} aria-hidden="true">o</span>
          <span className={styles.wordmark}>oito</span>
        </a>

        <div className={styles.nav12Links}>
          {NAV_LINKS.map((item) => {
            const isActive = hovered === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                onFocus={() => setHovered(item.href)}
                className={`${styles.nav12LinkItem} ${isActive ? styles.nav12LinkItemActive : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav12-indicator"
                    className={styles.nav12Indicator}
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}
                <span className={styles.nav12LinkText}>{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className={styles.nav12Actions}>
          <a
            href="#newsletter"
            className={styles.btnGhostPill}
            style={{ padding: '8px 16px', fontSize: '0.86rem' }}
          >
            <span className={styles.wordmark}>oito</span> recap
          </a>
          <a
            href={OITO_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnPrimaryPill}
            style={{ padding: '8px 16px', fontSize: '0.86rem' }}
          >
            Conversemos <ArrowRight size={15} strokeWidth={1.75} />
          </a>
        </div>
      </nav>
    </header>
  );
}
