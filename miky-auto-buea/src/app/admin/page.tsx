import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal — Miky Auto Buea",
  description:
    "Manage Miky Auto vehicle inspection bookings, test drives, custom pre-orders, and trade-in inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
