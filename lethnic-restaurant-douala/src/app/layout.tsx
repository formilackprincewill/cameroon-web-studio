import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "L'Ethnic Restaurant | Cuisine Pan-Africaine & Sunday Brunch — Bonapriso, Douala",
  description:
    "L'Ethnic Restaurant à Bonapriso, Douala (4.3 ★). Cuisine camerounaise et pan-africaine chic, Sunday Brunch (15 000 XAF), Ndolé Royal, Poulet DG, Thieb, Attiéké et événements privés. Ouvert 7j/7 de 12h00 à 23h30.",
  keywords: [
    "L'Ethnic Restaurant Douala",
    "Restaurant Bonapriso",
    "Sunday Brunch Douala",
    "Cuisine Camerounaise Bonapriso",
    "Ndolé Royal Douala",
    "Poulet DG Douala",
    "Restaurant Pan-Africain Cameroun",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F1] text-[#181311] antialiased selection:bg-[#C27238]/20 selection:text-[#181311]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
