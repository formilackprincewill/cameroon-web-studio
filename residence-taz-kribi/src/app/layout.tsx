import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Résidence Hôtelière TAZ — Hôtel 3★ en Bord de Mer à Mpalla, Kribi",
  description:
    "Évadez-vous face à l'océan Atlantique à Mpalla, Kribi. Chambres & appartements vue mer, piscine extérieure, plage privée, restaurant terrasse océan et réservation en ligne.",
  keywords: [
    "Résidence Hôtelière TAZ",
    "Hôtel Kribi",
    "Mpalla Kribi",
    "Appartement vue mer Kribi",
    "Hôtel bord de mer Cameroun",
    "Réservation hôtel Kribi",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&family=Playfair+Display:ital,wght@0,400..800;1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F4] text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
