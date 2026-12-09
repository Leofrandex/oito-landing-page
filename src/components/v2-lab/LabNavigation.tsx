'use client';

import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Layers, Workflow, Users, HelpCircle, Laptop, MessageCircle, Mail } from 'lucide-react';
import { NAV_LINKS, OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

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

export default function LabNavigation({ basePath = '' }: { basePath?: string }) {
  const resolveHref = (href: string) => (basePath && href.startsWith('#') ? `${basePath}${href}` : href);

  return (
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

      {/* Destino del skip link: después de la nav, para que "Saltar al contenido" la salte de verdad. */}
      <span id="contenido" tabIndex={-1} />
    </>
  );
}
