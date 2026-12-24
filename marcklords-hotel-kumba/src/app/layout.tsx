import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcklords Hotel · Central Kumba Executive Hotel, Cabaret Lounge & Conference Hall",
  description:
    "Marcklords Hotel (Mark Lords Hotel) on Sonac Street, opposite Ngassa Supermarket, Central Kumba, Cameroon. Multi-story elevator access, AC rooms & royal suites, live-band Cabaret lounge, conference hall, restaurant, secure parking & shuttle.",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-alabaster text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
