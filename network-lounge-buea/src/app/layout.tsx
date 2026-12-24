import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Network Restaurant & Lounge | Charcoal Grill, Cocktails & VIP Lounge — Molyko, Buea",
  description:
    "Rated 4.6★ on Chief Street, Opposite NFC Bank, Molyko, Buea. Order charcoal-grilled whole fish, mixed grill feasts & handcrafted cocktails for takeout or Molyko delivery, or reserve a VIP air-conditioned lounge table.",
  keywords: [
    "Network Restaurant & Lounge",
    "Molyko Buea restaurant",
    "Charcoal grill Buea",
    "VIP Lounge Buea",
    "Chief Street Molyko",
    "Cameroon cocktail bar",
  ],
  openGraph: {
    title: "Network Restaurant & Lounge — Molyko, Buea",
    description:
      "Upscale Charcoal Grill, Cocktail Bar & Chic Air-Conditioned Lounge on Chief Street, Opposite NFC Bank, Molyko, Buea.",
    type: "website",
    locale: "en_CM",
  },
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
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#110F0E] text-[#F7F2EA] antialiased selection:bg-[#D68838]/30 selection:text-[#F7F2EA]">
        {children}
      </body>
    </html>
  );
}
