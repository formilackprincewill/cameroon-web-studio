import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Miky Auto — Buea's Trusted Car Dealership & Import Specialists",
  description:
    "Clean foreign-used & locally registered Toyota, Mercedes-Benz, Lexus & Honda vehicles in Buea, Cameroon. Transparent Douala Port customs clearance, instant showroom inspection booking, and custom import sourcing.",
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
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0C1118] antialiased selection:bg-[#DC2626] selection:text-white">
        {children}
      </body>
    </html>
  );
}
