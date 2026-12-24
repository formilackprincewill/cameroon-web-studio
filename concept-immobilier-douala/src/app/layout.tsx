import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Concept Immobilier & Design — Agence Agréée MINHDU | Bonapriso, Douala',
  description:
    'Immobilier haut standing, gestion locative diaspora, promotion immobilière et architecture intérieure sur mesure à Bonapriso, Bonanjo & Akwa, Douala, Cameroun.',
  keywords: [
    'Concept Immobilier & Design',
    'Immobilier Bonapriso Douala',
    'Agence agréée MINHDU Douala',
    'Gestion locative Cameroun Diaspora',
    'Architecture intérieure Douala',
    'Location duplex Bonapriso',
    'Villa luxe Douala',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9F8F5] text-[#141413] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
