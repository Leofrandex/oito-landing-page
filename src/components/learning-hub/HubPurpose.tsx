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

export default function HubPurpose({
  variant,
  posts,
  purposeImages,
}: {
  variant: PurposeVariantId;
  posts: HubPost[];
  purposeImages?: string[];
}) {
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

  // about-5: dos filas de fotos en movimiento con la cita y el propósito intercalados (desfasados entre filas)
  const covers = purposeImages ?? posts.map((p) => p.cover);
  const rowA = [covers[0], 'quote', covers[1], covers[2]];
  const rowB = [covers[3], covers[4], 'text', covers[5] ?? covers[0]];
  const renderCard = (src: string, key: number, hidden: boolean) => {
    if (src === 'quote')
      return (
        <figure key={key} className={`${h.a5Text} ${h.a5Quote}`} aria-hidden={hidden || undefined}>
          <blockquote>“Una empresa se automatiza bien cuando entiende qué está automatizando.”</blockquote>
          <figcaption className={h.a12Author}>
            {/* Iniciales hasta tener la foto real de Sebastián */}
            <span className={h.a12Avatar}>SC</span>
            <span>
              <strong style={{ display: 'block', color: '#f4fcf9' }}>Sebastián Castro</strong>
              <span className={styles.mutedText}>oito</span>
            </span>
          </figcaption>
        </figure>
      );
    if (src === 'text')
      return (
        <div key={key} className={h.a5Text} aria-hidden={hidden || undefined}>
          <p>Escribimos lo que aprendemos implementando IA en empresas venezolanas.</p>
          <p className={styles.mutedText}>Para que decidas con información, no con promesas.</p>
        </div>
      );
    return (
      <div key={key} className={h.a5Item}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className={h.cover} />
      </div>
    );
  };
  const renderRow = (row: string[], reverse = false) => (
    <div className={`${h.a5Row} ${reverse ? h.a5RowReverse : ''}`}>
      {[...row, ...row].map((src, i) => renderCard(src, i, i >= row.length))}
    </div>
  );

  return (
    <div className={`${styles.sectionPad} ${h.a5}`}>
      <div className={styles.container}>
        <div className={h.listHead} style={{ maxWidth: 760 }}>
          <span className={h.eyebrow}>Nuestra misión</span>
          <h2 className={styles.heading}>
            Nuestra misión va más allá de implementar IA: queremos que{' '}
            <span style={{ color: '#09bc8a' }}>entiendas</span> lo que automatizas.
          </h2>
        </div>
      </div>
      {renderRow(rowA)}
      {renderRow(rowB, true)}
    </div>
  );
}
