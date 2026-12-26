import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | LA CENA Restaurant & Lounge",
  description:
    "PIN-protected hospitality dashboard for LA CENA Restaurant & Lounge in Molyko, Buea.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
