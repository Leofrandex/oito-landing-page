'use client';

import type { ReactNode } from 'react';
import styles from './lab.module.css';

export interface VariantOption {
  id: string;
  label: string;
  hint: string;
}

interface VariantSectionProps {
  id?: string;
  sectionLabel: string;
  options: VariantOption[];
  activeId: string;
  onSelect: (id: string) => void;
  controlsVisible: boolean;
  children: ReactNode;
}

export default function VariantSection({
  id,
  sectionLabel,
  options,
  activeId,
  onSelect,
  controlsVisible,
  children,
}: VariantSectionProps) {
  return (
    <section id={id} className={styles.sectionShell}>
      {controlsVisible && (
        <div className={styles.selectorBarWrap}>
          <div className={styles.selectorBar} role="toolbar" aria-label={`Variantes de ${sectionLabel}`}>
            <span className={styles.selectorLabel}>{sectionLabel}</span>
            <div className={styles.selectorPills}>
              {options.map((opt) => {
                const active = opt.id === activeId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelect(opt.id)}
                    aria-pressed={active}
                    title={opt.hint}
                    className={`${styles.selectorPill} ${active ? styles.selectorPillActive : ''}`}
                  >
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {children}
    </section>
  );
}
