import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LA CENA Restaurant & Lounge | Evening Dining & Cocktails in Molyko, Buea",
  description:
    "Experience charcoal-braised Cameroonian grills, refined continental mains, artisanal cocktails, and VIP velvet lounge booths at LA CENA Restaurant & Lounge — near Total Energies, Molyko, Buea, Cameroon.",
  keywords: [
    "LA CENA Buea",
    "Molyko restaurant",
    "Buea cocktail lounge",
    "Cameroon fine dining",
    "braised fish Buea",
    "VIP lounge Molyko",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0D0A0B] text-[#FAF6F0] selection:bg-[#D4A359]/30 selection:text-[#FAF6F0]">
        {children}
      </body>
    </html>
  );
}
