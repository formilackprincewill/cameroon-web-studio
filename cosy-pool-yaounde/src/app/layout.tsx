import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cosy Pool Restaurant & Lounge — Villa Piscine & Gastronomie à Bastos, Yaoundé",
  description:
    "Échappée intime au bord de la piscine à Bastos, Yaoundé. Brunchs ensoleillés, tapas frais, grillades du marché, cocktails signature au coucher du soleil, dîners aux chandelles et privatisations.",
  keywords: [
    "Cosy Pool Yaoundé",
    "restaurant piscine Bastos",
    "lounge Yaoundé",
    "brunch Bastos Yaoundé",
    "privatisation piscine Yaoundé",
    "dîner romantique Yaoundé",
  ],
  openGraph: {
    title: "Cosy Pool Restaurant & Lounge — Bastos, Yaoundé",
    description:
      "Villa privée avec piscine extérieure à Bastos : brunchs, sunset cocktails, grillades et dîners aux chandelles.",
    locale: "fr_CM",
    type: "website",
  },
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-[#0F172A] antialiased">
        {children}
      </body>
    </html>
  );
}
