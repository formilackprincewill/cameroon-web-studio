import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Famous Restaurant & Lounge — Gastronomie & Cave à Vins | Bastos, Yaoundé",
  description:
    "Destination gastronomique de prestige à Bastos, Yaoundé. Cuisine internationale raffinée, cave à grands crus, cocktails signatures, terrasses extérieures et salons VIP.",
  keywords: [
    "The Famous Yaoundé",
    "Restaurant gastronomique Bastos",
    "Lounge Yaoundé",
    "Cave à vins Bastos",
    "Dîner diplomatique Yaoundé",
    "Réservation table Yaoundé",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,400&family=Playfair+Display:ital,wght@0,400..800;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0E0C0B] text-[#FAF7F2] antialiased">
        {children}
      </body>
    </html>
  );
}
