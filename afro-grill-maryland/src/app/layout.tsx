import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afro Grill — Authentic Cameroonian Cuisine & Event Catering | Laurel, MD",
  description:
    "Laurel & DMV's premier Cameroonian charcoal grill and full-service event caterer. Charcoal-grilled tilapia, beef suya, Ndolé, Eru, Poulet DG, and wedding & corporate catering across Maryland, DC & Virginia.",
  keywords: [
    "Afro Grill Laurel MD",
    "Cameroonian restaurant Maryland",
    "Charcoal grilled tilapia DMV",
    "Cameroonian catering Maryland DC Virginia",
    "Ndole Laurel MD",
    "Beef Suya Maryland",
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
      <body className="min-h-screen bg-[#FAF7F2] text-[#1F1814] antialiased">
        {children}
      </body>
    </html>
  );
}
