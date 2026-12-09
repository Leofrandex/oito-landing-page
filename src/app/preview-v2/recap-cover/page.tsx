import type { Metadata } from 'next';
import RecapCoverLab from './RecapCoverLab';

export const metadata: Metadata = {
  title: 'oito recap | Laboratorio de portada',
  description: 'Espacio aislado para diseñar la portada HTML de oito recap.',
  robots: { index: false, follow: false },
};

export default function RecapCoverPage() {
  return <RecapCoverLab />;
}
