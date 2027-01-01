import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Centre Médical le Samaritain — Urgences 24h/24, Laboratoire & Maternité à Logpom, Douala",
  description:
    "Centre Médical le Samaritain à Logpom (Carrefour Menuiserie / Carrefour Bassong), Douala. Urgences et hospitalisation 24h/24, laboratoire d'analyses médicales, maternité, pédiatrie, médecine générale et prise en charge assurances.",
  keywords: [
    "Centre Médical le Samaritain",
    "clinique Logpom Douala",
    "urgences 24h/24 Douala",
    "laboratoire analyses médicales Logpom",
    "maternité pédiatrie Douala",
    "rendez-vous médecin Douala",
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
      <body className="min-h-screen bg-[#F8FAF9] text-[#0F241E] antialiased">
        {children}
      </body>
    </html>
  );
}
