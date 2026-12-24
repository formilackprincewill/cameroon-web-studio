import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Owner & Reception Portal | Miya Beauty Salon & Spa",
  description:
    "Staff and management portal for Miya Beauty Salon & Spa in Molyko, Buea.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
