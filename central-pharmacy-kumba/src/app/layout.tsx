import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Central Pharmacy Kumba | Licensed Community Pharmacy & BP 215 Dispensing",
  description:
    "Central Pharmacy Kumba (BP 215, Kumba, Meme Division, South West Region, Cameroon). Genuine licensed medicines, hypertension & blood pressure monitoring, online prescription refill pickup, and pharmacist consultations.",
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
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#F8FAFC] text-[#0F172A] selection:bg-[#0B4F6C]/15 selection:text-[#0B4F6C]">
        {children}
      </body>
    </html>
  );
}
