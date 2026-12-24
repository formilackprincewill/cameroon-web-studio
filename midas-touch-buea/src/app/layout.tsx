import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Midas Touch Optic Center | Precision Eye Care & Designer Eyewear — Molyko, Buea",
  description:
    "Bespoke eye examinations, ophthalmology consultations, blue-light computer glasses, designer prescription frames, and Transitions lenses on Malingo Street, Molyko, Buea, Cameroon.",
  keywords: [
    "Midas Touch Optic Center",
    "Optician Buea",
    "Eye Exam Molyko Buea",
    "Prescription Glasses Cameroon",
    "Blue Light Glasses Buea",
    "Transitions Lenses Buea",
    "Malingo Street Optic Center",
  ],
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFBFD] text-[#101D2C] antialiased">
        {children}
      </body>
    </html>
  );
}
