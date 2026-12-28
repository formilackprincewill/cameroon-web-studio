import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Portal | Central Pharmacy Kumba",
  description:
    "PIN-protected dispensing queue and stock inquiry dashboard for Central Pharmacy Kumba (BP 215).",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
