import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Pharmacie Mount Zion",
  description:
    "Authorized pharmacy staff dashboard for Pharmacie Mount Zion, Molyko, Buea.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
