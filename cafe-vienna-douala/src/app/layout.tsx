import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Café Vienna Bonamoussadi | Boulangerie, Pâtisserie Viennoise, Brunch & Bistro à Douala",
  description:
    "Café Vienna Bonamoussadi, face au Lycée d'Akwa Nord à Douala. Viennoiseries artisanales, pâtisseries viennoises, petits-déjeuners, brunchs, cuisine bistro et cafés de spécialité.",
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
      <body className="min-h-screen bg-[#FDFBF7] text-[#2B1B14] antialiased">
        {children}
      </body>
    </html>
  );
}
