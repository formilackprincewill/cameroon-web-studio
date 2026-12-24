import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Staff & Admissions Portal | Ejed Medical Foundation (Kumba)",
  description:
    "PIN-protected administration dashboard for Ejed Clinic appointments, EHIMBS MINESUP HND admissions, and general inquiries.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
