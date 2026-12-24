import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Lounge & Kitchen Portal | Network Restaurant & Lounge",
  description:
    "PIN-protected operations portal for Network Restaurant & Lounge, Chief Street, Molyko, Buea.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
