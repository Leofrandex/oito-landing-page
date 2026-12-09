'use client';

import { useState } from 'react';
import { Copy, Check, Eye, EyeOff } from 'lucide-react';
import VariantSection from '@/components/v2-lab/VariantSection';
import LabNavigation, { type NavVariantId } from '@/components/v2-lab/LabNavigation';
import LabHero, { type HeroVariantId } from '@/components/v2-lab/LabHero';
import LabSocialProof, { type SocialProofVariantId } from '@/components/v2-lab/LabSocialProof';
import LabSolutions, { type SolutionsVariantId } from '@/components/v2-lab/LabSolutions';
import LabMethodology, { type MethodologyVariantId } from '@/components/v2-lab/LabMethodology';
import LabAbout, { type AboutVariantId } from '@/components/v2-lab/LabAbout';
import LabNewsletter, { type NewsletterVariantId } from '@/components/v2-lab/LabNewsletter';
import LabFaq, { type FaqVariantId } from '@/components/v2-lab/LabFaq';
import LabFooter, { type FooterVariantId } from '@/components/v2-lab/LabFooter';
import styles from '@/components/v2-lab/lab.module.css';

const SHOW_ABOUT_SECTION = false; // Oculto temporalmente hasta conseguir el material del equipo

export default function PreviewV2Client() {
  const [nav, setNav] = useState<NavVariantId>('nav-4');
  const [hero, setHero] = useState<HeroVariantId>('hero-34-hilos');
  const [social, setSocial] = useState<SocialProofVariantId>('sp-9');
  const [solutions, setSolutions] = useState<SolutionsVariantId>('show-1');
  const [methodology, setMethodology] = useState<MethodologyVariantId>('how-8');
  const [about, setAbout] = useState<AboutVariantId>('about-6');
  const [newsletter, setNewsletter] = useState<NewsletterVariantId>('news-3');
  const [faq, setFaq] = useState<FaqVariantId>('faq-2');
  const [footer, setFooter] = useState<FooterVariantId>('foot-8');

  const [controlsVisible, setControlsVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  const selectionText = [
    `Navigation: ${nav}`,
    `Hero: ${hero}`,
    `Social Proof: ${social}`,
    `Soluciones: ${solutions}`,
    `Metodología: ${methodology}`,
    `About Us: ${about}`,
    `Newsletter: ${newsletter}`,
    `FAQ: ${faq}`,
    `Footer: ${footer}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectionText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="top" className={styles.labPage}>
      <VariantSection
        sectionLabel="1. Navigation"
        options={[
          { id: 'nav-4', label: 'Nav 4 (Dock lateral)', hint: 'Dock vertical izquierdo con hover elástico' },
          { id: 'nav-12', label: 'Nav 12 (Pill glass)', hint: 'Barra pill flotante con indicador deslizante' },
        ]}
        activeId={nav}
        onSelect={(id) => setNav(id as NavVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabNavigation variant={nav} />
      </VariantSection>

      <VariantSection
        sectionLabel="2. Hero"
        options={[
          { id: 'hero-34-hilos', label: 'Hero 34 + Hilos', hint: 'Layout limpio de Hero 34 con los hilos WebGL de Oito' },
          { id: 'hero-34', label: 'Hero 34 (Océano)', hint: 'Océano de partículas con modos interactivos' },
          { id: 'hero-33', label: 'Hero 33 (Nudo 3D)', hint: 'Nudo luminoso interactivo arrastrable' },
          { id: 'hero-21', label: 'Hero 21 (Orbe aurora)', hint: 'Hero centrado sereno con orbe giratorio' },
        ]}
        activeId={hero}
        onSelect={(id) => setHero(id as HeroVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabHero variant={hero} />
      </VariantSection>

      <VariantSection
        sectionLabel="3. Social Proof"
        options={[
          { id: 'sp-9', label: 'SP 9 (Marquee stack)', hint: 'Dos filas opuestas minimalistas con el stack tecnológico' },
          { id: 'sp-6', label: 'SP 6 (Tabs + Grid)', hint: 'Filtros por categoría tecnológica con transición' },
          { id: 'sp-2', label: 'SP 2 (Cápsulas)', hint: 'Dos filas de tarjetas pill opuestas' },
        ]}
        activeId={social}
        onSelect={(id) => setSocial(id as SocialProofVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabSocialProof variant={social} />
      </VariantSection>

      <VariantSection
        id="soluciones"
        sectionLabel="4. Soluciones"
        options={[
          { id: 'show-1', label: 'Showcase 1 (Split)', hint: 'Selector izquierdo con imagen y beneficios claros' },
          { id: 'show-7', label: 'Showcase 7 (Sticky)', hint: 'Lista derecha con preview sticky izquierdo' },
          { id: 'show-10', label: 'Showcase 10 (Acordeón)', hint: 'Índice en filas expandibles con imagen' },
        ]}
        activeId={solutions}
        onSelect={(id) => setSolutions(id as SolutionsVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabSolutions variant={solutions} />
      </VariantSection>

      <VariantSection
        id="metodologia"
        sectionLabel="5. Metodología"
        options={[
          { id: 'how-8', label: 'How 8 (Imágenes + Conector)', hint: 'Tres tarjetas visuales unidas por línea animada' },
          { id: 'how-5', label: 'How 5 (Numerado)', hint: 'CTA mint a la izquierda y 3 pasos a la derecha' },
          { id: 'how-1', label: 'How 1 (Carrusel)', hint: 'Pasos horizontales navegables con imágenes' },
        ]}
        activeId={methodology}
        onSelect={(id) => setMethodology(id as MethodologyVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabMethodology variant={methodology} />
      </VariantSection>

      {SHOW_ABOUT_SECTION && (
        <VariantSection
          id="nosotros"
          sectionLabel="6. About Us"
          options={[
            { id: 'about-6', label: 'About 6 (Equipo)', hint: 'Tarjetas de fundadores con foto y descripción personal' },
            { id: 'about-1', label: 'About 1 (Carrusel)', hint: 'Lista lateral con carrusel de tarjetas' },
            { id: 'about-4', label: 'About 4 (Anillo 3 col)', hint: 'Pilares con anillo de progreso SVG y auto-rotación' },
          ]}
          activeId={about}
          onSelect={(id) => setAbout(id as AboutVariantId)}
          controlsVisible={controlsVisible}
        >
          <LabAbout variant={about} />
        </VariantSection>
      )}

      <VariantSection
        id="newsletter"
        sectionLabel="7. oito recap"
        options={[
          { id: 'news-3', label: 'News 3 (Carta + Foto)', hint: 'Preview del correo dirigido mientras escribes con foto editorial' },
          { id: 'news-2', label: 'News 2 (Franja)', hint: 'Bloque compacto con contador de lectores' },
        ]}
        activeId={newsletter}
        onSelect={(id) => setNewsletter(id as NewsletterVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabNewsletter variant={newsletter} />
      </VariantSection>

      <VariantSection
        id="faq"
        sectionLabel="8. FAQ"
        options={[
          { id: 'faq-2', label: 'FAQ 2 (Burbujas)', hint: 'Preguntas pill con respuestas tipo chat' },
          { id: 'faq-9', label: 'FAQ 9 (Grid + Panel)', hint: 'Panel sticky de contacto con grid acordeón' },
        ]}
        activeId={faq}
        onSelect={(id) => setFaq(id as FaqVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabFaq variant={faq} />
      </VariantSection>

      <VariantSection
        sectionLabel="9. Footer"
        options={[
          { id: 'foot-8', label: 'Footer 8 (Outline)', hint: 'Columnas centradas y wordmark outline gigante' },
          { id: 'foot-9', label: 'Footer 9 (Sitemap)', hint: 'Sitemap, tarjeta newsletter y wordmark sólido' },
          { id: 'foot-14', label: 'Footer 14 (1 fila)', hint: 'Una sola fila con subrayado deslizante' },
        ]}
        activeId={footer}
        onSelect={(id) => setFooter(id as FooterVariantId)}
        controlsVisible={controlsVisible}
      >
        <LabFooter variant={footer} />
      </VariantSection>

      {/* Dock flotante del comparador */}
      <div className={styles.labDockFloating}>
        {controlsVisible && (
          <div className={styles.labDockCard}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#09bc8a', marginBottom: 6 }}>
              Combinación activa
            </div>
            <div style={{ fontSize: '0.76rem', color: 'rgba(234,255,246,0.78)', lineHeight: 1.45, marginBottom: 10 }}>
              {nav} · {hero} · {social} · {solutions} · {methodology} · {about} · {newsletter} · {faq} · {footer}
            </div>
            <div className={styles.labDockBtns}>
              <button
                type="button"
                onClick={handleCopy}
                className={`${styles.labDockBtn} ${styles.labDockBtnPrimary}`}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copiado' : 'Copiar selección'}
              </button>
              <button
                type="button"
                onClick={() => setControlsVisible(false)}
                className={styles.labDockBtn}
              >
                <EyeOff size={14} />
                Ocultar controles
              </button>
            </div>
          </div>
        )}

        {!controlsVisible && (
          <button
            type="button"
            onClick={() => setControlsVisible(true)}
            className={`${styles.labDockBtn} ${styles.labDockBtnPrimary}`}
            style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.45)' }}
          >
            <Eye size={14} />
            Mostrar controles
          </button>
        )}
      </div>
    </div>
  );
}
