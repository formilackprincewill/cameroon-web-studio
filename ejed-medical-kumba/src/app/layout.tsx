import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Ejed Medical Foundation | Ejed Clinic & EHIMBS — Kumba, Cameroon (Est. 1976)",
  description:
    "Pioneering clinical care at Ejed Clinic and MINESUP-authorized HND programs at EHIMBS (Ejed Higher Institute of Management and Biomedical Sciences) on Buea Road, adjacent to FOKOU, Kumba, South West Region, Cameroon.",
  keywords: [
    "Ejed Medical Foundation",
    "Ejed Clinic Kumba",
    "EHIMBS Kumba",
    "Ejed Higher Institute of Management and Biomedical Sciences",
    "MINESUP HND Nursing Kumba",
    "Hospital Buea Road Kumba Cameroon",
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
          href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-[#0D2440] antialiased selection:bg-[#0E7C7B]/15 selection:text-[#0D2440]">
        {children}
      </body>
    </html>
  );
}
