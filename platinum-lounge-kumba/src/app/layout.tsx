import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Platinum Snack Bar & VIP Lounge | Sata / Tavern Street, Kumba",
  description:
    "Kumba's premier late-night luxury destination on Sata / Tavern Street. Reserve velvet VIP booths, order bottle service with sparklers, and enjoy live-fire charcoal grills & signature cocktails.",
  keywords: [
    "Platinum Snack Bar",
    "VIP Lounge Kumba",
    "Tavern Street Kumba",
    "Sata Street Kumba",
    "Nightlife Kumba Cameroon",
    "Charcoal Grill Kumba",
    "Bottle Service Kumba",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#090B10] text-[#E2E8F0] antialiased selection:bg-[#EAB308] selection:text-[#090B10]">
        {children}
      </body>
    </html>
  );
}
