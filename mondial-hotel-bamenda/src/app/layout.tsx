import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mondial Hotel — Bamenda | Executive Hospitality at Veterinary Junction, Mankon",
  description:
    "Contemporary executive hotel at Veterinary Junction, Mankon, Bamenda, North West Region, Cameroon. Direct room bookings, conference halls, on-site restaurant, 24/7 security & backup power.",
  keywords: [
    "Mondial Hotel Bamenda",
    "Hotel in Mankon Bamenda",
    "Veterinary Junction Bamenda hotel",
    "Bamenda conference hotel",
    "North West Region Cameroon hotel",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-[#0F1D33] antialiased">
        {children}
      </body>
    </html>
  );
}
