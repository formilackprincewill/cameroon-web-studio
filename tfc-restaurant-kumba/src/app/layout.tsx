import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TFC Restaurant & Bar Kosala | Crispy Chicken, Grills & Bar in Kumba",
  description:
    "Kosala's favorite restaurant & bar at Pa Mbunda Junction, Kumba. Crispy chicken buckets, charcoal-roasted tilapia, authentic Cameroonian dishes, ice-cold bar drinks, takeaway & table reservations.",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FFFDF7] text-[#18181B] antialiased selection:bg-[#F59E0B]/30 selection:text-[#18181B]">
        {children}
      </body>
    </html>
  );
}
