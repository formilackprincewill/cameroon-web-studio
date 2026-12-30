import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Cabinet Dentaire La Référence Plus | Bastos, Yaoundé — Implantologie, Esthétique & Soins Dentaires",
  description:
    "Cabinet dentaire d'excellence au cœur du quartier diplomatique de Bastos (Carrefour Hôtel Azur, à côté de l'Ambassade de Chine, Yaoundé). Stérilisation hospitalière, implantologie, blanchiment médical, orthodontie et prise de rendez-vous en ligne 24h/24.",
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
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFBFD] text-[#0C2340] antialiased">
        {children}
      </body>
    </html>
  );
}
