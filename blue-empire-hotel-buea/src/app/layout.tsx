import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blue Empire Hotel | Boutique Resort, Pool & Rooftop Lounge — Molyko, Buea",
  description:
    "Book direct at Blue Empire Hotel behind Molyko Stadium, Buea, Cameroon. 40 air-conditioned rooms with private balconies & rainfall showers, outdoor swimming pool, spa, and Blue Empire Rooftop bar & grill.",
  keywords: [
    "Blue Empire Hotel",
    "Blue Empire Hotel Buea",
    "Molyko Hotel Cameroon",
    "Buea boutique hotel swimming pool",
    "Blue Empire Rooftop Buea",
    "Hotels behind Molyko Stadium",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..800;1,400..700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-sapphire font-body selection:bg-gold/25 selection:text-sapphire">
        {children}
      </body>
    </html>
  );
}
