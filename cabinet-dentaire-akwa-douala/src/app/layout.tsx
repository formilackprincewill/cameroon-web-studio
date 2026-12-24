import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cabinet Dentaire d'Akwa — Dr Tatiana Tayou | Dentiste Famille & Pédiatrie à Douala",
  description:
    "Cabinet Dentaire d'Akwa (Dr Tatiana Tayou) au 62 Rue Boué de Lapeyrère (derrière Drugstore), Akwa, Douala. Soins dentaires familiaux, dentisterie pédiatrique douce, détartrage, orthodontie & urgences. Note patients 4.7 ★.",
  keywords: [
    "Cabinet Dentaire Akwa",
    "Dr Tatiana Tayou",
    "Dentiste Douala",
    "Dentisterie Pédiatrique Douala",
    "Urgence Dentaire Akwa",
    "Clinique Dentaire Cameroun",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFBFC] text-[#13222E] antialiased selection:bg-[#0E6B6B]/15 selection:text-[#13222E]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
