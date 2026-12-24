import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Polyclinique du Rond-Point Maetur | Urgences 24h/24 & Spécialités — Bonamoussadi, Douala",
  description:
    "Polyclinique pluridisciplinaire ouverte 24h/24 et 7j/7 au Rond-Point Maetur (Place Saint-Élie), Bonamoussadi, Douala. 12 départements médicaux, maternité, imagerie, laboratoire 24/7 et 8 assurances santé agréées.",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0B2545] antialiased selection:bg-[#0E7C7B]/20 selection:text-[#0B2545]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
