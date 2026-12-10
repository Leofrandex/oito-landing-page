import type { Metadata } from 'next';
import Link from 'next/link';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabFooter from '@/components/v2-lab/LabFooter';
import styles from '@/components/v2-lab/lab.module.css';
import b from './learning-hub/blog.module.css';

export const metadata: Metadata = { title: 'Página no encontrada | oito' };

export default function NotFound() {
  return (
    <main id="top" className={styles.labPage}>
      <LabNavigation basePath="/" />
      <section className={b.header}>
        <div className={styles.container}>
          <h1 className={`${styles.heading} ${b.h1}`}>Esta página no existe</h1>
          <p className={b.byline}>Puede que el enlace esté viejo o mal escrito.</p>
          <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <Link href="/" className={styles.btnPrimaryPill}>Volver al inicio</Link>
            <Link href="/learning-hub" className={styles.btnGhostPill}>Ir al learning hub</Link>
          </p>
        </div>
      </section>
      <LabFooter />
    </main>
  );
}
