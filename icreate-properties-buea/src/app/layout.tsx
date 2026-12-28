import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "iCreate Properties & Car Rentals | Real Estate & Executive Fleet — Buea, Cameroon",
  description:
    "Buea's trusted real estate agency and executive car rental service on Molyko–Buea Town Road. Verified apartments, student housing near UB, titled land, offices, and 4x4 rentals.",
  keywords: [
    "iCreate Properties Buea",
    "Buea real estate agency",
    "apartments for rent in Molyko Buea",
    "University of Buea student housing",
    "car rentals Buea Cameroon",
    "titled land Buea",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8F7F4] text-[#0F172A] antialiased">
        {children}
      </body>
    </html>
  );
}
