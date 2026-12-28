import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gracia's Auto | Location de Voitures Prestige & Chauffeur VIP à Bonapriso, Douala",
  description:
    "Gracia's Auto — Agence de mobilité exécutive sur l'Avenue de l'Indépendance à Bonapriso, Douala. Location SUV 4x4 Prado & Land Cruiser, Berlines Executive, transferts Aéroport International de Douala (DLA), mariages et flottes entreprises.",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0B0F17] text-[#E2E8F0] antialiased selection:bg-[#C69C6D]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
