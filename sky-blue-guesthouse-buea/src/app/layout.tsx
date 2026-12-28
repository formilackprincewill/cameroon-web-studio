import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sky Blue Guest House | Serene Mountain Hospitality in Buea, Cameroon",
  description:
    "Quiet, family-friendly guesthouse and kitchenette residences at Bokwai Garage Junction, Buea. Enjoy cool Mount Cameroon breezes, optional spa wellness, and direct commission-free booking.",
  keywords: [
    "Sky Blue Guest House Buea",
    "Bokwai Garage Junction guesthouse",
    "Buea kitchenette apartments",
    "Mount Cameroon family hotel",
    "Buea long stay residence",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..800;1,400..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#38BDF8]/25 selection:text-[#1E40AF]">
        {children}
      </body>
    </html>
  );
}
