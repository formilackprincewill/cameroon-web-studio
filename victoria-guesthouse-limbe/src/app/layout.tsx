import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victoria Guest House Hotel | Coastal Boutique Stay in Limbe, Cameroon",
  description:
    "Warm coastal boutique hospitality near Black & White Roundabout and Ambas Bay in Limbe, Cameroon. Book rooms & suites direct, enjoy 24/7 security, backup power, high-speed Wi-Fi, and easy access to Limbe Botanic Garden and volcanic beaches.",
  keywords: [
    "Victoria Guest House Hotel",
    "Limbe hotel",
    "Ambas Bay guest house",
    "Cameroon coastal hotel",
    "Limbe accommodation",
    "Black and White Roundabout Limbe",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF7F2] text-[#0F2537] antialiased selection:bg-[#C89246] selection:text-[#FAF7F2]">
        {children}
      </body>
    </html>
  );
}
