import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pharmacie Fiango | Licensed Community Pharmacy in Bai Bikom, Kumba",
  description:
    "Pharmacie Fiango at Bai Bikom, Fiango, Kumba, Cameroon. Genuine licensed medicines, fast prescription pickup, pharmacist consultations, blood pressure checks, and clinic/NGO supply.",
  keywords: [
    "Pharmacie Fiango",
    "Pharmacy Kumba",
    "Bai Bikom Fiango",
    "Cameroon Pharmacy",
    "Prescription Refill Kumba",
    "Blood Pressure Check Kumba",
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
      <body className="min-h-screen bg-[#F9FBF9] text-[#111827] selection:bg-[#0D4F4F]/15 selection:text-[#0D4F4F]">
        {children}
      </body>
    </html>
  );
}
