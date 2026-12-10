import type { Metadata } from "next";
import Script from "next/script";
import { Varela_Round, DM_Sans, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";

const varelaRound = Varela_Round({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-varela-round",
  preload: false, // solo el wordmark "oito": no compite con el texto del hero
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const outfit = Outfit({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oitove.com"),
  title: "oito | Automatización e IA para Empresas en Venezuela",
  description:
    "Partner tecnológico en Venezuela: agentes de IA, automatización de procesos y software a medida para tu empresa. Conversemos hoy por WhatsApp.",
  openGraph: {
    type: "website",
    locale: "es_VE",
    siteName: "oito",
    title: "oito | Automatización e IA para Empresas en Venezuela",
    description:
      "Partner tecnológico en Venezuela: agentes de IA, automatización de procesos y software a medida para tu empresa.",
  },
  twitter: {
    card: "summary_large_image",
    title: "oito | Automatización e IA para Empresas en Venezuela",
    description:
      "Partner tecnológico en Venezuela: agentes de IA, automatización de procesos y software a medida para tu empresa.",
  },
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${varelaRound.variable} ${dmSans.variable} ${outfit.variable} antialiased`}>
        {/* En refresh la página vuelve arriba: debe correr ANTES de que el navegador
         * restaure el scroll o salte al ancla, por eso es inline y no un efecto React. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);}}catch(e){}})();`,
          }}
        />
        {/* Primer tabulable de la página: deja saltar la nav (y la intro animada del
         * hero) sin pasar por los 5 enlaces del header. WCAG 2.4.1. */}
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SpeedInsights />
        {/* Apollo.io website visitor tracking */}
        <Script
          id="apollo-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,o.onload=function(){window.trackingFunctions.onLoad({appId:"6a4c68bac5b938001cfa550f"})},document.head.appendChild(o)}initApollo();`,
          }}
        />
      </body>
    </html>
  );
}
