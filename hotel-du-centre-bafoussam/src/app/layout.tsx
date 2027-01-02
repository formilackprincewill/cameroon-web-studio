import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hôtel du Centre — Bafoussam | Carrefour Total, Région de l'Ouest",
  description:
    "Hôtel boutique d'affaires au cœur de Bafoussam (Carrefour Total). Chambres calmes & équipées, Wi-Fi Fibre, réservation directe en FCFA, réception 24h/24 et accès direct vers les Chefferies, Dschang et Foumban.",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9F8F5] text-[#10213A] antialiased selection:bg-[#C59B5F]/30 selection:text-[#10213A]">
        {children}
      </body>
    </html>
  );
}
