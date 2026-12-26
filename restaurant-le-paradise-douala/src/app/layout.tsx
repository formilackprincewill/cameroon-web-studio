import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restaurant Le Paradise | Gastronomie Afro-Fusion & Terrasse à Bonapriso, Douala",
  description:
    "Découvrez le Restaurant Le Paradise au 520 Rue Tokoto, Bonapriso, Douala. Terrasse tropicale, cuisine afro-fusion & méditerranéenne, poissons braisés, cave à vins et réservations en ligne.",
  keywords: [
    "Restaurant Le Paradise Douala",
    "Restaurant Bonapriso",
    "520 Rue Tokoto Douala",
    "Gastronomie Afro-Fusion Cameroun",
    "Terrasse Douala",
    "Réservation restaurant Bonapriso",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&family=Playfair+Display:ital,wght@0,400..800;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF7F2] text-[#1A1F1D] antialiased selection:bg-[#C89B3C]/25 selection:text-[#102A24]">
        {children}
      </body>
    </html>
  );
}
