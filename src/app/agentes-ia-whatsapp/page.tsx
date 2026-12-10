import type { Metadata } from 'next';
import ServicePage from '@/components/service/ServicePage';
import { AGENTES_IA_WHATSAPP } from './content';

const TITLE = 'Agentes de IA para WhatsApp y Ventas | oito Venezuela';
const DESCRIPTION =
  'Asistentes con IA conectados a tu catálogo y CRM que atienden 24/7 por WhatsApp, califican prospectos y agendan reuniones para empresas en Venezuela.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/agentes-ia-whatsapp' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: 'oito', url: '/agentes-ia-whatsapp', title: TITLE, description: DESCRIPTION, images: [{ url: AGENTES_IA_WHATSAPP.image.src, alt: AGENTES_IA_WHATSAPP.image.alt }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [AGENTES_IA_WHATSAPP.image.src] },
  robots: { index: true, follow: true },
};

export default function AgentesIaWhatsappPage() {
  return <ServicePage c={AGENTES_IA_WHATSAPP} />;
}
