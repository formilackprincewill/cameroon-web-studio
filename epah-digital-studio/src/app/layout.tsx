import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Epah Digital Studio — Prospectus Officiel 2026 | Ingénierie Logicielle & Solutions Web",
  description:
    "Prospectus officiel de Formilack Epah Princewill — Epah Digital Studio (Cameroun). Conception, développement et hébergement de plateformes web sur mesure pour cliniques, hôtels, entreprises et marques d'excellence à Douala, Buea, Kumba et Yaoundé.",
  keywords: [
    "Epah Digital Studio",
    "Formilack Epah Princewill",
    "Ingénierie Logicielle Cameroun",
    "Création site web Douala",
    "Développement web Cameroun",
    "Site internet clinique Douala",
    "Site web hôtel Cameroun",
  ],
  openGraph: {
    title: "Epah Digital Studio — Prospectus Officiel 2026",
    description:
      "Des plateformes web sur mesure pour les établissements d'excellence au Cameroun. Par Formilack Epah Princewill, Ingénieur Logiciel.",
    type: "website",
    locale: "fr_CM",
    alternateLocale: "en_CM",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-[#0B1320] antialiased selection:bg-[#B8924A]/20 selection:text-[#0B1320]">
        {children}
      </body>
    </html>
  );
}
