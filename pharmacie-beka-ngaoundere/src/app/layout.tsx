import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pharmacie de Beka Hosseré | Officine & Parapharmacie à Ngaoundéré",
  description:
    "Pharmacie de Beka Hosseré au quartier Ndelbé / Beka Hosseré (BP 147, Ngaoundéré, Adamaoua). Médicaments authentiques et contrôlés, renouvellement d'ordonnances, prise de tension & glycémie, parapharmacie et santé mère-enfant.",
  keywords: [
    "Pharmacie de Beka Hosseré",
    "Pharmacie Ngaoundéré",
    "Adamaoua Cameroun",
    "Ordonnance Ngaoundéré",
    "Parapharmacie Beka Hosseré",
    "Garde pharmacie Ngaoundéré",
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
      <body className="min-h-screen bg-[#F8FAF9] text-[#0F241D] antialiased selection:bg-[#064E3B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
