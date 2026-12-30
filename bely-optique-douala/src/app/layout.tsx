import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bely Optique Médicale (BOM) — Boutique Optique & Optométrie à Bonamoussadi, Douala",
  description:
    "Bely Optique Médicale (BOM) à Bonamoussadi, Douala : examens de la vue de précision, verres anti-reflet, anti-lumière bleue, progressifs, photochromiques, montures optiques & solaires, et prise en charge mutuelles et assurances.",
  keywords: [
    "Bely Optique Médicale",
    "BOM Douala",
    "opticien Bonamoussadi",
    "examen de la vue Douala",
    "lunettes anti-lumière bleue Cameroun",
    "verres progressifs Douala",
    "optique médicale Cameroun",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-porcelain text-obsidian antialiased">
        {children}
      </body>
    </html>
  );
}
