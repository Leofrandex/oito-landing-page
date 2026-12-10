import styles from '@/components/v2-lab/lab.module.css';
import h from './hub.module.css';

export default function HubPurpose({ purposeImages }: { purposeImages: string[] }) {
  // dos filas de fotos en movimiento con la cita y el propósito intercalados (desfasados entre filas)
  const rowA = [purposeImages[0], 'quote', purposeImages[1], purposeImages[2]];
  const rowB = [purposeImages[3], purposeImages[4], 'text', purposeImages[5] ?? purposeImages[0]];
  const renderCard = (src: string, key: number, hidden: boolean) => {
    if (src === 'quote')
      return (
        <figure key={key} className={`${h.a5Text} ${h.a5Quote}`} aria-hidden={hidden || undefined}>
          <blockquote>“Una empresa se automatiza bien cuando entiende qué está automatizando.”</blockquote>
          <figcaption className={h.a12Author}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/learning-hub/sebastian-castro.webp" alt="" width={40} height={40} loading="lazy" className={h.a12Avatar} style={{ objectFit: 'cover' }} />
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
        <img src={src} alt="" width={1600} height={900} className={h.cover} loading="lazy" decoding="async" />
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
