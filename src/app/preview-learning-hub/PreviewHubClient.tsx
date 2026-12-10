'use client';

import { useState, type ReactNode } from 'react';
import { Copy, Check, Eye, EyeOff } from 'lucide-react';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabFooter from '@/components/v2-lab/LabFooter';
import HubHero, { type HeroVariantId } from '@/components/learning-hub/HubHero';
import HubPurpose, { type PurposeVariantId } from '@/components/learning-hub/HubPurpose';
import HubArticles, { type ArticlesVariantId } from '@/components/learning-hub/HubArticles';
import HubRecap from '@/components/learning-hub/HubRecap';
import type { HubPost } from '@/components/learning-hub/types';
import styles from '@/components/v2-lab/lab.module.css';
import h from '@/components/learning-hub/hub.module.css';

type Option = { id: string; label: string; hint: string };

function VariantSection(props: {
  id?: string;
  label: string;
  options: Option[];
  active: string;
  onSelect: (id: string) => void;
  visible: boolean;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section id={props.id} className={h.sectionShell}>
      {props.visible && (
        <div className={h.selectorBarWrap} style={{ flexDirection: 'column', alignItems: 'center' }}>
          <div className={h.selectorBar} role="toolbar" aria-label={`Variantes de ${props.label}`}>
            <span className={h.selectorLabel}>{props.label}</span>
            <div className={h.selectorPills}>
              {props.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  title={o.hint}
                  aria-pressed={o.id === props.active}
                  onClick={() => props.onSelect(o.id)}
                  className={`${h.selectorPill} ${o.id === props.active ? h.selectorPillActive : ''}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          {props.note && <p className={h.note}>{props.note}</p>}
        </div>
      )}
      {props.children}
    </section>
  );
}

export default function PreviewHubClient({ posts, article }: { posts: HubPost[]; article: ReactNode }) {
  const [hero, setHero] = useState<HeroVariantId>('hero-10');
  const [purpose, setPurpose] = useState<PurposeVariantId>('about-12');
  const [articles, setArticles] = useState<ArticlesVariantId>('blog-10');
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  const selection = `Hero: ${hero}\nPropósito: ${purpose}\nArtículos: ${articles}\noito recap: stepper\nArtículo: blog-13`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(selection);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main id="top" className={styles.labPage}>
      <LabNavigation basePath="/" />

      <VariantSection
        label="1. Hero"
        options={[
          { id: 'hero-10', label: 'Hero 10 (Abanico)', hint: 'Centrado con tres artículos en abanico bajo un arco' },
          { id: 'hero-43', label: 'Hero 43 (Foto fundida)', hint: 'Texto a la izquierda y foto que se funde a la derecha' },
          { id: 'hero-47', label: 'Hero 47 (Recorte)', hint: 'Foto grande con el texto en un recorte de esquina' },
        ]}
        active={hero}
        onSelect={(id) => setHero(id as HeroVariantId)}
        visible={visible}
      >
        <HubHero variant={hero} posts={posts} />
      </VariantSection>

      <VariantSection
        id="proposito"
        label="2. Propósito"
        options={[
          { id: 'about-12', label: 'About 12 (Cita + principios)', hint: 'Cita del equipo y cuatro principios del hub' },
          { id: 'about-5', label: 'About 5 (Fotos en movimiento)', hint: 'Dos filas de fotos que se desplazan con el propósito intercalado' },
        ]}
        active={purpose}
        onSelect={(id) => setPurpose(id as PurposeVariantId)}
        visible={visible}
      >
        <HubPurpose variant={purpose} posts={posts} />
      </VariantSection>

      <VariantSection
        id="articulos"
        label="3. Artículos"
        options={[
          { id: 'blog-10', label: 'Blog 10 (Archivo)', hint: 'Filtro lateral por tema y filas de texto + foto' },
          { id: 'blog-7', label: 'Blog 7 (Grid + temas)', hint: 'Temas en pills y tarjetas con foto en dos columnas' },
          { id: 'blog-2', label: 'Blog 2 (Destacado + lista)', hint: 'Guía pilar grande y lista compacta de recientes' },
        ]}
        active={articles}
        onSelect={(id) => setArticles(id as ArticlesVariantId)}
        visible={visible}
        note="Las fotos son provisionales (las del home): cada artículo necesitará su portada."
      >
        <HubArticles variant={articles} posts={posts} />
      </VariantSection>

      <VariantSection
        id="recap"
        label="4. oito recap"
        options={[{ id: 'stepper', label: 'Stepper (4 pasos)', hint: 'Correo → nombre → intereses → enviar' }]}
        active="stepper"
        onSelect={() => {}}
        visible={visible}
        note="El formulario es real: al confirmar, se suscribe de verdad vía /api/newsletter."
      >
        <HubRecap />
      </VariantSection>

      <VariantSection
        id="articulo"
        label="5. Página de artículo"
        options={[{ id: 'blog-13', label: 'Blog 13 (Índice lateral)', hint: 'Índice fijo que marca la sección que lees' }]}
        active="blog-13"
        onSelect={() => {}}
        visible={visible}
        note="Vista de cómo se vería cada artículo por dentro, con la guía pilar real."
      >
        {article}
      </VariantSection>

      <LabFooter />

      <div className={h.labDockFloating}>
        {visible ? (
          <div className={h.labDockCard}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#09bc8a', marginBottom: 6 }}>
              Combinación activa
            </div>
            <div style={{ fontSize: '0.76rem', color: 'rgba(234,255,246,0.78)', lineHeight: 1.45, marginBottom: 10 }}>
              {hero} · {purpose} · {articles} · stepper · blog-13
            </div>
            <div className={h.labDockBtns}>
              <button type="button" onClick={copy} className={`${h.labDockBtn} ${h.labDockBtnPrimary}`}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado' : 'Copiar selección'}
              </button>
              <button type="button" onClick={() => setVisible(false)} className={h.labDockBtn}>
                <EyeOff size={14} /> Ocultar controles
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setVisible(true)} className={`${h.labDockBtn} ${h.labDockBtnPrimary}`}>
            <Eye size={14} /> Mostrar controles
          </button>
        )}
      </div>
    </main>
  );
}
