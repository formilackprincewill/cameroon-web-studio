import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kanton Hotel (K-Town Hotel) | Central Kumba Town, Cameroon",
  description:
    "Refined central business and family hotel in Kumba Town, South West Region, Cameroon. 90+ Google reviews, 24/7 power & gated security, restaurant & bar, and direct online room booking.",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9F7F3] text-[#1F2937] antialiased">
        {children}
      </body>
    </html>
  );
}
