import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chill and Grill Douala | Grillades au Feu de Bois, Poissons Braisés & Lounge à Bonamoussadi",
  description:
    "Découvrez Chill and Grill Douala à Bonamoussadi : poissons braisés au charbon, grillades au feu de bois, burgers fumés, cocktails glacés et terrasse afterwork. Réservez votre table ou commandez en ligne.",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#111111] text-[#FAF9F6] selection:bg-[#EA580C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
