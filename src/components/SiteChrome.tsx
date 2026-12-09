'use client';

import type { ReactNode } from 'react';
import { LazyMotion } from 'framer-motion';

const loadMotionFeatures = () => import('@/lib/motionFeatures').then((mod) => mod.default);

/* Cada página monta su propia nav/footer v2; el ancla #contenido la pone LabNavigation. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadMotionFeatures}>{children}</LazyMotion>;
}
