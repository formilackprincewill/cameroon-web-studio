import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Elongo Gardens Hotel & Resort | The People's Social Haven · Kumba, Cameroon",
  description:
    "Kumba's premier landscaped hotel, resort & grand wedding sanctuary on Alaska Street. Year-round outdoor swimming pool, tennis courts, king garden suites, and 250+ guest banquet & seminar hall. Rated 4.1★ across 100+ Google reviews.",
  keywords: [
    "Elongo Gardens Hotel and Resort",
    "Kumba hotels Cameroon",
    "Alaska Street Kumba resort",
    "Kumba wedding venue",
    "Kumba swimming pool hotel",
    "South West Cameroon resort",
  ],
  openGraph: {
    title: "Elongo Gardens Hotel & Resort — The People's Social Haven",
    description:
      "Quiet landscaped oasis on Alaska Street, Kumba. Book king garden suites, year-round swimming pool & tennis retreats, or our 250+ guest grand wedding & seminar hall.",
    type: "website",
    locale: "en_CM",
    images: [
      {
        url: "/images/hero-resort.jpg",
        width: 1600,
        height: 900,
        alt: "Elongo Gardens Hotel & Resort twilight swimming pool and suites in Kumba, Cameroon",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#123524",
  width: "device-width",
  initialScale: 1,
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ivory text-charcoal antialiased selection:bg-gold selection:text-emerald">
        {children}
      </body>
    </html>
  );
}
