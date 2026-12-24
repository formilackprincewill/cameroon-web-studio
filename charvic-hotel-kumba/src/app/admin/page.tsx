import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Hotel Management Portal | Charvic Luxury Hotel, Kumba",
  description:
    "PIN-protected front-desk and management portal for Charvic Luxury Hotel reservations and concierge inquiries.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
