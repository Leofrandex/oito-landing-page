import type { Metadata } from 'next';
import PreviewV2Client from './PreviewV2Client';

export const metadata: Metadata = {
  title: 'oito | Comparador interactivo v2',
  description: 'Laboratorio privado para comparar combinaciones de bloques del rediseño v2.',
  robots: { index: false, follow: false },
};

export default function PreviewV2Page() {
  return <PreviewV2Client />;
}
