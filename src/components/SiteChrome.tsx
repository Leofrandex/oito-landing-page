'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { LazyMotion } from 'framer-motion';

const loadMotionFeatures = () => import('@/lib/motionFeatures').then((mod) => mod.default);
import ThreadsBackground from '@/components/ThreadsBackground';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsAppCTA from '@/components/StickyWhatsAppCTA';

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const usesV2Layout =
    pathname === '/' ||
    pathname?.startsWith('/preview-v2') ||
    pathname?.startsWith('/desarrollo-web') ||
    pathname?.startsWith('/links') ||
    pathname?.startsWith('/agentes-ia-whatsapp') ||
    pathname?.startsWith('/automatizacion-procesos') ||
    pathname?.startsWith('/blog');

  /* En v2 el ancla #contenido la pone LabNavigation (o la propia página) tras la nav. */
  if (usesV2Layout) return <LazyMotion features={loadMotionFeatures}>{children}</LazyMotion>;

  return (
    <>
      <ThreadsBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Header />
        {/* tabIndex -1 para que el foco aterrice de verdad aquí al usar el skip link;
         * sin él, varios navegadores mueven el scroll pero dejan el foco atrás. */}
        <div id="contenido" tabIndex={-1}>
          {children}
        </div>
        <Footer />
      </div>
      <StickyWhatsAppCTA />
    </>
  );
}
