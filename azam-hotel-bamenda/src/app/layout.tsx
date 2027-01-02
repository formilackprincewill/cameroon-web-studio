import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azam Hotel — Bamenda | Grassfields Heritage Hospitality",
  description:
    "Book direct at Azam Hotel in Bamenda (Hospital Roundabout / Ghana Street), North West Region, Cameroon. 24/7 security & backup power, restaurant & bar, executive suites, and NGO conference hosting.",
  keywords: [
    "Azam Hotel Bamenda",
    "Bamenda hotel",
    "Ghana Street Bamenda",
    "Hospital Roundabout Bamenda",
    "North West Region Cameroon hotel",
    "NGO accommodation Bamenda",
    "Conference hotel Bamenda",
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ivory text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
