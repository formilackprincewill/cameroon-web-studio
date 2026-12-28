import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Résidence Massou Bastos Golf · Aparthotel 4★ de Prestige à Yaoundé",
  description:
    "Aparthotel 4 étoiles au cœur du quartier diplomatique Bastos-Golf à Yaoundé, près du Rond-Point du Palais Présidentiel. Appartements meublés de prestige, piscine extérieure, restaurant lounge et spa bien-être.",
  keywords: [
    "Résidence Massou Bastos Golf",
    "Aparthotel Yaoundé",
    "Hôtel 4 étoiles Bastos",
    "Appartement meublé Yaoundé",
    "Séjour diplomatique Yaoundé",
    "Spa piscine Bastos Golf",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,400&family=Playfair+Display:ital,wght@0,400..700;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F3] text-[#111315] selection:bg-[#C5A059]/25 selection:text-[#0D2E26]">
        {children}
      </body>
    </html>
  );
}
