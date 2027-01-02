import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pharmacie de La Grande Mosquée — Garoua | Officine & Parapharmacie",
  description:
    "Votre officine de confiance au Quartier Poumpoumré (En face de la Grande Mosquée), Garoua. Préparation express d'ordonnances, médicaments certifiés, parapharmacie, prise de tension et suivi glycémie.",
  keywords: [
    "Pharmacie Garoua",
    "Pharmacie de La Grande Mosquée",
    "Poumpoumré Garoua",
    "Ordonnance Garoua",
    "Parapharmacie Région du Nord Cameroun",
    "Pharmacie de garde Garoua",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAF9] text-[#0F241D] antialiased selection:bg-[#059669]/20 selection:text-[#064E3B]">
        {children}
      </body>
    </html>
  );
}
