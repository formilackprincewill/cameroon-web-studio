import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Charvic Luxury Hotel | Kumba's Premier Luxury Hotel, Spa & Pool",
  description:
    "Experience refined hospitality on Buea Road (Opposite Mokube Street), Kumba, Cameroon. VIP suites, adult & kids outdoor pools, fitness center & spa, fine dining, and poolside wedding & conference venues.",
  keywords: [
    "Charvic Luxury Hotel",
    "Kumba hotel",
    "Buea Road Kumba",
    "luxury hotel South West Cameroon",
    "Kumba swimming pool hotel",
    "Kumba wedding venue",
    "Kumba conference hotel",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9F7F3] text-[#121417] selection:bg-[#C59A45]/25 selection:text-[#121417]">
        {children}
      </body>
    </html>
  );
}
