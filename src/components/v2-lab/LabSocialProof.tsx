'use client';

import { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion'; // m + LazyMotion (SiteChrome)
import { Cpu, Sparkles, Workflow, Globe } from 'lucide-react';
import {
  SiOpenai,
  SiClaude,
  SiN8N,
  SiWhatsapp,
  SiNextdotjs,
  SiSupabase,
  SiPython,
  SiMake,
  SiVercel,
  SiPostgresql,
  SiHubspot,
  SiNotion,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { SOCIAL_PROOF_ITEMS, type SocialCategory } from './oitoV2Data';
import styles from './lab.module.css';

export type SocialProofVariantId = 'sp-9' | 'sp-6' | 'sp-2';

const CATEGORIES: SocialCategory[] = ['Todos', 'IA & Agentes', 'Automatización', 'Cloud & Web'];

const TOOL_ICONS: Record<string, IconType> = {
  OpenAI: SiOpenai,
  Claude: SiClaude,
  n8n: SiN8N,
  'WhatsApp API': SiWhatsapp,
  'Next.js': SiNextdotjs,
  Supabase: SiSupabase,
  Python: SiPython,
  Make: SiMake,
  Vercel: SiVercel,
  Postgres: SiPostgresql,
  HubSpot: SiHubspot,
  Notion: SiNotion,
};

function renderMark(name: string, category: string) {
  const BrandIcon = TOOL_ICONS[name];
  if (BrandIcon) {
    return <BrandIcon size={18} color="#09bc8a" aria-hidden="true" style={{ flexShrink: 0 }} />;
  }
  switch (category) {
    case 'IA & Agentes':
      return <Sparkles size={16} strokeWidth={1.5} color="#09bc8a" />;
    case 'Automatización':
      return <Workflow size={16} strokeWidth={1.5} color="#09bc8a" />;
    case 'Cloud & Web':
      return <Globe size={16} strokeWidth={1.5} color="#09bc8a" />;
    default:
      return <Cpu size={16} strokeWidth={1.5} color="#09bc8a" />;
  }
}

export default function LabSocialProof({ variant }: { variant: SocialProofVariantId }) {
  const [activeCat, setActiveCat] = useState<SocialCategory>('Todos');

  if (variant === 'sp-6') {
    const filtered =
      activeCat === 'Todos'
        ? SOCIAL_PROOF_ITEMS
        : SOCIAL_PROOF_ITEMS.filter((item) => item.category === activeCat);

    return (
      <div className={styles.sectionPad}>
        <div className={styles.container} style={{ textAlign: 'center' }}>
          <h2 className={styles.heading} style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', fontWeight: 700, marginBottom: 24 }}>
            Ecosistema probado en operaciones reales.
          </h2>

          <div className={styles.sp6TabsWrap} role="tablist" aria-label="Filtrar tecnologías">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(cat)}
                  className={`${styles.sp6TabBtn} ${active ? styles.sp6TabBtnActive : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="sp6-tab-pill"
                      className={styles.nav12Indicator}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className={styles.nav12LinkText}>{cat}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className={styles.sp6Grid}
            >
              {filtered.map((item) => (
                <div key={item.name} className={styles.sp6Cell}>
                  {renderMark(item.name, item.category)}
                  <span>{item.name}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  const rowItems = SOCIAL_PROOF_ITEMS;
  const reverseItems = [...SOCIAL_PROOF_ITEMS.slice(6), ...SOCIAL_PROOF_ITEMS.slice(0, 6)];

  if (variant === 'sp-2') {
    return (
      <div className={styles.sectionPad}>
        <div className={styles.container} style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 className={styles.heading} style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)', fontWeight: 700, marginBottom: 12 }}>
            Tecnología lista para producción
          </h2>
          <p className={styles.mutedText} style={{ maxWidth: 540, margin: '0 auto' }}>
            Conectamos modelos de IA, automatización e infraestructura web sobre las herramientas que tu empresa ya utiliza.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className={styles.marqueeViewport}>
            <div className={styles.marqueeTrack}>
              <div className={styles.marqueeGroupCards}>
                {rowItems.map((item) => (
                  <div key={`sp2a-1-${item.name}`} className={styles.sp2PillCard}>
                    {renderMark(item.name, item.category)}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
              <div className={styles.marqueeGroupCards} aria-hidden="true">
                {rowItems.map((item) => (
                  <div key={`sp2a-2-${item.name}`} className={styles.sp2PillCard}>
                    {renderMark(item.name, item.category)}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.marqueeViewport}>
            <div className={styles.marqueeTrackReverse}>
              <div className={styles.marqueeGroupCards}>
                {reverseItems.map((item) => (
                  <div key={`sp2b-1-${item.name}`} className={styles.sp2PillCard}>
                    {renderMark(item.name, item.category)}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
              <div className={styles.marqueeGroupCards} aria-hidden="true">
                {reverseItems.map((item) => (
                  <div key={`sp2b-2-${item.name}`} className={styles.sp2PillCard}>
                    {renderMark(item.name, item.category)}
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: sp-9 (loop infinito continuo sin huecos)
  return (
    <div style={{ padding: '56px 0' }}>
      <div className={styles.container} style={{ textAlign: 'center', marginBottom: 26 }}>
        <p style={{ fontSize: '0.95rem', fontWeight: 500, color: 'rgba(234, 255, 246, 0.72)' }}>
          Trabajamos con el stack líder en IA
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className={styles.marqueeViewport}>
          <div className={styles.marqueeTrack}>
            <div className={styles.marqueeGroup}>
              {rowItems.map((item) => (
                <div key={`r1-1-${item.name}`} className={styles.sp9LogoItem}>
                  {renderMark(item.name, item.category)}
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
            <div className={styles.marqueeGroup} aria-hidden="true">
              {rowItems.map((item) => (
                <div key={`r1-2-${item.name}`} className={styles.sp9LogoItem}>
                  {renderMark(item.name, item.category)}
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.marqueeViewport}>
          <div className={styles.marqueeTrackReverse}>
            <div className={styles.marqueeGroup}>
              {reverseItems.map((item) => (
                <div key={`r2-1-${item.name}`} className={styles.sp9LogoItem}>
                  {renderMark(item.name, item.category)}
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
            <div className={styles.marqueeGroup} aria-hidden="true">
              {reverseItems.map((item) => (
                <div key={`r2-2-${item.name}`} className={styles.sp9LogoItem}>
                  {renderMark(item.name, item.category)}
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
