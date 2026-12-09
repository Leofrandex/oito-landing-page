import type { Metadata } from 'next';
import LinksClient from './LinksClient';

/* Hub de bio de redes: noindex para no competir con el home, follow para pasar señal a los enlaces. */
export const metadata: Metadata = {
  title: 'Links Oficiales y Newsletter oito recap | oito',
  description:
    'Accede a WhatsApp directo, nuestros servicios digitales en Venezuela y suscríbete gratis al resumen semanal de IA y automatización para empresas.',
  alternates: { canonical: '/links' },
  robots: { index: false, follow: true },
};

export default function LinksPage() {
  return <LinksClient />;
}
