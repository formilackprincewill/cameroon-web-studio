import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Makepe Palace Hotel | Hôtel, Piscine & Gastronomie à Douala",
  description:
    "Découvrez Makepe Palace Hotel à Makepe Rhône Poulenc, Douala. Chambres & Suites raffinées, piscine extérieure, bar & restaurant gastronomique, sécurité 24h/24 et réservation directe sans commission.",
  keywords: [
    "Makepe Palace Hotel",
    "Hôtel Douala",
    "Hôtel Makepe Rhône Poulenc",
    "Hôtel avec piscine Douala",
    "Réservation hôtel Cameroun",
    "Séminaire Douala",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,400&family=Playfair+Display:ital,wght@0,400..800;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F2] text-[#0E294B] antialiased selection:bg-[#D4A045]/30 selection:text-[#0E294B]">
        {children}
      </body>
    </html>
  );
}
