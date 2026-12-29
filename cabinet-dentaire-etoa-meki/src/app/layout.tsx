import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Cabinet Dentaire d'Etoa-Meki | Soins Dentaires & Esthétique à Yaoundé",
  description:
    "Cabinet Dentaire d'Etoa-Meki à Yaoundé (Face Supermarché Mahima, Rue Joseph Essono Mballa). Soins dentaires familiaux, détartrage, urgences, prothèses, blanchiment et prise de rendez-vous en ligne 24h/24.",
  keywords: [
    "Cabinet Dentaire Etoa-Meki",
    "Dentiste Yaoundé",
    "Soins dentaires Yaoundé",
    "Urgence dentaire Yaoundé",
    "Détartrage Yaoundé",
    "Prothèse dentaire Cameroun",
    "Face Supermarché Mahima",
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
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F2D4A] antialiased">
        {children}
      </body>
    </html>
  );
}
