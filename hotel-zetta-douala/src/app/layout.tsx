import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hotel Zetta Douala | Hôtel Boutique Contemporain à Makepe, Douala",
  description:
    "Découvrez l'Hotel Zetta Douala à Makepe (près de Bonamoussadi). Chambres & Suites contemporaines, restaurant-lounge signature, énergie & Wi-Fi fibre 24/7, séminaires et réservation directe en ligne.",
  keywords: [
    "Hotel Zetta Douala",
    "Hôtel Makepe Douala",
    "Hôtel Bonamoussadi Douala",
    "Hôtel boutique Douala Cameroun",
    "Réservation hôtel Douala",
    "Suite Executive Douala",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F4] text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}
