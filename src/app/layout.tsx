import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono, Source_Sans_3, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Chrome";
import { THEME_SCRIPT } from "@/components/ThemeSelect";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Fondamaxxing · la carte des fondements de l'analyse des marchés", template: "%s | Fondamaxxing" },
  description:
    "Carte interactive pour apprendre, du niveau zéro au niveau expert, les fondements de l'analyse des marchés : macroéconomie, microéconomie, monnaie et taux, géopolitique, analyse technique, finance comportementale, risque.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "Fondamaxxing" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="atlas" suppressHydrationWarning className={[fraunces.variable, sourceSans.variable, inter.variable, mono.variable, grotesk.variable].join(" ")}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Header />
        <div id="contenu">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
