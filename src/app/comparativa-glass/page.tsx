import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ComparativaGlassClient from './ComparativaGlassClient';

export const metadata: Metadata = {
  title: 'Comparativa glass (laboratorio interno) | oito',
  robots: { index: false, follow: false },
};

export default function ComparativaGlassPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <ComparativaGlassClient />;
}
