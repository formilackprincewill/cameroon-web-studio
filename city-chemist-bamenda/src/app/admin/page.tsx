import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Staff Portal | City Chemist Pharmacy — Bamenda",
  description:
    "PIN-protected pharmacy staff operations dashboard for City Chemist Pharmacy, Commercial Avenue, Bamenda.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
