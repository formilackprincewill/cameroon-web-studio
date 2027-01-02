import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pharmacie Populaire — Garoua | Officine & Parapharmacie au Quartier Présidentiel",
  description:
    "Votre pharmacie de confiance à Garoua (Quartier Présidentiel, près Gare Routière Danay Express). Médicaments authentiques, pré-commande d'ordonnances express, prise de tension & glycémie, parapharmacie familiale.",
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
      <body className="min-h-screen bg-[#F8FAF9] text-[#0F241D] antialiased selection:bg-[#0D9488]/20 selection:text-[#064E3B]">
        {children}
      </body>
    </html>
  );
}
