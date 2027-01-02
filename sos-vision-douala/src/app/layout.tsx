import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOS Vision — Centre Optique & Médical | Bonamoussadi, Douala",
  description:
    "Centre Optique & Ophtalmologique SOS Vision au Carrefour du Marché Bonamoussadi, Douala. Examens de vue précis, lunettes de vue, verres progressifs, solaires UV400, lentilles de contact et prise en charge assurances.",
  keywords: [
    "SOS Vision",
    "opticien Bonamoussadi",
    "centre optique Douala",
    "examen de vue Douala",
    "lunettes de vue Cameroun",
    "verres progressifs",
    "lentilles de contact Douala",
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
      <body className="min-h-screen bg-[#F8FAFC] text-[#1E1B4B] antialiased selection:bg-[#2563EB]/15 selection:text-[#1E1B4B]">
        {children}
      </body>
    </html>
  );
}
