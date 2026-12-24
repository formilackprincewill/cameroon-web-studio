import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Capitol Hotel Residence | Clerks Quarters, Buea, Cameroon",
  description:
    "Quiet executive hospitality on Survey School Street, Clerks Quarters, Buea. Modern AC rooms from 35,000 XAF/night, Authentic Cameroonian Kitchen, Mountain BBQs, Banquet & Conference Hall, Gym, and 24/7 power & water.",
  keywords: [
    "Capitol Hotel Residence Buea",
    "Clerks Quarters hotel Buea",
    "Buea hotel rooms",
    "Cameroonian kitchen Buea",
    "Banquet hall Buea",
    "Mount Fako hotel",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..800;1,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-mahogany antialiased selection:bg-gold/25 selection:text-mahogany">
        {children}
      </body>
    </html>
  );
}
