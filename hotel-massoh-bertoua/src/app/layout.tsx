import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hotel Massoh — Bertoua | Chambres, Suites & Missions à Nkolbikon",
  description:
    "Hotel Massoh à Bertoua (Quartier Nkolbikon / Centre-Ville, Région de l'Est, Cameroun). Chambres et suites climatisées, restaurant & bar lounge, Wi-Fi haut débit, groupe électrogène et accueil missions ONG & entreprises. Réservation directe en ligne.",
  keywords: [
    "Hotel Massoh Bertoua",
    "Hôtel Bertoua",
    "Hôtel Nkolbikon Bertoua",
    "Réservation hôtel Région de l'Est Cameroun",
    "Séminaires Bertoua",
    "Hébergement mission ONG Bertoua",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F4] text-[#132238] antialiased selection:bg-[#C59B5F]/25 selection:text-[#132238]">
        {children}
      </body>
    </html>
  );
}
