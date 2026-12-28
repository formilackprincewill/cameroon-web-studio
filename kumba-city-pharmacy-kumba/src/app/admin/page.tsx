import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Staff Portal | Kumba City Pharmacy",
  description:
    "PIN-protected dispensing desk and inquiry portal for Kumba City Pharmacy near HTTTC Baduma, Kumba.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
