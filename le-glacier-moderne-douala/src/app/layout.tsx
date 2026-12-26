import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Le Glacier Moderne (LGM) — Glacier Artisanal, Pâtisserie & Café à Douala",
  description:
    "Maison emblématique de glaces artisanales, pâtisserie française, crêperie et café à Douala : Akwa, Bonapriso et Bonamoussadi. Commandez vos gâteaux glacés ou réservez votre table en ligne.",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FDFBF7] text-[#2C1A12] antialiased">
        {children}
      </body>
    </html>
  );
}
