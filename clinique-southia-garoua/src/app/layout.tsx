import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clinique Southia — Garoua | Centre Médical, Urgences 24h/24 & Spécialités",
  description:
    "Clinique Southia à Garoua (Quartier Marouaré, Rue de la Grande Mosquée). Urgences & hospitalisation 24h/24, médecine générale et interne, maternité, pédiatrie, laboratoire d'analyses, échographie et prise en charge assurances.",
  keywords: [
    "Clinique Southia Garoua",
    "Clinique Garoua",
    "Urgences 24h/24 Garoua",
    "Quartier Marouaré",
    "Maternité Garoua",
    "Pédiatrie Garoua",
    "Laboratoire d'analyses Garoua",
    "Région du Nord Cameroun",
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
      <body className="font-body bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0369A1]/15 selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
