import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kumba City Pharmacy | Trusted Dispensing Near HTTTC Baduma, Kumba",
  description:
    "Licensed community pharmacy near HTTTC Baduma, Kumba, South West Region, Cameroon. Genuine prescription refills, student health kits, maternal & pediatric care, and private pharmacist screening.",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9FBF9] text-[#111827] selection:bg-[#0F5132] selection:text-white">
        {children}
      </body>
    </html>
  );
}
