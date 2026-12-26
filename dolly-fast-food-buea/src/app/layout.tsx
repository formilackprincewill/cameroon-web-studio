import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dolly Fast Food — Malingo Street, Molyko, Buea | Shawarma, Crispy Chicken & Delivery",
  description:
    "Buea's 4.5★ fast-food favorite on Malingo Street, Molyko. Order hot rotisserie shawarma, golden crispy chicken, smashed burgers, stone-baked pizza & chilled smoothies with rapid Molyko & UB campus delivery.",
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
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FFFBF5] text-[#1C1917] selection:bg-[#C81E1E] selection:text-white">
        {children}
      </body>
    </html>
  );
}
