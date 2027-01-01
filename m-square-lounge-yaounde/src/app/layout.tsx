import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M Square Lounge | Piano-Bar, Billard & Grillades VIP — Bastos, Yaoundé",
  description:
    "Découvrez M Square Lounge sur l'Avenue Rosa Park à Bastos, Yaoundé. Piano-bar live, billard, grillades au feu de bois, cocktails signature et tables VIP.",
  keywords: [
    "M Square Lounge",
    "Bastos Yaoundé",
    "Piano-Bar Yaoundé",
    "Lounge VIP Cameroun",
    "Grillades Bastos",
    "Billard Yaoundé",
    "Avenue Rosa Park",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0B0D12] text-[#F8F5EE] selection:bg-[#D4AF37]/30 selection:text-[#F8F5EE]">
        {children}
      </body>
    </html>
  );
}
