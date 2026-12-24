import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Hotel Management Portal | Blue Empire Hotel Buea",
  description:
    "PIN-protected front-desk and Blue Empire Rooftop reservation operations dashboard.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
