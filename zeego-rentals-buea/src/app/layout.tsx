import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "ZeeGo Transport & Rentals | Car Rentals & Douala Airport Transfers in Buea",
  description:
    "Reliable car rentals, executive 4x4 Prado SUVs, chauffeur service, Buea–Douala Airport (DLA) transfers, and Limbe/Kumba intercity charters from Mayor Street, Molyko, Buea.",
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
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#059669] selection:text-white">
        {children}
      </body>
    </html>
  );
}
