import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Reception Portal | Sky Blue Guest House, Buea",
  description:
    "PIN-protected staff operations portal for managing Sky Blue Guest House reservations and guest inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
