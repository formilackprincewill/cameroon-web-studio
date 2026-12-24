import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Banaah Beauty Lounge | Modern Hair, Nails, Skin & Grooming in Molyko, Buea",
  description:
    "Banaah Beauty Lounge — Opposite Eta Palace Hotel, Main Road, Molyko, Buea, Cameroon. Luxury knotless braids, acrylic & gel nails, glow facials, spa pedicures, and unisex executive haircuts. Open Tue–Sun till 9:00 PM.",
  keywords: [
    "Banaah Beauty Lounge",
    "Beauty Salon Molyko Buea",
    "Knotless Braids Buea",
    "Nail Salon Buea Cameroon",
    "Facial Spa Molyko",
    "Unisex Haircut Buea",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF6F2] text-[#1E1716] antialiased">
        {children}
      </body>
    </html>
  );
}
