import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Seven Restaurant & Lounge | Gastronomie & Carré VIP à Bonamoussadi, Douala",
  description:
    "The Seven Restaurant & Lounge — Près du Rond-Point Maetur, Bonamoussadi, Douala. Cuisine gastronomique, poissons braisés, cocktails signatures, afterwork chic et carrés VIP. Réservation en ligne.",
  keywords: [
    "The Seven Douala",
    "Restaurant Bonamoussadi",
    "Lounge Douala",
    "Rond-Point Maetur",
    "Carré VIP Douala",
    "Cocktails Signatures Douala",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Playfair+Display:ital,wght@0,400..700;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0B0A0E] text-[#FAF8F5] selection:bg-[#D4AF37]/30 selection:text-[#FAF8F5]">
        {children}
      </body>
    </html>
  );
}
