import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Green Light Enterprise | Real Estate, Rentals, Events & Sanitation — Kumba, Cameroon",
  description:
    "Green Light Enterprise at St. Anthony Business Center, Buea Road, Kumba. Trusted real estate brokerage, 4x4 SUV & furnished house rentals, full-service wedding & event management, and deep cleaning & laundry.",
  keywords: [
    "Green Light Enterprise",
    "Kumba real estate",
    "Buea Road Kumba",
    "St. Anthony Business Center Kumba",
    "car rental Kumba",
    "furnished house Kumba",
    "wedding planner Kumba",
    "cleaning laundry Kumba Cameroon",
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
      <body className="min-h-screen bg-[#F7F9F8] text-[#0F241D] antialiased">
        {children}
      </body>
    </html>
  );
}
