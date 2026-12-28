import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kumba Foods & Services Ltd | Cameroonian Agro-Food Supply & Provisions",
  description:
    "Trusted Cameroonian agro-food supply in Kumba, South West Region. Wholesale & retail provisions, sand-free crayfish, first-press red palm oil, diaspora family food hampers, and Kumba, Buea & Douala delivery.",
  keywords: [
    "Kumba Foods",
    "Cameroon agro-food supply",
    "Kumba provisions",
    "Cameroon crayfish",
    "red palm oil Kumba",
    "diaspora family food packages Cameroon",
    "Buea Douala food delivery",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F3] text-[#1C1917] selection:bg-[#D97706]/20 selection:text-[#1B4332]">
        {children}
      </body>
    </html>
  );
}
