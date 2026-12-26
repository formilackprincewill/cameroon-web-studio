import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Platinum Snack Bar & VIP Lounge",
  description:
    "Manage VIP booth reservations, charcoal grill orders, and private event inquiries for Platinum Snack Bar & VIP Lounge Kumba.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
