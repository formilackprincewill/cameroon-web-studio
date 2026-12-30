import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crystal Lounge Bastos | Bar Lounge VIP, Cocktails & Grillades — Yaoundé",
  description:
    "Découvrez Crystal Lounge Bastos au Carrefour Bastos, Yaoundé. Cocktails signature, grillades au charbon, salon chicha, DJ sets live et réservation de tables VIP en ligne.",
  keywords: [
    "Crystal Lounge Bastos",
    "Lounge Yaoundé",
    "Carrefour Bastos",
    "Bar VIP Yaoundé",
    "Cocktails Bastos",
    "Grillades Yaoundé",
    "Soirées VIP Cameroun",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#080B14] text-[#E2E8F0] antialiased selection:bg-[#D4AF37]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
