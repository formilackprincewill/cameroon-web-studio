import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Portal | Afro Grill — Laurel, MD",
  description:
    "Afro Grill Laurel, MD staff dashboard for managing live takeout orders, catering trays, DMV events, and quote inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
