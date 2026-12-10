import HashScrollFix from '@/components/HashScrollFix';
import LabNavigation from '@/components/v2-lab/LabNavigation';
import LabHero from '@/components/v2-lab/LabHero';
import LabSocialProof from '@/components/v2-lab/LabSocialProof';
import LabSolutions from '@/components/v2-lab/LabSolutions';
import LabMethodology from '@/components/v2-lab/LabMethodology';
// import LabAbout from '@/components/v2-lab/LabAbout'; // Oculto temporalmente hasta conseguir el material del equipo
import HubRecap from '@/components/learning-hub/HubRecap';
import LabFaq from '@/components/v2-lab/LabFaq';
import LabFooter from '@/components/v2-lab/LabFooter';
import styles from '@/components/v2-lab/lab.module.css';
import type { Metadata } from 'next';
import { buildJsonLd, jsonLdHtml } from '@/lib/seo';

const TITLE = 'oito | Automatización e IA para Empresas en Venezuela';
const DESCRIPTION =
  'Partner tecnológico en Venezuela: agentes de IA, automatización de procesos y software a medida para tu empresa. Conversemos hoy por WhatsApp.';

/* canonical y og:url viven aquí (no en layout) para que cada ruta tenga el suyo. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    siteName: 'oito',
    url: '/',
    title: TITLE,
    description: DESCRIPTION,
  },
};

/* Home v2 — combinación aprobada:
 * nav-4 · hero-34-hilos · sp-9 · show-1 · how-8 (+ LabLiveCounter) · [about-6 oculta] · news-3 · faq-2 · foot-8
 * Las variantes descartadas viven en el tag git lab-v2-variantes. */
export default function Home() {
  return (
    <main id="top" className={styles.labPage}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(buildJsonLd())}
      />
      <HashScrollFix />

      <LabNavigation />

      <LabHero />

      <LabSocialProof />

      <section id="soluciones">
        <LabSolutions />
      </section>

      <section id="metodologia">
        <LabMethodology />
      </section>

      {/* <section id="nosotros"><LabAbout /></section> */}

      <section id="newsletter">
        <HubRecap
          lead="Suscríbete a"
          description="Recibe cada semana las noticias más relevantes de IA, tips prácticos y tendencias aplicables a tu empresa, directo en tu correo. Te das de baja en un clic."
          origen="oitove.com"
        />
      </section>

      <section id="faq">
        <LabFaq />
      </section>

      <LabFooter />
    </main>
  );
}
