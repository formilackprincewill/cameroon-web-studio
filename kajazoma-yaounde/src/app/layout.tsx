import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kajazoma Art Gallery & Restaurant · Bastos, Yaoundé",
  description:
    "Espace concept emblématique de Bastos à Yaoundé : Galerie d'Art Contemporain Africain, Restaurant Afro-Fusion & Cuisine du Monde, Terrasse Lounge et Soirées Culturelles.",
  keywords: [
    "Kajazoma",
    "Galerie d'art Yaoundé",
    "Restaurant Bastos Yaoundé",
    "Cuisine Afro-Fusion Cameroun",
    "Art contemporain africain",
    "Vernissage Yaoundé",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F2] text-[#171513] antialiased">
        {children}
      </body>
    </html>
  );
}
