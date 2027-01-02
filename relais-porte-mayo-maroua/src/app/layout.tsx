import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relais de la Porte Mayo — Hôtel & Table du Terroir à Maroua (Domayo)",
  description:
    "Hospitalité sahélienne chaleureuse au Quartier Domayo, Maroua. Chambres climatisées, Suites Prestige, Restaurant Grillades du Terroir, Transfert Aéroport Maroua-Salak, Missions ONG & Excursions Rhumsiki / Waza.",
  keywords: [
    "Relais de la Porte Mayo",
    "Hôtel Maroua",
    "Domayo Maroua",
    "Extrême-Nord Cameroun",
    "Transfert Aéroport Maroua-Salak",
    "Excursion Rhumsiki",
    "Parc National de Waza",
    "Hébergement ONG Maroua",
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
      <body className="min-h-screen bg-sand text-espresso antialiased selection:bg-terracotta/20 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
