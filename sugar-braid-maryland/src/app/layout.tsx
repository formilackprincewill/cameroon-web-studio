import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sugar Braid | Luxury Hair Braiding Studio — Silver Spring & Bowie, MD",
  description:
    "DMV's premier 2-location African hair braiding sanctuary in Silver Spring & Bowie, Maryland. Specializing in tension-free knotless braids, boho braids, stitch braids, twists & loc styling.",
  keywords: [
    "Sugar Braid",
    "Silver Spring hair braiding",
    "Bowie MD braiding salon",
    "knotless braids Maryland",
    "boho braids DMV",
    "luxury African hair braiding Maryland",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FDFBF8] text-[#241618] antialiased">
        {children}
      </body>
    </html>
  );
}
