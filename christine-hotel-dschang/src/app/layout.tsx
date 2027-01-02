import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christine Hôtel — Dschang | Refuge des Hauts-Plateaux à Foto-Fialah",
  description:
    "Séjournez à Christine Hôtel — Dschang, quartier Foto-Fialah, proche du Centre Climatique et de l'Université de Dschang. Chambres & Suites de charme, restaurant convivial, réservation directe et accueil 24h/24.",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9F8F5] text-[#14213D] selection:bg-[#C59B5F]/30 selection:text-[#14213D]">
        {children}
      </body>
    </html>
  );
}
