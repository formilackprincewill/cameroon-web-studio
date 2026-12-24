import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Reine Blanche Officiel (Akwa, Douala) — Institut de Beauté, Day Spa, Académie & Cosmétiques",
  description:
    "Institut de Beauté, Day Spa, Académie de Formation Esthétique et Boutique Cosmétiques sur l'Avenue King Akwa, face Le Glacier Moderne, Douala. Soins dès 3 000 XAF, parking sécurisé, adultes & enfants bienvenus.",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FCF9F5] text-[#1D1514] antialiased">
        {children}
      </body>
    </html>
  );
}
