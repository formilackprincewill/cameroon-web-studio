import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Circle Club Bastos | Rooftop Lounge, Grillades Afro-Fusion & Tables VIP à Yaoundé",
  description:
    "Rooftop panoramique au cœur du Quartier Bastos (derrière le Laboratoire Meka), Yaoundé. Grillades au feu de bois, cuisine afro-fusion, cocktails signature, cave à vins et tables VIP.",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0A0D14] text-[#F9F6F0] antialiased selection:bg-[#E5A93B]/30 selection:text-[#F9F6F0]">
        {children}
      </body>
    </html>
  );
}
