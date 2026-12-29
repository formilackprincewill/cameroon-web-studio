import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hillcrest Group Clinic | Private Multidisciplinary Medical Care in Limbe, Cameroon",
  description:
    "Hillcrest Group Clinic in Limbe, Fako Division, South West Region, Cameroon. 24/7 urgent care, general & specialist consultations, automated clinical laboratory, maternity & pediatrics, and corporate health checks.",
  keywords: [
    "Hillcrest Group Clinic",
    "Limbe clinic",
    "private hospital Limbe",
    "South West Cameroon medical clinic",
    "24/7 urgent care Limbe",
    "laboratory diagnostics Limbe",
    "maternity clinic Limbe",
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
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0B4F6C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
