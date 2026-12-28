import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Level Rental Cars — Location de Voitures de Luxe & Chauffeur VIP à Douala",
  description:
    "Level Rental Cars à Carrefour Maçon, Bonamoussadi, Douala. Berlines Mercedes & BMW, SUV 4x4 Prado & Range Rover, transferts Aéroport International de Douala (DLA), délégations et mariages de prestige.",
  keywords: [
    "Level Rental Cars Douala",
    "location voiture luxe Bonamoussadi",
    "chauffeur VIP Douala",
    "transfert aéroport Douala DLA",
    "location Prado Range Rover Douala",
    "cortège mariage Douala",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0A0D14] text-[#E5E7EB] selection:bg-[#D4AF37]/30 selection:text-[#E8C96D]">
        {children}
      </body>
    </html>
  );
}
