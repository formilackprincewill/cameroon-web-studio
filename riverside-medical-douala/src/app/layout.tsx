import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Clinique Riverside Medical Center | Bonamoussadi, Douala — Urgences 24h/24 & Consultations",
  description:
    "Clinique privée de référence à Bonamoussadi (Quartier Mbanya, Douala). Médecine Générale & Interne, Urgences 24h/24, Laboratoire & Imagerie, Pédiatrie, Gynécologie, Cardiologie et prise en charge assurances.",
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
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0E7490]/15 selection:text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
