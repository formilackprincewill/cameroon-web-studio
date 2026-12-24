import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "St. Pius Dental Clinic | Molyko, Buea — Modern Dental & Oral Healthcare",
  description:
    "St. Pius Dental Clinic on Mayor's Street, Molyko, Buea (affiliated with St. Pius International Community Reference Health Care Complex). Transparent XAF dental consultations, scaling, fillings, gentle extractions, whitening, and family care.",
  keywords: [
    "St. Pius Dental Clinic",
    "Dentist in Buea",
    "Molyko Dental Clinic",
    "St. Pius Hospital Buea",
    "Dental Scaling Buea",
    "Teeth Whitening Cameroon",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0E2439] antialiased">
        {children}
      </body>
    </html>
  );
}
