import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Clinic Portal | St. Pius Dental Clinic",
  description: "PIN-protected appointment and inquiry management portal for St. Pius Dental Clinic, Buea.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
