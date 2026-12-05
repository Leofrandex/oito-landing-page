import type { Metadata } from 'next';
import LinksClient from './LinksClient';

export const metadata: Metadata = {
  title: 'Links y Newsletter | oito',
  description:
    'Suscríbete al newsletter semanal de IA de oito o contáctanos directo por WhatsApp.',
  alternates: { canonical: '/links' },
};

export default function LinksPage() {
  return <LinksClient />;
}
