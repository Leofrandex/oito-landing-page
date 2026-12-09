'use client';

import { Plus, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, OITO_WHATSAPP } from './oitoV2Data';
import styles from './lab.module.css';

/** Lista FAQ en burbujas con <details>/<summary>; reutilizable en páginas de servicio. */
export function FaqDetailsList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {items.map((item, idx) => (
        <details key={item.q} className={styles.faqDetails} open={idx === 0}>
          <summary className={styles.faqBubbleQ}>
            <span>{item.q}</span>
            <span className={styles.faqToggle} aria-hidden="true">
              <Plus size={15} strokeWidth={1.75} />
            </span>
          </summary>
          <div className={styles.faqBubbleA}>{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export default function LabFaq() {
  return (
    <div className={styles.sectionPad}>
      <div className={styles.container}>
        <div className={styles.faq2Grid}>
          <div>
            <h2 className={styles.heading} style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, lineHeight: 1.06, marginBottom: 22 }}>
              Antes de empezar tu proyecto
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={OITO_WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnPrimaryPill}>
                Conversemos por WhatsApp
              </a>
              <a href="#soluciones" className={styles.btnGhostPill}>
                Ver soluciones <ArrowRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* <details> nativo: todas las respuestas en el HTML inicial, sin JS. */}
          <FaqDetailsList items={FAQ_ITEMS} />
        </div>
      </div>
    </div>
  );
}
