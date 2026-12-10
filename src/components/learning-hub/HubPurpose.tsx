import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';
import type { HubPost } from './types';

export default function HubPurpose({ posts, purposeImages }: { posts: HubPost[]; purposeImages: string[] }) {
  // dos filas de fotos en movimiento con la cita y el propósito intercalados (desfasados entre filas)
  const covers = purposeImages.length ? purposeImages : posts.map((p) => p.cover);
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
