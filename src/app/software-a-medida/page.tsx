import type { Metadata } from 'next';
import ServicePage from '@/components/service/ServicePage';
import { SOFTWARE_A_MEDIDA } from './content';

const TITLE = 'Software a Medida en Venezuela | oito';
const DESCRIPTION =
  'Desarrollamos sistemas internos, portales para clientes y apps móviles a medida para empresas en Venezuela, con modo sin conexión y código a tu nombre.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/software-a-medida' },
  openGraph: { type: 'website', locale: 'es_VE', siteName: 'oito', url: '/software-a-medida', title: TITLE, description: DESCRIPTION, images: [{ url: SOFTWARE_A_MEDIDA.image.src, alt: SOFTWARE_A_MEDIDA.image.alt }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [SOFTWARE_A_MEDIDA.image.src] },
  robots: { index: true, follow: true },
};

export default function SoftwareAMedidaPage() {
  return <ServicePage c={SOFTWARE_A_MEDIDA} />;
}
