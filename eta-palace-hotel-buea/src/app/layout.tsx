import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Eta Palace Hotel (EPH) Buea — 3-Star Business Hotel & 250-Seat Conference Center",
  description:
    "Official reservations & 250-seat conference/wedding hall booking for Eta Palace Hotel (EPH), located ~250m from Mile 17 Motor Park on N8 Main Road, Molyko, Buea, Cameroon. Bilingual EN/FR staff, standby generator, AC rooms 15,000–85,000 XAF.",
  keywords: [
    "Eta Palace Hotel Buea",
    "EPH Buea",
    "Hotels near Mile 17 Buea",
    "Molyko Buea Hotel",
    "Conference Hall Buea 250 seats",
    "Wedding Banquet Hall Buea",
    "Cameroon Business Hotel",
  ],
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
      <body className="min-h-screen bg-[#F8F6F2] text-[#1D1417] antialiased selection:bg-[#B68938]/25 selection:text-[#1D1417]">
        {children}
      </body>
    </html>
  );
}
