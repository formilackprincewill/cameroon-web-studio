import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Le Koumbou — Odza | Restaurant, Bar & Grillades au Feu de Bois à Yaoundé",
  description:
    "Découvrez Le Koumbou au Petit Marché Odza (Allée en Bambou, Yaoundé) : grillades au feu de bois dès 12h00, Bar Braisé Royal, Poulet DG, Ndolé Royal, bar & cocktails frais. Réservez votre table en ligne.",
  keywords: [
    "Le Koumbou Odza",
    "restaurant Yaoundé",
    "grillades feu de bois Odza",
    "Allée en Bambou Yaoundé",
    "Poulet DG Yaoundé",
    "Bar braisé Odza",
    "restaurant bar Cameroun",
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
      <body className="min-h-screen bg-[#131712] text-[#FAF7F2] antialiased selection:bg-[#D97706]/30 selection:text-[#FAF7F2]">
        {children}
      </body>
    </html>
  );
}
