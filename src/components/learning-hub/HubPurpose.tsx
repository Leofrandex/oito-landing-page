import { MapPin, Lightbulb, Receipt, Compass } from 'lucide-react';
import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';
import type { HubPost } from './types';

export type PurposeVariantId = 'about-12' | 'about-5';

const PRINCIPLES = [
  {
    Icon: Lightbulb,
    title: 'Para dueños, no para ingenieros',
    text: 'Explicamos qué hace cada herramienta y qué cambia en tu operación, sin jerga técnica.',
  },
  {
    Icon: MapPin,
    title: 'Pensado para Venezuela',
    text: 'Pago móvil, tasa BCV, WhatsApp como canal principal: los ejemplos parten de cómo se trabaja aquí.',
  },
  {
    Icon: Receipt,
    title: 'Con números reales',
    text: 'Costos, tiempos y límites claros, para que decidas con información y no con promesas.',
  },
  {
    Icon: Compass,
    title: 'Para decidir, no solo leer',
    text: 'Cada guía termina con el siguiente paso concreto que puedes dar en tu empresa.',
  },
];

export default function HubPurpose({ variant, posts }: { variant: PurposeVariantId; posts: HubPost[] }) {
  if (variant === 'about-12') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container}>
          <div className={h.a12Grid}>
            <div>
              <figure className={h.a12Quote}>
                <blockquote>
                  “Una empresa se automatiza bien cuando entiende qué está automatizando.”
                </blockquote>
                <figcaption className={h.a12Author}>
                  <span className={h.a12Avatar}>oito</span>
                  <span>
                    <strong style={{ display: 'block' }}>Equipo oito</strong>
                    Por qué existe este hub
                  </span>
                </figcaption>
              </figure>
              <p className={styles.mutedText} style={{ fontSize: '1.05rem' }}>
                Escribimos lo que aprendemos implementando IA y automatización en empresas venezolanas, para que llegues a
                la primera conversación sabiendo qué pedir y qué esperar.
              </p>
            </div>
            <div className={h.a12Cards}>
              {PRINCIPLES.map(({ Icon, title, text }) => (
                <div key={title} className={h.a12Card}>
                  <Icon className={h.a12Icon} size={24} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className={styles.heading}>{title}</h3>
                    <p className={styles.mutedText}>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // about-5: dos filas de fotos que se desplazan, con el propósito en una tarjeta intercalada
  const covers = posts.map((p) => p.cover);
  const rowA = [covers[0], 'text', covers[1], covers[2]];
  const rowB = [covers[3], covers[4], covers[5] ?? covers[0], covers[1]];
  const renderRow = (row: string[], reverse = false) => (
    <div className={`${h.a5Row} ${reverse ? h.a5RowReverse : ''}`} aria-hidden={reverse || undefined}>
      {[...row, ...row].map((src, i) =>
        src === 'text' ? (
          <div key={i} className={h.a5Text} aria-hidden={i >= row.length || undefined}>
            <p>Escribimos lo que aprendemos implementando IA en empresas venezolanas.</p>
            <p className={styles.mutedText}>Para que decidas con información, no con promesas.</p>
          </div>
        ) : (
          <div key={i} className={h.a5Item}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className={h.cover} />
          </div>
        ),
      )}
    </div>
  );

  return (
    <div className={`${styles.sectionPad} ${h.a5}`}>
      {renderRow(rowA)}
      {renderRow(rowB, true)}
    </div>
  );
}
