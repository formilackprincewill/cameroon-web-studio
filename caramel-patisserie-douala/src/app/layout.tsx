import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caramel Artisan Pâtissier | Haute Pâtisserie & Traiteur · Bonapriso, Douala",
  description:
    "Caramel Artisan Pâtissier à Bonapriso, Douala (Rue Batibois). Coffrets d'éclairs & macarons, gâteaux d'anniversaire et pièces montées sur-mesure, service traiteur haut de gamme. Ouvert tous les jours 07h00 – 19h00.",
  keywords: [
    "Caramel Artisan Pâtissier",
    "Pâtisserie Bonapriso Douala",
    "Gâteau sur-mesure Douala",
    "Traiteur Douala",
    "Macarons Éclairs Douala",
    "Wedding Cake Douala Cameroun",
  ],
  openGraph: {
    title: "Caramel Artisan Pâtissier — Bonapriso, Douala",
    description:
      "Haute pâtisserie française, gâteaux sur-mesure & service traiteur à Rue Batibois, Bonapriso, Douala.",
    type: "website",
    locale: "fr_CM",
    images: [
      {
        url: "/images/hero-patisserie.jpg",
        width: 1408,
        height: 768,
        alt: "Vitrine Caramel Artisan Pâtissier à Bonapriso, Douala",
      },
    ],
  },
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FCF9F4] text-[#231712] font-body antialiased">
        {children}
      </body>
    </html>
  );
}
