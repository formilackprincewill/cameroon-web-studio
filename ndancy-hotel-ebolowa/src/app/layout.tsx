import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ndancy Hotel — Ebolowa | Hôtel Boutique, Suites & Réservation en Direct",
  description:
    "Séjournez au Ndancy Hotel en plein Centre-Ville d'Ebolowa (Région du Sud, Cameroun). Chambres & suites climatisées, restaurant & bar lounge, parking privé sécurisé 24h/24 et réservation directe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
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
      <body className="min-h-screen bg-[#FAF9F6] text-[#1E293B] antialiased selection:bg-[#0D2620] selection:text-[#FAF9F6]">
        {children}
      </body>
    </html>
  );
}
