import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ngassa Supermarket — Kumba Groceries, Fresh Bakery, Restaurant & Catering',
  description:
    'Shop Ngassa Supermarket on Sonac Street (Opposite Marcklords Hotel), Kumba. Online groceries, warm fresh bakery & pastries, hot restaurant meals, same-day Kumba delivery & budget-friendly event catering.',
  keywords: [
    'Ngassa Supermarket',
    'Kumba Supermarket',
    'Sonac Street Kumba',
    'Kumba Bakery',
    'Kumba Restaurant Delivery',
    'Event Catering Kumba',
    'South West Cameroon',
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F4] text-[#1C1B19] selection:bg-[#1B4332] selection:text-white">
        {children}
      </body>
    </html>
  );
}
