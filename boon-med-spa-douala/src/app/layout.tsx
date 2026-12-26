import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BOON Med Spa | Esthétique Médicale & Sanctuaire Bien-Être — Bonapriso, Douala",
  description:
    "BOON Med Spa, Rue Tokoto à Bonapriso, Douala (4,4★). Soins visage médicaux HydraFacial, dermatologie esthétique, remodelage corporel et rituels spa d'exception. Réservez en ligne.",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#1F1C1A] selection:bg-[#C99A86]/30 selection:text-[#1F1C1A]">
        {children}
      </body>
    </html>
  );
}
