import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Cabinet Dentaire Bouda Seidou | Dr Bouda Seidou — Akwa, Douala, Cameroun",
  description:
    "Soins dentaires d'excellence au cœur d'Akwa, Douala (Immeuble Neuilly II). Bilan & détartrage, blanchiment LED, soins conservateurs, prothèses céramiques, implantologie, orthodontie et urgences dentaires.",
  keywords: [
    "Cabinet Dentaire Bouda Seidou",
    "Dr Bouda Seidou",
    "Dentiste Akwa Douala",
    "Immeuble Neuilly II Douala",
    "Blanchiment dentaire Douala",
    "Implantologie Douala",
    "Urgence dentaire Douala",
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
      <body className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A] antialiased selection:bg-[#0D9488]/20 selection:text-[#0B1F3A]">
        {children}
      </body>
    </html>
  );
}
