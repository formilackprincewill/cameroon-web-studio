import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Mega Gym Fitness Douala | Club Technogym, Boxe & 2 Hammams Marocains — B'ssadi Galleries",
  description:
    "Club de sport haut de gamme de 440+ m² sur 3 niveaux à B'ssadi Galleries, Bonamoussadi, Douala. Parc 100% Technogym, Zone Boxe, cours collectifs, nutrition & 2 Hammams Marocains aux huiles essentielles. Ouvert dès 05h30.",
  keywords: [
    "Mega Gym Fitness Douala",
    "Salle de sport Bonamoussadi",
    "B'ssadi Galleries Douala",
    "Technogym Douala",
    "Hammam Marocain Douala",
    "Club de fitness Cameroun",
    "Boxe Bonamoussadi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0B0C0E] text-[#F6F7F9] antialiased selection:bg-[#D4A44A]/30 selection:text-[#F6F7F9]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
