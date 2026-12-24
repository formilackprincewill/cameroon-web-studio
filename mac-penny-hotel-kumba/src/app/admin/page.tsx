import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";
import { HOTEL_INFO } from "@/lib/rooms";

export const metadata: Metadata = {
  title: `Front Desk Portal — ${HOTEL_INFO.name}`,
  description:
    "PIN-protected reservation and inquiry management dashboard for Mac Penny Hotel, Kumba.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminPortal />;
}
