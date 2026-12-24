import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rising Star Academy | Bilingual Nursery, Primary & Vocational School — Kumba",
  description:
    "Rising Star Academy in Barombi-Kang, Buea Road, Kumba, Cameroon. Private bilingual nursery, primary, and vocational school blending Cameroonian and American curricula with computer labs, STEM sciences, and a safe campus playground.",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,400;0,700;0,900;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F5] text-[#102442] font-ui antialiased selection:bg-[#C99535]/25 selection:text-[#102442]">
        {children}
      </body>
    </html>
  );
}
