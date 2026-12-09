'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { m as motion } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Layers, Bot, Workflow, AppWindow, Laptop, BookOpen, MessageCircle, Mail, LayoutGrid } from 'lucide-react';
import { FOOTER_COLUMNS, OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

/* El dock navega entre páginas (decisión 2026-12-09). Soluciones: hover/foco abre el mini dock
 * con las páginas de servicio; clic lleva a la sección de la home. En táctil el primer toque abre. */
const SOLUTION_ICONS: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  '/agentes-ia-whatsapp': Bot,
  '/automatizacion-procesos': Workflow,
  '/desarrollo-web': Laptop,
};

const spring = { type: 'spring', stiffness: 420, damping: 24 } as const;

export default function LabNavigation({ basePath = '' }: { basePath?: string }) {
  const resolveHref = (href: string) => (basePath && href.startsWith('#') ? `${basePath}${href}` : href);
  const [open, setOpen] = useState(false);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // Pequeño margen para cruzar el hueco entre el dock y el mini dock sin que se cierre.
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 180);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      linkRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!groupRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <>
      <a href={basePath || '#top'} className={styles.nav4BrandCorner} aria-label="oito inicio">
        oito
      </a>

      <nav className={styles.nav4FloatingDock} aria-label="Navegación principal">
        <div
          ref={groupRef}
          className={styles.nav4Group}
          onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
          onPointerLeave={(e) => e.pointerType === 'mouse' && hideSoon()}
          onFocus={show}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
          }}
        >
          <motion.a
            ref={linkRef}
            href={resolveHref('#soluciones')}
            whileHover={{ scale: 1.16 }}
            transition={spring}
            className={styles.nav4DockItem}
            aria-label="Soluciones"
            aria-expanded={open}
            aria-controls="dock-soluciones"
            onClick={(e) => {
              // Táctil: sin hover, el primer toque abre el mini dock.
              if (!open && window.matchMedia('(hover: none)').matches) {
                e.preventDefault();
                setOpen(true);
              } else {
                setOpen(false);
              }
            }}
          >
            <Layers size={18} strokeWidth={1.5} />
            {!open && <span className={styles.nav4Tooltip}>Soluciones</span>}
          </motion.a>

          {open && (
            <div id="dock-soluciones" className={styles.nav4MiniDock}>
              <a href={resolveHref('#soluciones')} className={`${styles.nav4DockItem} ${styles.nav4MiniAll}`} onClick={() => setOpen(false)}>
                <LayoutGrid size={18} strokeWidth={1.5} />
                <span className={styles.nav4Tooltip}>Todas las soluciones</span>
              </a>
              {FOOTER_COLUMNS[0].links.map((link) => {
                const Icon = SOLUTION_ICONS[link.href] ?? AppWindow;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    whileHover={{ scale: 1.12 }}
                    transition={spring}
                    className={styles.nav4DockItem}
                    onClick={() => setOpen(false)}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                    <span className={styles.nav4Tooltip}>{link.label}</span>
                  </motion.a>
                );
              })}
            </div>
          )}
        </div>

        <motion.a href="/blog" whileHover={{ scale: 1.16 }} transition={spring} className={styles.nav4DockItem} aria-label="Blog">
          <BookOpen size={18} strokeWidth={1.5} />
          <span className={styles.nav4Tooltip}>Blog</span>
        </motion.a>
        <motion.a
          href={resolveHref('#newsletter')}
          whileHover={{ scale: 1.16 }}
          transition={spring}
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
          transition={spring}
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
