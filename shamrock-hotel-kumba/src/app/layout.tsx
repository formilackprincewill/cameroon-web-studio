import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shamrock Hotel Kumba | Serene Boutique Hospitality in Cameroon",
  description:
    "Discover Shamrock Hotel in Kumba, Meme Division, South West Region, Cameroon. Air-conditioned rooms & suites, 24/7 power & security, emerald restaurant & lounge bar, and instant online room booking.",
  keywords: [
    "Shamrock Hotel Kumba",
    "Hotel in Kumba Cameroon",
    "Boutique Hotel South West Region",
    "Kumba Accommodation",
    "Meme Division Hotel",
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
      <body className="bg-ivory text-charcoal antialiased">{children}</body>
    </html>
  );
}
