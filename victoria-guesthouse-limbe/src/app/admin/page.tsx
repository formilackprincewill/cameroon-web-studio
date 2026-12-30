import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Portal | Victoria Guest House Hotel Limbe",
  description:
    "PIN-protected front-desk and reservations dashboard for Victoria Guest House Hotel in Limbe, Cameroon.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
