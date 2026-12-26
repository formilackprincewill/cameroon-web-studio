import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pharmacie Mount Zion | Licensed Pharmacy & Clinical Care in Molyko, Buea",
  description:
    "Led by Dr. Ottu Ayuk Samuel opposite Eta Palace Hotel, Molyko, Buea. Verified prescription refills, maternal & baby care, blood pressure & glucose screening, and private pharmacist consultations.",
  keywords: [
    "Pharmacie Mount Zion",
    "Pharmacy in Molyko Buea",
    "Dr. Ottu Ayuk Samuel",
    "Eta Palace Hotel Buea Pharmacy",
    "Prescription Refill Buea Cameroon",
    "Blood Pressure Screening Buea",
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
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#10B981]/20 selection:text-[#065F46]">
        {children}
      </body>
    </html>
  );
}
