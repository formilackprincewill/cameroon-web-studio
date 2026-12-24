import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Rovie Estates — Rovie Estate Apart Hotel | Serviced Apartments in Molyko, Buea",
  description:
    "Rated 4.3★ on Google Maps. Modern, fully equipped serviced apartments in quiet Molyko, Buea behind Molyko Police Station with Mount Cameroon views, full kitchens, rooftop terrace & bar, pool, fitness gym, spa packages, and direct rates (10%–20% off extended stays).",
  keywords: [
    "Rovie Estates",
    "Rovie Estate Apart Hotel",
    "Buea serviced apartments",
    "Molyko apart hotel",
    "Mount Cameroon view apartments",
    "Diaspora accommodation Buea",
    "NGO apartments Buea Cameroon",
    "5050 Rovie Street Buea",
  ],
  openGraph: {
    title: "Rovie Estates — Rovie Estate Apart Hotel · Molyko, Buea",
    description:
      "Home-away-from-home serviced residences beneath Mount Cameroon. Full kitchens, in-unit washers, rooftop bar, pool, gym & direct extended-stay savings.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    images: [
      {
        url: "/images/hero-apartments.jpg",
        width: 1200,
        height: 675,
        alt: "Rovie Estates Serviced Apartments in Molyko, Buea",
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
    <html lang="en">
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
      <body className="min-h-screen bg-ivory text-charcoal antialiased selection:bg-emerald-mt selection:text-ivory">
        {children}
      </body>
    </html>
  );
}
