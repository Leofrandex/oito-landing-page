import type { Metadata } from 'next';
import ServicePage from '@/components/service/ServicePage';
import { DESARROLLO_WEB } from './content';

const TITLE = 'Desarrollo de Páginas Web a Medida en Venezuela | oito';
const DESCRIPTION =
  'Creamos páginas web rápidas en Next.js, landing pages y web apps con IA para empresas en Venezuela. Diseño a medida listo para convertir por WhatsApp.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/desarrollo-web' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: 'oito', url: '/desarrollo-web', title: TITLE, description: DESCRIPTION, images: [{ url: DESARROLLO_WEB.image.src, alt: DESARROLLO_WEB.image.alt }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [DESARROLLO_WEB.image.src] },
  robots: { index: true, follow: true },
};

export default function DesarrolloWebPage() {
  return <ServicePage c={DESARROLLO_WEB} />;
}
