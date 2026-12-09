'use client';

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
import { SOCIAL_PROOF_ITEMS } from './oitoV2Data';
import styles from './lab.module.css';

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

export default function LabSocialProof() {
  const rowItems = SOCIAL_PROOF_ITEMS;
  const reverseItems = [...SOCIAL_PROOF_ITEMS.slice(6), ...SOCIAL_PROOF_ITEMS.slice(0, 6)];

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
