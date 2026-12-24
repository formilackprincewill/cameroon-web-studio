import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cabinet Dentaire Dr Myriam Masso | Bonanjo, Douala — Chirurgie Dentaire & Odonto-Stomatologie",
  description:
    "Cabinet dentaire privé du Dr Myriam Masso au cœur de Bonanjo, Douala. Consultation odonto-stomatologique 15 000 FCFA, détartrage executive pause déjeuner 12h–14h, soins esthétiques, chirurgie douce et urgences.",
  keywords: [
    "Cabinet Dentaire Dr Myriam Masso",
    "Dentiste Bonanjo Douala",
    "Chirurgie Dentaire Douala",
    "Odonto-Stomatologie Cameroun",
    "Urgence Dentaire Bonanjo",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFBF9] text-[#151E28] antialiased selection:bg-[#115E67] selection:text-white">
        {children}
      </body>
    </html>
  );
}
