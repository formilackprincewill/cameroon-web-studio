import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garden Park Restaurant | Al Fresco Dining & Events in Kumba Town",
  description:
    "Beside the Post Office, Kumba Town, Cameroon. Open daily 6:00 AM – 11:00 PM for breakfast, Cameroonian Jollof & open-flame grill, lantern-lit al fresco dining, and private garden catering.",
  keywords: [
    "Garden Park Restaurant",
    "Kumba Town restaurant",
    "Al fresco dining Kumba",
    "Cameroonian Jollof Rice Kumba",
    "Garden catering South West Cameroon",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F3] text-[#1D1B18] antialiased">
        {children}
      </body>
    </html>
  );
}
