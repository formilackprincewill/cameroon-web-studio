import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | TFC Restaurant & Bar Kosala",
  description:
    "Manage live takeaway orders, Kumba deliveries, table reservations, and catering inquiries for TFC Restaurant & Bar Kosala.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
