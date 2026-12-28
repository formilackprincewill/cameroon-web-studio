import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Portal | Shamrock Hotel Kumba",
  description:
    "PIN-protected Shamrock Hotel front desk & reservations administration portal.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
