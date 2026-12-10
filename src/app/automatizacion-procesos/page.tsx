import type { Metadata } from 'next';
import ServicePage from '@/components/service/ServicePage';
import { AUTOMATIZACION_PROCESOS } from './content';

const TITLE = 'Automatización de Procesos Operativos con IA | oito';
const DESCRIPTION =
  'Elimina tareas manuales en cotizaciones, cobranza, CRM y reportes integrando n8n e IA en la operación diaria de tu empresa en Venezuela.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/automatizacion-procesos' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: 'oito', url: '/automatizacion-procesos', title: TITLE, description: DESCRIPTION, images: [{ url: AUTOMATIZACION_PROCESOS.image.src, alt: AUTOMATIZACION_PROCESOS.image.alt }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [AUTOMATIZACION_PROCESOS.image.src] },
  robots: { index: true, follow: true },
};

export default function AutomatizacionProcesosPage() {
  return <ServicePage c={AUTOMATIZACION_PROCESOS} />;
}
