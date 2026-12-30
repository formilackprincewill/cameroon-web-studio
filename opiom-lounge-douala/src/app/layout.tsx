import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opiom Lounge Bonamoussadi — Carrés VIP, Cocktails Signatures & Grillades à Douala",
  description:
    "Découvrez Opiom Lounge au Carrefour Ancien JC, Bonamoussadi (Douala). Carrés VIP velours, cocktails signatures, service bouteilles prestige, grillades au charbon et soirées DJ.",
  keywords: [
    "Opiom Lounge",
    "Bonamoussadi",
    "Douala",
    "Carrefour Ancien JC",
    "Lounge Douala",
    "Carré VIP Douala",
    "Cocktails Bonamoussadi",
    "Grillades Douala",
    "Afterwork Douala",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#09090D] text-[#FAF9F6] font-sans antialiased selection:bg-[#EAB308] selection:text-[#09090D]">
        {children}
      </body>
    </html>
  );
}
