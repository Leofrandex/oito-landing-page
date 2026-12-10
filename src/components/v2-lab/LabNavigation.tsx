'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, m as motion, useReducedMotion, type Variants } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Layers, Bot, Workflow, AppWindow, Laptop, BookOpen, MessageCircle, Mail, LayoutGrid } from 'lucide-react';
import { FOOTER_COLUMNS, OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

/* El dock navega entre páginas (decisión 2026-12-09). Soluciones: hover/foco abre el mini dock
 * con las páginas de servicio; clic lleva a la sección de la home. En táctil el primer toque abre. */
const SOLUTION_ICONS: Record<string, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  '/agentes-ia-whatsapp': Bot,
  '/automatizacion-procesos': Workflow,
  '/software-a-medida': AppWindow,
  '/desarrollo-web': Laptop,
};

const spring = { type: 'spring', stiffness: 420, damping: 24 } as const;

// Entrada: el panel crece desde el ícono de Soluciones y los íconos aparecen en cascada.
// Salida: más corta y en orden inverso. Con reduced-motion solo hay fundido.
const miniDockVariants = (reduce: boolean): Variants => ({
  hidden: {
    opacity: 0,
    scale: reduce ? 1 : 0.9,
    transition: { duration: 0.14, ease: 'easeIn', staggerChildren: 0.02, staggerDirection: -1 },
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 520, damping: 34, staggerChildren: 0.035, delayChildren: 0.03 },
  },
});

const miniItemVariants = (reduce: boolean): Variants => ({
  hidden: { opacity: 0, scale: reduce ? 1 : 0.6, transition: { duration: 0.1 } },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 600, damping: 30 } },
});

export default function LabNavigation({ basePath = '' }: { basePath?: string }) {
  const resolveHref = (href: string) => (basePath && href.startsWith('#') ? `${basePath}${href}` : href);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion() ?? false;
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

          <AnimatePresence>
          {open && (
            <motion.div
              id="dock-soluciones"
              className={styles.nav4MiniDock}
              variants={miniDockVariants(reduce)}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <motion.a
                href={resolveHref('#soluciones')}
                variants={miniItemVariants(reduce)}
                className={`${styles.nav4DockItem} ${styles.nav4MiniAll}`}
                onClick={() => setOpen(false)}
              >
                <LayoutGrid size={18} strokeWidth={1.5} />
                <span className={styles.nav4Tooltip}>Todas las soluciones</span>
              </motion.a>
              {FOOTER_COLUMNS[0].links.map((link) => {
                const Icon = SOLUTION_ICONS[link.href] ?? AppWindow;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    variants={miniItemVariants(reduce)}
                    whileHover={{ scale: 1.12 }}
                    className={styles.nav4DockItem}
                    onClick={() => setOpen(false)}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                    <span className={styles.nav4Tooltip}>{link.label}</span>
                  </motion.a>
                );
              })}
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        <motion.a href="/learning-hub" whileHover={{ scale: 1.16 }} transition={spring} className={styles.nav4DockItem} aria-label="Learning hub">
          <BookOpen size={18} strokeWidth={1.5} />
          <span className={styles.nav4Tooltip}>Learning hub</span>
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
