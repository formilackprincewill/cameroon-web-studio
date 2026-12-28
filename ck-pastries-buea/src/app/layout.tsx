import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "C$K Pastries | Boutique Bakery & Custom Cakes in Molyko, Buea",
  description:
    "Handcrafted birthday & wedding cakes, rose-berry cupcakes, golden beef meat pies, honey-nutmeg chin-chin & same-day UB/Molyko delivery in Buea, Cameroon.",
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
      <body className="min-h-screen bg-[#FFFDF9] text-[#3B1F1B] antialiased">
        {children}
      </body>
    </html>
  );
}
