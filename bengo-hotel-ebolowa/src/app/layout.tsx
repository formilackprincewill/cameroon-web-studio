import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bengo Hotel — Ebolowa | Hôtel Boutique au Carrefour Elat, Région du Sud",
  description:
    "Bengo Hotel à Ebolowa (Carrefour Elat, Région du Sud, Cameroun). Chambres & Suites climatisées, restaurant & bar privé, salle de conférence, parking sécurisé 24h/24 et réservation en direct.",
  keywords: [
    "Bengo Hotel Ebolowa",
    "Hôtel Ebolowa",
    "Carrefour Elat Ebolowa",
    "Hôtel Région du Sud Cameroun",
    "Réservation hôtel Ebolowa",
    "Séminaire Ebolowa",
  ],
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
