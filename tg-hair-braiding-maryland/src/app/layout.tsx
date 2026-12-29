import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TG Hair Braiding | Silver Spring, MD — Knotless, Boho & Protective Braids",
  description:
    "Downtown Silver Spring's precision braiding studio at 8313 Fenton Street, Door B, Suite #4. Book knotless box braids, bohemian human-hair braids, Fulani styles, twists & hair-included packages online.",
  keywords: [
    "TG Hair Braiding",
    "Hair Braiding Silver Spring MD",
    "Knotless Braids Silver Spring",
    "Bohemian Braids Maryland",
    "Fenton Street Hair Braiding",
    "Fulani Braids DMV",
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F7] text-[#1F1523] antialiased">
        {children}
      </body>
    </html>
  );
}
