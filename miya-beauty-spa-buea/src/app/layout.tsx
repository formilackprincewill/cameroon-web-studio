import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Miya Beauty Salon & Spa | Luxury Day Spa & Salon in Molyko, Buea",
  description:
    "Upscale beauty salon and wellness day spa on Main Street, Opposite NFC Bank (same building as Ham's Lounge), Molyko, Buea, Cameroon. Book facials, massages, full-body spa packages, nails, and hair care online.",
  keywords: [
    "Miya Beauty Salon and Spa",
    "Buea spa",
    "Molyko beauty salon",
    "massage Buea Cameroon",
    "facial treatment Molyko",
    "manicure pedicure Buea",
    "day spa Cameroon",
  ],
  openGraph: {
    title: "Miya Beauty Salon & Spa — Molyko, Buea",
    description:
      "Refined skincare, soothing massages, full-body spa rituals, manicure & pedicure lounge, and bespoke hair care in the heart of Molyko, Buea.",
    type: "website",
    locale: "en_CM",
    siteName: "Miya Beauty Salon & Spa",
    images: [
      {
        url: "/images/hero-spa.jpg",
        width: 1600,
        height: 900,
        alt: "Miya Beauty Salon & Spa serene treatment suite in Molyko, Buea",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F2] text-[#1F1916] antialiased selection:bg-[#A97452] selection:text-[#FAF7F2]">
        {children}
      </body>
    </html>
  );
}
