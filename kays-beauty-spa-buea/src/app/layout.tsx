import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kays Beauty Spa | Luxury Beauty & Wellness Sanctuary — Checkpoint Molyko, Buea",
  description:
    "Discover Buea's premier beauty spa & wellness lounge at Checkpoint Molyko. Book glow facials, aromatherapy massages, botanical pedicures, luxury hair styling, and bridal spa suites online.",
  keywords: [
    "Kays Beauty Spa",
    "Buea spa",
    "Checkpoint Molyko beauty salon",
    "luxury facials Buea",
    "massage Buea Cameroon",
    "bridal spa Buea",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FDF9F7] text-[#2E1A23] antialiased">
        {children}
      </body>
    </html>
  );
}
