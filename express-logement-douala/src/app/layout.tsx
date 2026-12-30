import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Express Logement Cameroun | Appartements & Studios Meublés Haut Standing à Douala",
  description:
    "Résidences meublées clé en main à Bali (Rue Prince Bell), Bonapriso et Akwa, Douala. Sécurité 24/7, groupe électrogène, Wi-Fi fibre, cuisines équipées et navette aéroport pour cadres, entreprises et diaspora.",
  keywords: [
    "appartement meublé Douala",
    "studio meublé Bali Rue Prince Bell",
    "location meublée Bonapriso",
    "appartement standing Akwa",
    "Express Logement Cameroun",
    "séjour diaspora Douala",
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
      <body className="bg-[#FAF9F6] text-[#0F172A] antialiased">
        {children}
      </body>
    </html>
  );
}
