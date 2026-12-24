import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Hôtel La Principauté Bonapriso · Boutique Hôtel à Douala | Réservation Directe",
  description:
    "Hôtel La Principauté Bonapriso, Rue Koloko, Douala, Cameroun. Boutique hôtel intime à quelques minutes de l'Aéroport International de Douala (DLA). Réservez en direct au meilleur tarif garanti en XAF ou EUR.",
  keywords: [
    "Hôtel La Principauté Bonapriso",
    "Boutique Hôtel Douala",
    "Hôtel Bonapriso Rue Koloko",
    "Hôtel proche Aéroport Douala DLA",
    "Réservation directe hôtel Douala",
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
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F4] text-[#141D29] antialiased">
        {children}
      </body>
    </html>
  );
}
