import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Kays Beauty Spa — Checkpoint Molyko, Buea",
  description:
    "PIN-protected staff concierge dashboard for managing Kays Beauty Spa appointments and bridal inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
