import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Lounge Portal | Klass Chill Buea",
  description:
    "PIN-protected management dashboard for Klass Chill VIP karaoke tables, grill orders, and private events.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
