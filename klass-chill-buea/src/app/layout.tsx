import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klass Chill — Grill, Cocktail Bar, VR & Karaoke Lounge | Molyko, Buea",
  description:
    "Rated 4.7★ on Malingo Street, Molyko, Buea. Charcoal-grilled chicken & fish, traditional Ndolé, signature cocktails, VR gaming, Giant Jenga, and weekend karaoke nights.",
  keywords: [
    "Klass Chill Buea",
    "Malingo Street Molyko",
    "Buea karaoke lounge",
    "Buea grill and cocktail bar",
    "VR lounge Buea Cameroon",
    "Ndolé and grilled fish Molyko",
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
      <body className="bg-[#101914] text-[#F6F3EC] antialiased selection:bg-[#D9933C]/30 selection:text-[#F6F3EC]">
        {children}
      </body>
    </html>
  );
}
