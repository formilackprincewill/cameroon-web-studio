import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Résidence Tiffany · Appartements Meublés Haut Standing — Makepe, Douala",
  description:
    "Résidence meublée haut standing à Makepe Centre (Face Tradex Rhône-Poulenc), Douala, Cameroun. Chambres, studios et appartements 1 & 2 chambres climatisés avec groupe électrogène 24/7, forage, Canal+, Wi-Fi et accueil diaspora France & Cameroun.",
  keywords: [
    "Résidence Tiffany Douala",
    "Appartement meublé Makepe Douala",
    "Studio meublé haut standing Douala",
    "Location meublée diaspora Cameroun",
    "Résidence Makepe Tradex Rhône-Poulenc",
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
      <body className="bg-[#F9F8F6] text-[#141414] antialiased">
        {children}
      </body>
    </html>
  );
}
