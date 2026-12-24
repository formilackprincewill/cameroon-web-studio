import type { Metadata } from "next";
import "./globals.css";
import { HOTEL_INFO } from "@/lib/rooms";

export const metadata: Metadata = {
  title: `${HOTEL_INFO.name} — Kumba, Cameroon | Classic Comfort & 24/7 Power`,
  description:
    "Stay at Mac Penny Hotel, opposite Buea Road Park in Kumba, South West Region, Cameroon. Air-conditioned rooms & suites from 15,000 XAF/night with 24/7 backup generator power, high-speed Wi-Fi, satellite TV & 24-hour reception.",
  keywords: [
    "Mac Penny Hotel Kumba",
    "Hotels in Kumba Cameroon",
    "Buea Road Park Hotel Kumba",
    "Affordable hotel Kumba 24/7 power",
    "South West Cameroon accommodation",
  ],
  openGraph: {
    title: `${HOTEL_INFO.name} — Classic Hospitality in the Heart of Kumba`,
    description:
      "Rooms & suites from 15,000 XAF/night directly opposite Buea Road Park. Continuous 24/7 generator electricity, crisp AC, Wi-Fi & warm service.",
    type: "website",
    locale: "en_CM",
    images: [
      {
        url: "/images/hero-hotel.jpg",
        width: 1600,
        height: 900,
        alt: "Mac Penny Hotel lobby in Kumba, Cameroon",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-alabaster text-obsidian antialiased selection:bg-gold selection:text-alabaster">
        {children}
      </body>
    </html>
  );
}
