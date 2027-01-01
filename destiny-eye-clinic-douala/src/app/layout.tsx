import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Destiny Eye Clinic — Clinique des Yeux Logpom, Douala | Ophtalmologie & Optique Médicale",
  description:
    "Clinique ophtalmologique et centre d'optique médicale à Logpom, Douala (en face de Tradex Logpom, à côté du Centre Lobeké). Consultations ophtalmologiques, dépistage glaucome & cataracte, optométrie précise, lunetterie médicale et lentilles.",
  keywords: [
    "Destiny Eye Clinic",
    "Clinique des Yeux Logpom",
    "Ophtalmologue Douala",
    "Opticien Logpom",
    "Dépistage glaucome Douala",
    "Lunetterie médicale Douala",
    "Ophtalmologie pédiatrique Cameroun",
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
      <body className="min-h-screen bg-[#F9FAFB] text-[#0C1B33] selection:bg-[#0284C7]/15 selection:text-[#0C1B33]">
        {children}
      </body>
    </html>
  );
}
