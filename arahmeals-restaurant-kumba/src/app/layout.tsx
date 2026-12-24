import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Arahmeals Restaurant · Authentic Manyu Cuisine & Delivery in Kumba, Cameroon",
  description:
    "Est. 2019 · Rated 4.8★. Order authentic Ejagham Tanchot Soup, Traditional Bayangi Eru, Born House Plantains, Ndolé Royale, charcoal grills & event catering from Bisec Junction, Buea Road, Kumba.",
  keywords: [
    "Arahmeals Restaurant",
    "Kumba restaurant",
    "Manyu cuisine Cameroon",
    "Bayangi Eru Kumba",
    "Tanchot Soup Kumba",
    "Born House Plantains",
    "food delivery Kumba",
    "event catering Kumba",
    "Bisec Junction Buea Road",
  ],
  openGraph: {
    title: "Arahmeals Restaurant — Authentic Manyu Cuisine in Kumba",
    description:
      "Simmered fresh at Bisec Junction, Buea Road, Kumba. Order 2,000 FCFA Manyu signatures online for doorstep delivery or pickup.",
    type: "website",
    locale: "en_CM",
    siteName: "Arahmeals Restaurant",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-cocoa antialiased">
        {children}
      </body>
    </html>
  );
}
