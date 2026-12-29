import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Saint James Hôtel Bonamoussadi — Boutique Hôtel Rue de la Joie, Douala",
  description:
    "Découvrez le Saint James Hôtel Bonamoussadi sur la Rue de la Joie à Douala. Chambres et suites raffinées, Lounge Bar, électricité 24h/24, fibre optique et réservation directe sans commission.",
  keywords: [
    "Saint James Hôtel Bonamoussadi",
    "Hôtel Douala",
    "Rue de la Joie Bonamoussadi",
    "Boutique Hôtel Cameroun",
    "Réservation directe hôtel Douala",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ivory text-royal antialiased selection:bg-gold selection:text-royal">
        {children}
      </body>
    </html>
  );
}
